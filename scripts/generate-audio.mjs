import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const source = await readFile(path.join(root, "app.js"), "utf8");
const lessonStart = source.indexOf("const lessons = ") + "const lessons = ".length;
const lessonEnd = source.indexOf("\n\nconst tips =");
const lessonSource = source.slice(lessonStart, lessonEnd).trim().replace(/;$/, "");
const lessons = Function(`"use strict"; return (${lessonSource});`)();
const audioDir = path.join(root, "audio");
await mkdir(audioDir, { recursive: true });

const clean = text => text
  .replace(/<br\s*\/?>/gi, "。")
  .replace(/<[^>]*>/g, "")
  .replace(/\s+/g, " ")
  .trim();

const entries = new Map();
const add = (text, style) => entries.set(clean(text), style);

for (const lesson of Object.values(lessons)) {
  add(`${lesson.article.title}。${lesson.article.text}`, "story");
  for (const step of lesson.steps) {
    add(`${step.badge}。${step.prompt}`, "question");
    if (step.kind === "create") {
      add(`${step.reply}。小禾的发现。${step.insight}`, "feedback");
    } else {
      for (const option of step.options) {
        add(`${option.reply}。小禾的发现。${step.insight}`, "feedback");
      }
    }
  }
}
add("探索完成！你今天不只复习了教材知识，还学会了怎样发现。", "celebrate");

const styles = {
  story: { rate: "-12%", pitch: "+2Hz" },
  question: { rate: "-6%", pitch: "+4Hz" },
  feedback: { rate: "-8%", pitch: "+3Hz" },
  celebrate: { rate: "+2%", pitch: "+6Hz" }
};
const jobs = [...entries].map(([text, style]) => {
  const file = `${createHash("sha1").update(text).digest("hex").slice(0, 16)}.mp3`;
  return { text, style, file };
});

let completed = 0;
const generated = new Set();
async function fileIsReady(file) {
  try { return (await stat(path.join(audioDir, file))).size > 1000; }
  catch { return false; }
}

async function runJob(job) {
  if (await fileIsReady(job.file)) {
    generated.add(job.file);
    completed += 1;
    console.log(`[${completed}/${jobs.length}] cached: ${job.text.slice(0, 28)}`);
    return;
  }
  const settings = styles[job.style];
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const succeeded = await new Promise(resolve => {
      const process = spawn("uvx", [
        "--from", "edge-tts", "edge-tts",
        "--voice", "zh-CN-XiaoxiaoNeural",
        `--rate=${settings.rate}`,
        `--pitch=${settings.pitch}`,
        "--text", job.text,
        "--write-media", path.join(audioDir, job.file)
      ], { stdio: ["ignore", "ignore", attempt === 3 ? "inherit" : "ignore"] });
      process.on("exit", code => resolve(code === 0));
    });
    if (succeeded && await fileIsReady(job.file)) {
      generated.add(job.file);
      completed += 1;
      console.log(`[${completed}/${jobs.length}] ${job.style}: ${job.text.slice(0, 28)}`);
      return;
    }
  }
  completed += 1;
  console.warn(`[${completed}/${jobs.length}] fallback: ${job.text.slice(0, 28)}`);
}

const queue = [...jobs];
await Promise.all(Array.from({ length: 3 }, async () => {
  while (queue.length) await runJob(queue.shift());
}));

const manifest = Object.fromEntries(
  jobs.filter(job => generated.has(job.file)).map(job => [job.text, `audio/${job.file}`])
);
await writeFile(
  path.join(audioDir, "manifest.js"),
  `window.XIAOHE_AUDIO = ${JSON.stringify(manifest, null, 2)};\n`
);
console.log(`Generated ${jobs.length} neural voice clips.`);
