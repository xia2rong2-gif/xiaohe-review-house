const lessons = {
  lotus: {
    label: "统编语文 · 第六单元",
    title: "跟着《荷叶圆圆》学表达",
    article: {
      kicker: "教材线索卡 · 不背课文，先发现作者怎样写",
      title: "荷塘里的四种想象",
      text: "课文中的荷叶圆圆的、绿绿的。<br><br>小水珠、小蜻蜓、小青蛙和小鱼儿都来到荷叶边。它们做的动作不同，眼里的荷叶也不一样：有的把荷叶当成摇篮，有的把它当成停机坪，还有的把它当成歌台和凉伞。"
    },
    knowledge: ["叠词", "比喻和想象", "动作词", "从课文找证据", "分角色朗读"],
    steps: [
      {
        badge: "第一站 · 听语言的味道",
        prompt: "作者为什么写“圆圆的、绿绿的”，而不只写“圆的、绿的”？",
        options: [
          { text: "读起来有节奏，荷叶的样子也更鲜明", reply: "你听出了文字的节奏。“圆圆、绿绿”让特点更突出，读起来也轻快可爱。" },
          { text: "因为作者不小心重复了", reply: "这里的重复是作者故意安排的。试着读两遍，会发现“圆圆的、绿绿的”更有节奏，也更有画面。" }
        ],
        insight: "像“圆圆、绿绿”这样重复的词叫叠词。一年级下册里要会读、会积累，也可以在自己的表达中使用。"
      },
      {
        badge: "第二站 · 找动作证据",
        prompt: "小水珠为什么把荷叶想成摇篮？哪个动作最能证明？",
        options: [
          { text: "小水珠躺在荷叶上", reply: "找对了！“躺”这个动作和躺在摇篮里的感觉很像，所以这个想象不是随便猜的。" },
          { text: "小蜻蜓立在荷叶上", reply: "“立”更像小蜻蜓停在停机坪上的动作。找证据时，要看看是谁在做这个动作。" },
          { text: "小青蛙放声歌唱", reply: "唱歌能证明荷叶像歌台。你已经找到动作词了，再把动作和对应的小伙伴连起来。" }
        ],
        insight: "阅读理解要把“人物、动作、想象”连起来。课文里的动作词，就是理解比喻的重要证据。"
      },
      {
        badge: "第三站 · 问问作者",
        prompt: "同一片荷叶，为什么四个小伙伴看到的都不一样？",
        options: [
          { text: "它们做的事情不同，所以需要的东西不同", reply: "正是这样。水珠躺、蜻蜓立、青蛙唱、小鱼游，不同动作带来了不同想象。" },
          { text: "因为荷叶会不断变形", reply: "荷叶没有真的变成四样东西。作者从每个小伙伴的动作和感受出发，写出了四种想象。" }
        ],
        insight: "作者反复写同一片荷叶，却每次换一个角色和动作。这样文章既整齐，又不会重复无趣。"
      },
      {
        badge: "第四站 · 打开自然窗",
        prompt: "为什么小水珠能在荷叶上滚来滚去，不容易马上摊开？",
        options: [
          { text: "荷叶表面有细小结构，能让水聚成水珠", reply: "对。荷叶表面有肉眼不容易看清的细小结构，水滴容易聚在一起滚动，这叫“荷叶效应”。" },
          { text: "因为荷叶里面装了玻璃", reply: "荷叶里没有玻璃。它表面的细小结构和蜡质层会让水不容易铺开，这是植物保护自己的办法。" }
        ],
        insight: "教材里的美丽画面也能打开科学问题：文学帮助我们感受，科学帮助我们追问原因。"
      },
      {
        kind: "create", badge: "第五站 · 轮到你续写",
        prompt: "如果一只小蚂蚁来到荷叶上，它会把荷叶当成什么？请说清它会做什么。",
        placeholder: "例如：小蚂蚁说，荷叶是我的大操场，我在上面……",
        reply: "你像课文作者一样，把角色、动作和想象连在了一起。",
        insight: "仿写不是照抄句子，而是发现作者的方法，再换成自己的角色和想象。"
      }
    ]
  },
  market: {
    label: "人教数学 · 第六单元",
    title: "欢乐购物街",
    article: {
      kicker: "教材情境卡 · 数量关系与认识人民币",
      title: "杭州小店开门啦",
      text: "小禾带着 20 元来到社区小店。<br><br>一盒彩笔 8 元，一本画册 12 元，一块橡皮 3 元。小禾想买两样东西，还想知道钱够不够、应该找回多少。<br><br>店里还有 1 元、5 元、10 元纸币和不同面值的硬币。"
    },
    knowledge: ["认识人民币", "数量间的加减关系", "100以内口算", "解决问题", "检查答案"],
    steps: [
      {
        badge: "第一站 · 选择付钱方法",
        prompt: "买 8 元的彩笔，怎样付钱能让店员数得最快？",
        options: [
          { text: "一张5元、三张1元", reply: "这样一共是 5 + 1 + 1 + 1 = 8 元，张数不多，也容易看清。" },
          { text: "八张1元", reply: "八张 1 元也能付对。比较两种方法，会发现用一张 5 元再加三张 1 元，数起来更快。" }
        ],
        insight: "同一个金额可以有不同付法。比较方法时，不只看对不对，还可以看哪种更方便。"
      },
      {
        badge: "第二站 · 先看数量关系",
        prompt: "小禾买 8 元彩笔和 12 元画册。怎样想最清楚？",
        options: [
          { text: "把两件商品的钱合起来：8 + 12", reply: "对。求两部分合起来的总数，用加法。8 和 12 正好合成 20 元。" },
          { text: "从 12 元里减去 8 元", reply: "12 - 8 能求两件商品相差多少钱，但现在要知道一共花多少钱，所以要把两部分合起来。" }
        ],
        insight: "新版一年级下册强调先读懂数量关系：求合起来用加法，求剩下或相差用减法。"
      },
      {
        badge: "第三站 · 为什么不用找钱",
        prompt: "小禾付了 20 元，买彩笔和画册后，店员为什么不用找钱？",
        options: [
          { text: "因为商品总价正好是20元", reply: "说清楚了：8 + 12 = 20，付的钱和商品总价相等，所以找回 0 元。" },
          { text: "因为店员忘记了", reply: "先别急着怀疑店员。算一算商品总价，再和付的钱比较，就能用证据判断。" }
        ],
        insight: "找回的钱 = 付出的钱 - 商品总价。用这个关系检查，购物时就不容易出错。"
      },
      {
        badge: "第四站 · 比较不同方案",
        prompt: "如果只买画册和橡皮，一共 15 元。付 20 元后，可以怎样快速算找回的钱？",
        options: [
          { text: "想 15 加几等于20", reply: "很好。因为 15 + 5 = 20，所以 20 - 15 = 5。加法和减法可以互相帮助。" },
          { text: "从20开始一元一元往后减", reply: "这样也能算出 5 元。还可以想“15 加几等于 20”，通常会更快。" }
        ],
        insight: "一年级下册不仅学习算出答案，也要尝试解释方法，并用加减关系互相检查。"
      },
      {
        kind: "create", badge: "第五站 · 你当小店长",
        prompt: "请给小店设计一组购物：买哪两样、花多少钱、付多少钱、找回多少？",
        placeholder: "例如：买彩笔和橡皮，一共11元，付20元……",
        reply: "你把商品价格、总价、付出和找回的钱连成了一个完整的数学故事。",
        insight: "能自己编购物问题，说明你理解了数量之间的关系，而不只是会做一道算式。"
      }
    ]
  },
  rain: {
    label: "统编语文 · 第六单元",
    title: "《要下雨了》自然侦探",
    article: {
      kicker: "教材线索卡 · 从对话中找天气证据",
      title: "动物们为什么忙起来了？",
      text: "教材故事里，小白兔发现天气有些闷。燕子飞得很低，小鱼游到水面透气，蚂蚁忙着搬东西。<br><br>小白兔一路问、一路听，最后明白这些变化都可能是在告诉大家：要下雨了。"
    },
    knowledge: ["从对话提取信息", "语气词", "因果关系", "天气现象", "口语表达"],
    steps: [
      {
        badge: "第一站 · 收集证据",
        prompt: "故事里哪一组现象都可以成为“要下雨了”的证据？",
        options: [
          { text: "燕子低飞、小鱼透气、蚂蚁搬家", reply: "三条证据都找到了。小白兔不是只听一个答案，而是一路观察，证据越来越多。" },
          { text: "荷叶圆圆、桃花红红、月亮弯弯", reply: "这些都是美丽的自然景物，但不能证明快下雨。证据要和要判断的事情有关系。" }
        ],
        insight: "阅读故事时，把不同角色说的话整理在一起，就能发现文章共同说明的事情。"
      },
      {
        badge: "第二站 · 读懂为什么",
        prompt: "燕子为什么飞得低？",
        options: [
          { text: "空气潮湿，虫子的翅膀沾水，飞不高", reply: "对。燕子为了捉虫，也跟着飞低。文章通过燕子的回答解释了现象背后的原因。" },
          { text: "因为燕子突然忘了怎么飞", reply: "不是忘记飞。下雨前空气潮湿，许多小虫飞得低，燕子是在追着食物飞。" }
        ],
        insight: "“现象 + 原因”是说明事情的好方法。读完不仅知道发生了什么，还能知道为什么。"
      },
      {
        badge: "第三站 · 问问作者",
        prompt: "作者为什么让小白兔一路和动物对话，而不直接说“下雨前有三种现象”？",
        options: [
          { text: "对话像一次发现之旅，知识更好懂也更有趣", reply: "正是这样。小白兔每遇见一个朋友，就获得一条新线索，读者也跟着它一步步发现。" },
          { text: "因为作者不知道结论", reply: "作者知道结论，却没有一开始就告诉我们。把知识藏在故事和对话里，读者会更想继续读。" }
        ],
        insight: "作者安排人物对话，既推动故事往前走，也自然地介绍知识。这就是文章结构的作用。"
      },
      {
        badge: "第四站 · 读出语气",
        prompt: "小白兔去问朋友时，用“吗、呀、呢”这样的词有什么作用？",
        options: [
          { text: "让问话和回答更像真实说话，也能听出心情", reply: "对。语气词能让我们听出疑问、惊讶或提醒。分角色朗读时，要把这种语气读出来。" },
          { text: "这些词全部可以删掉，完全没区别", reply: "删掉以后意思大致还在，但说话的口气会变硬。语气词能让对话更自然，也帮助表现心情。" }
        ],
        insight: "一年级下册常在对话中认识语气。朗读时注意问号、感叹号和语气词，人物就会像在眼前说话。"
      },
      {
        kind: "create", badge: "第五站 · 当天气播报员",
        prompt: "请用“我发现___，可能要下雨了，因为___”播报一条天气线索。",
        placeholder: "例如：我发现燕子飞得很低，可能要下雨了，因为……",
        reply: "你的播报里有观察、有判断、还有理由，像一位会用证据说话的自然侦探。",
        insight: "把课文知识带回生活，继续观察、提问和验证，阅读就不只停在书本里。"
      }
    ]
  }
};

const tips = [
  "读课文时，把人物、动作和说的话连起来想。",
  "回答阅读问题时，回到原文找一句证据。",
  "做数学题先问：数量是合起来、剩下，还是相差？",
  "一个问题可以有不同方法，重要的是说清理由。"
];

const screens = [...document.querySelectorAll(".screen")];
const chatLog = document.querySelector("#chatLog");
const answerArea = document.querySelector("#answerArea");
const inputRow = document.querySelector("#inputRow");
const answerInput = document.querySelector("#answerInput");
const state = { lessonId: "lotus", step: 0, leaves: 0, sound: true, data: loadData() };
const speechState = { runId: 0, timer: null, voice: null, audio: null };

function loadData() {
  const fallback = { stars: 0, rounds: 0, correct: 0, weak: {} };
  try { return { ...fallback, ...JSON.parse(localStorage.getItem("xiaohe-review")) }; }
  catch { return fallback; }
}

function saveData() {
  localStorage.setItem("xiaohe-review", JSON.stringify(state.data));
  updateStats();
}

function updateStats() {
  document.querySelector("#starCount").textContent = state.data.stars;
  document.querySelector("#parentStars").textContent = `${state.data.stars} 片`;
  document.querySelector("#completedRounds").textContent = `${state.data.rounds} 次`;
  document.querySelector("#totalCorrect").textContent = `${state.data.correct} 个`;
  document.querySelector("#roundStars").textContent = state.leaves;
  const explored = Object.entries(state.data.weak || {}).sort((a, b) => b[1] - a[1]).slice(0, 6);
  document.querySelector("#weakList").innerHTML = explored.length
    ? explored.map(([topic]) => `<li>${topic}</li>`).join("")
    : "<li>完成探索后，这里会出现孩子接触过的知识点。</li>";
  if (state.data.rounds > 0) {
    document.querySelector("#welcomeText").textContent = `已经完成 ${state.data.rounds} 次探索`;
    document.querySelector("#streakText").textContent = `收集了 ${state.data.stars} 片发现叶，继续保持好奇`;
  }
}

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function addMessage(text, who = "teacher", className = "") {
  const message = document.createElement("div");
  message.className = `message ${who} ${className}`;
  message.innerHTML = `<span class="avatar-dot">${who === "teacher" ? "禾" : "我"}</span><div class="bubble">${text}</div>`;
  chatLog.append(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function startPractice(lessonId) {
  state.lessonId = lessonId;
  state.step = 0;
  state.leaves = 0;
  document.querySelector("#subjectLabel").textContent = lessons[lessonId].label;
  showScreen("practiceScreen");
  renderStep();
}

function renderArticle(lesson) {
  const article = document.createElement("article");
  article.className = "reading-card";
  article.innerHTML = `<small>${lesson.article.kicker}</small><h2>${lesson.article.title}</h2><div>${lesson.article.text}</div>`;
  chatLog.append(article);
}

function renderStep() {
  const lesson = lessons[state.lessonId];
  const step = lesson.steps[state.step];
  chatLog.innerHTML = "";
  answerArea.innerHTML = "";
  inputRow.style.display = "none";
  renderArticle(lesson);
  const number = state.step + 1;
  document.querySelector("#questionProgress").textContent = `第 ${number} / ${lesson.steps.length} 站`;
  document.querySelector("#progressBar").style.width = `${(state.step / lesson.steps.length) * 100}%`;
  document.querySelector("#coachStatus").textContent = step.badge;
  addMessage(`<span class="stage-badge">${step.badge}</span><strong>${step.prompt}</strong>`);
  if (step.kind === "create") {
    inputRow.style.display = "flex";
    answerInput.value = "";
    answerInput.placeholder = step.placeholder;
    setTimeout(() => answerInput.focus(), 200);
  } else {
    step.options.forEach(option => {
      const button = document.createElement("button");
      button.className = "choice-button thought-choice";
      button.textContent = option.text;
      button.addEventListener("click", () => respond(option.text, option.reply));
      answerArea.append(button);
    });
  }
  speak(`${step.badge}。${step.prompt}`, "question");
}

function respond(answer, reply) {
  const lesson = lessons[state.lessonId];
  const step = lesson.steps[state.step];
  addMessage(answer, "student");
  answerArea.innerHTML = "";
  inputRow.style.display = "none";
  state.leaves += 1;
  document.querySelector("#roundStars").textContent = state.leaves;
  addMessage(`${reply}<div class="insight-card"><b>教材知识发现卡</b><span>${step.insight}</span></div>`, "teacher", "insight-message");
  document.querySelector("#coachStatus").textContent = "你的想法让我们发现了新东西。";
  speak(`${reply}。小禾的发现。${step.insight}`, "feedback");
  const next = document.createElement("button");
  next.className = "continue-button";
  next.textContent = state.step === lesson.steps.length - 1 ? "收好发现卡，完成探索" : "带着发现，去下一站 →";
  next.addEventListener("click", nextStep);
  answerArea.append(next);
}

function submitThought() {
  const thought = answerInput.value.trim();
  if (!thought) return;
  respond(thought, lessons[state.lessonId].steps[state.step].reply);
}

function nextStep() {
  const lesson = lessons[state.lessonId];
  state.step += 1;
  if (state.step < lesson.steps.length) renderStep();
  else finishLesson();
}

function finishLesson() {
  const lesson = lessons[state.lessonId];
  state.data.stars += state.leaves;
  state.data.rounds += 1;
  state.data.correct += lesson.steps.length;
  lesson.knowledge.forEach(topic => state.data.weak[topic] = (state.data.weak[topic] || 0) + 1);
  saveData();
  document.querySelector("#progressBar").style.width = "100%";
  document.querySelector("#correctStat").textContent = lesson.steps.length;
  document.querySelector("#starStat").textContent = state.leaves;
  document.querySelector("#wrongStat").textContent = lesson.knowledge.length;
  document.querySelector("#resultTitle").textContent = "你发现了教材里的学习方法！";
  document.querySelector("#resultSummary").textContent = `今天探索了“${lesson.title}”，还认识了：${lesson.knowledge.join("、")}。没有只记答案，而是学会了怎样发现。`;
  showScreen("resultScreen");
  speak("探索完成！你今天不只复习了教材知识，还学会了怎样发现。", "celebrate");
}

function chooseChineseVoice() {
  const voices = speechSynthesis.getVoices();
  const chineseVoices = voices.filter(voice => /^zh/i.test(voice.lang));
  const preferredNames = ["Xiaoxiao", "Ting-Ting", "Tingting", "Meijia", "Sin-ji", "Mandarin"];
  speechState.voice = preferredNames
    .map(name => chineseVoices.find(voice => voice.name.includes(name)))
    .find(Boolean) || chineseVoices.find(voice => voice.localService) || chineseVoices[0] || null;
}

function stopSpeaking() {
  speechState.runId += 1;
  clearTimeout(speechState.timer);
  if (speechState.audio) {
    speechState.audio.pause();
    speechState.audio.currentTime = 0;
    speechState.audio = null;
  }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  document.querySelector("#readButton").classList.remove("speaking");
  document.querySelector("#readButton").textContent = "🔊 读给我听";
}

function speechSegments(text) {
  const clean = speechText(text)
    .replace(/([。！？；])(?=[^”])/g, "$1 ")
    .trim();
  return clean.match(/[^，。！？；：、]+[，。！？；：、”]?/g)?.map(part => part.trim()).filter(Boolean) || [];
}

function speechKey(text) {
  return text
    .replace(/<br\s*\/?>/gi, "。")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .replace(/[。！？；]{2,}/g, marks => marks.includes("！") ? "！" : marks.includes("？") ? "？" : "。")
    .replace(/([！？])。/g, "$1")
    .trim();
}

function speechText(text) {
  return speechKey(text)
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
}

function segmentSettings(segment, style) {
  const punctuation = segment.match(/[，。！？；：、](?=”?$)/)?.[0] || "";
  const settings = {
    story: { rate: 0.82, pitch: 1.05, volume: 1 },
    question: { rate: 0.9, pitch: 1.08, volume: 1 },
    feedback: { rate: 0.88, pitch: 1.1, volume: 1 },
    celebrate: { rate: 0.94, pitch: 1.18, volume: 1 }
  }[style] || { rate: 0.88, pitch: 1.06, volume: 1 };

  if (punctuation === "？") settings.pitch += 0.12;
  if (punctuation === "！") { settings.pitch += 0.08; settings.rate += 0.04; }
  if (segment.includes("教材知识发现卡") || segment.includes("小禾的发现")) {
    settings.rate -= 0.08;
    settings.pitch -= 0.04;
  }
  const pauses = { "，": 240, "、": 150, "：": 280, "；": 380, "。": 520, "？": 600, "！": 520 };
  return { ...settings, pause: pauses[punctuation] || 180 };
}

function speak(text, style = "question") {
  if (!state.sound) return;
  stopSpeaking();
  const runId = speechState.runId;
  const readButton = document.querySelector("#readButton");
  readButton.classList.add("speaking");
  readButton.textContent = "⏹ 停止朗读";
  const audioPath = window.XIAOHE_AUDIO?.[speechKey(text)];
  if (audioPath) {
    const audio = new Audio(audioPath);
    speechState.audio = audio;
    audio.onended = () => finishSpeaking(runId);
    audio.onerror = () => speakWithBrowser(text, style, runId);
    audio.play().catch(() => speakWithBrowser(text, style, runId));
    return;
  }
  speakWithBrowser(text, style, runId);
}

function finishSpeaking(runId) {
  if (runId !== speechState.runId) return;
  speechState.audio = null;
  const readButton = document.querySelector("#readButton");
  readButton.classList.remove("speaking");
  readButton.textContent = "🔊 读给我听";
}

function speakWithBrowser(text, style, runId) {
  if (!("speechSynthesis" in window) || runId !== speechState.runId) {
    finishSpeaking(runId);
    return;
  }
  speechState.audio = null;
  chooseChineseVoice();
  const segments = speechSegments(text);
  function speakNext(index) {
    if (runId !== speechState.runId || index >= segments.length) {
      finishSpeaking(runId);
      return;
    }
    const segment = segments[index];
    const settings = segmentSettings(segment, style);
    const utterance = new SpeechSynthesisUtterance(segment);
    utterance.lang = "zh-CN";
    utterance.voice = speechState.voice;
    utterance.rate = Math.max(0.65, settings.rate);
    utterance.pitch = Math.min(1.35, settings.pitch);
    utterance.volume = settings.volume;
    utterance.onend = () => {
      speechState.timer = setTimeout(() => speakNext(index + 1), settings.pause);
    };
    utterance.onerror = event => {
      if (event.error !== "interrupted" && runId === speechState.runId) speakNext(index + 1);
    };
    speechSynthesis.speak(utterance);
  }

  speakNext(0);
}

document.querySelectorAll("[data-subject]").forEach(button => button.addEventListener("click", () => startPractice(button.dataset.subject)));
document.querySelector("#submitButton").addEventListener("click", submitThought);
answerInput.addEventListener("keydown", event => { if (event.key === "Enter") submitThought(); });
document.querySelector("#readButton").addEventListener("click", () => {
  if (document.querySelector("#readButton").classList.contains("speaking")) {
    stopSpeaking();
    return;
  }
  const lesson = lessons[state.lessonId];
  speak(`${lesson.article.title}。${lesson.article.text}`, "story");
});
document.querySelector("#backButton").addEventListener("click", () => showScreen("homeScreen"));
document.querySelector("#homeButton").addEventListener("click", () => showScreen("homeScreen"));
document.querySelector("#resultHomeButton").addEventListener("click", () => showScreen("homeScreen"));
document.querySelector("#retryButton").addEventListener("click", () => startPractice(state.lessonId));
document.querySelector("#soundButton").addEventListener("click", event => {
  state.sound = !state.sound;
  event.currentTarget.textContent = state.sound ? "🔊" : "🔇";
  if (!state.sound) stopSpeaking();
});

const parentDialog = document.querySelector("#parentDialog");
document.querySelector("#parentButton").addEventListener("click", () => { updateStats(); parentDialog.showModal(); });
document.querySelector("#closeParentButton").addEventListener("click", () => parentDialog.close());
document.querySelector("#resetButton").addEventListener("click", () => {
  if (confirm("确定清空全部学习记录吗？")) {
    state.data = { stars: 0, rounds: 0, correct: 0, weak: {} };
    saveData();
    parentDialog.close();
  }
});

document.querySelector("#voiceButton").addEventListener("click", () => {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return alert("当前浏览器不支持语音输入，可以使用键盘表达想法。");
  const recognition = new Recognition();
  recognition.lang = "zh-CN";
  recognition.onresult = event => { answerInput.value = event.results[0][0].transcript; submitThought(); };
  recognition.start();
});

document.querySelector("#dailyTip").textContent = tips[new Date().getDate() % tips.length];
if ("speechSynthesis" in window) {
  chooseChineseVoice();
  speechSynthesis.addEventListener("voiceschanged", chooseChineseVoice);
}
updateStats();
