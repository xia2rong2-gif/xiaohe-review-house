import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { mkdir, readFile, readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const preferLocal = process.env.XIAOHE_LOCAL_TTS === "1";
const source = await readFile(path.join(root, "app.js"), "utf8");
const lessonStart = source.indexOf("const lessons = ");
const lessonEnd = source.indexOf("\n\nconst tips =");
const lessonSource = source.slice(lessonStart, lessonEnd).trim();
const lessons = Function(`"use strict"; ${lessonSource}; return lessons;`)();
const audioDir = path.join(root, "audio");
await mkdir(audioDir, { recursive: true });

const speechKey = text => text
  .replace(/<br\s*\/?>/gi, "。")
  .replace(/<[^>]*>/g, "")
  .replace(/\s+/g, " ")
  .replace(/[。！？；]{2,}/g, marks => marks.includes("！") ? "！" : marks.includes("？") ? "？" : "。")
  .replace(/([！？])。/g, "$1")
  .trim();

const speechText = text => speechKey(text)
  .replace(/[“”《》]/g, "")
  .replace(/[_＿]{2,}/g, "空白处")
  .replace(/\s*\+\s*/g, " 加 ")
  .replace(/\s*-\s*/g, " 减 ")
  .replace(/\s*=\s*/g, " 等于 ")
  .replace(/\s*·\s*/g, "，")
  .replace(/：/g, "，")
  .replace(/[。！？；]{2,}/g, marks => marks.includes("！") ? "！" : marks.includes("？") ? "？" : "。")
  .replace(/([！？])。/g, "$1")
  .replace(/\s+/g, " ")
  .trim();

const entries = new Map();
const add = (text, style) => entries.set(speechKey(text), { spoken: speechText(text), style });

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
  story: { rate: "-12%", pitch: "+2Hz", localRate: "165" },
  question: { rate: "-6%", pitch: "+4Hz", localRate: "178" },
  feedback: { rate: "-8%", pitch: "+3Hz", localRate: "172" },
  celebrate: { rate: "+2%", pitch: "+6Hz", localRate: "188" }
};
const jobs = [...entries].map(([key, value]) => {
  const base = createHash("sha1").update(value.spoken).digest("hex").slice(0, 16);
  return { key, text: value.spoken, style: value.style, base, file: `${base}.mp3` };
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
  const localFile = `${job.base}.m4a`;
  if (preferLocal && await fileIsReady(localFile)) {
    job.file = localFile;
    generated.add(job.file);
    completed += 1;
    console.log(`[${completed}/${jobs.length}] cached local: ${job.text.slice(0, 28)}`);
    return;
  }
  const settings = styles[job.style];
  for (let attempt = 1; attempt <= (preferLocal ? 0 : 2); attempt += 1) {
    const succeeded = await new Promise(resolve => {
      const process = spawn("uvx", [
        "--from", "edge-tts", "edge-tts",
        "--voice", "zh-CN-XiaoxiaoNeural",
        `--rate=${settings.rate}`,
        `--pitch=${settings.pitch}`,
        "--text", job.text,
        "--write-media", path.join(audioDir, job.file)
      ], { stdio: "ignore" });
      process.on("exit", code => resolve(code === 0));
    });
    if (succeeded && await fileIsReady(job.file)) {
      generated.add(job.file);
      completed += 1;
      console.log(`[${completed}/${jobs.length}] ${job.style}: ${job.text.slice(0, 28)}`);
      return;
    }
    await new Promise(resolve => setTimeout(resolve, attempt * 1000));
  }
  if (preferLocal) {
    const aiffPath = path.join(audioDir, `${job.base}.aiff`);
    const localPath = path.join(audioDir, localFile);
    const localSucceeded = await new Promise(resolve => {
      const process = spawn("say", [
        "-v", "Flo (中文（中国大陆）)",
        "-r", settings.localRate,
        "-o", aiffPath,
        job.text
      ], { stdio: "ignore" });
      process.on("exit", code => resolve(code === 0));
    });
    if (localSucceeded) {
      const converted = await new Promise(resolve => {
        const process = spawn("afconvert", [aiffPath, localPath, "-f", "m4af", "-d", "aac"], { stdio: "ignore" });
        process.on("exit", code => resolve(code === 0));
      });
      await unlink(aiffPath).catch(() => {});
      if (converted && await fileIsReady(localFile)) {
        job.file = localFile;
        generated.add(job.file);
        completed += 1;
        console.log(`[${completed}/${jobs.length}] local: ${job.text.slice(0, 28)}`);
        return;
      }
    }
  }
  completed += 1;
  console.warn(`[${completed}/${jobs.length}] fallback: ${job.text.slice(0, 28)}`);
}

const queue = [...jobs];
await Promise.all(Array.from({ length: 1 }, async () => {
  while (queue.length) await runJob(queue.shift());
}));

const manifest = Object.fromEntries(
  jobs.filter(job => generated.has(job.file)).map(job => [job.key, `audio/${job.file}`])
);
await writeFile(
  path.join(audioDir, "manifest.js"),
  `window.XIAOHE_AUDIO = ${JSON.stringify(manifest, null, 2)};\n`
);
const usedFiles = new Set([...generated, "manifest.js"]);
if (generated.size === jobs.length) {
  for (const file of await readdir(audioDir)) {
    if ((file.endsWith(".mp3") || file.endsWith(".m4a")) && !usedFiles.has(file)) await unlink(path.join(audioDir, file));
  }
}
console.log(`Generated ${jobs.length} neural voice clips.`);
if (generated.size !== jobs.length) process.exitCode = 1;
