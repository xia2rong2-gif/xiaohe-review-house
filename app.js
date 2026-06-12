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

function makeLesson({ label, title, kicker, article, knowledge, explore, create }) {
  return {
    label, title, knowledge,
    article: { kicker, title, text: article },
    steps: [
      ...explore.map(([badge, prompt, good, goodReply, other, otherReply, insight]) => ({
        badge, prompt,
        options: [{ text: good, reply: goodReply }, { text: other, reply: otherReply }],
        insight
      })),
      {
        kind: "create",
        badge: create[0],
        prompt: create[1],
        placeholder: create[2],
        reply: create[3],
        insight: create[4]
      }
    ]
  };
}

Object.assign(lessons, {
  characters: makeLesson({
    label: "统编语文 · 识字与字词",
    title: "汉字侦探社",
    kicker: "期末字词线索卡 · 从偏旁发现字义",
    article: "清、晴、情、请，看起来很像，却各有自己的任务。<br><br>“清”常和水有关，“晴”常和太阳有关，“情”藏着心里的感受，“请”常在有礼貌地说话时出现。",
    knowledge: ["形近字", "偏旁表义", "词语搭配", "礼貌用语"],
    explore: [
      ["第一站 · 看偏旁猜意思", "为什么“晴天”的“晴”是日字旁？", "晴天能看见明亮的太阳", "日字旁给了我们重要线索：这个字和太阳、天气有关。", "因为晴天会下大雨", "下大雨通常不是晴天。看看“日”这个偏旁，它在提醒我们想太阳。", "遇到不熟悉的字，可以先看偏旁，再结合词语猜意思。"],
      ["第二站 · 放进句子检查", "“我（请）同学喝水”里的“请”为什么合适？", "这句话在礼貌地邀请别人", "对，“请”常用来表达礼貌的邀请或请求。", "因为这句话在说天气", "这里没有说天气，而是在邀请同学。把字放回句子，才能判断得更准。", "区分形近字，不能只看样子，还要看它放在句子里表达什么。"]
    ],
    create: ["第三站 · 你来编线索", "从“清、晴、情、请”中选两个，各说一个词或一句话。", "例如：河水很清。今天是晴天。", "你用词语和句子帮助形近字找到了自己的位置。", "会在语境里使用，才是真正认识了一个字。"]
  }),
  poems: makeLesson({
    label: "统编语文 · 古诗积累",
    title: "古诗里的画面",
    kicker: "期末古诗线索卡 · 不只背，还要看见画面",
    article: "一年级下册的古诗里，有春晓的鸟鸣与风雨，有池上小娃偷采白莲，也有小池里刚露出尖角的小荷。<br><br>诗人常用很少的字，留下一幅可以想象的画。",
    knowledge: ["古诗画面", "关键词", "人物心情", "积累背诵"],
    explore: [
      ["第一站 · 抓关键词", "读到“小荷才露尖尖角”，哪个词最能说明荷叶刚刚长出来？", "才露", "“才露”告诉我们它刚刚出现，“尖尖角”写出了嫩荷叶的形状。", "小池", "小池告诉我们地点，但不能说明荷叶刚长出来。再找表示时间和状态的词。", "理解古诗，可以先圈出最能表现时间、动作和样子的关键词。"],
      ["第二站 · 猜人物心情", "《池上》里的小娃为什么让人觉得可爱？", "他偷偷采莲，却忘了藏住踪迹", "对，小娃想保密却留下浮萍被划开的痕迹，天真又有趣。", "因为他一直坐着不动", "诗里的小娃撑着小艇去采莲，并不是坐着不动。动作能帮助我们读懂人物。", "古诗不直接写“他很可爱”，而是用动作让我们自己感受到。"]
    ],
    create: ["第三站 · 给诗配画", "选择一首学过的古诗，说说你会画上哪些景物和人物。", "例如：我给《小池》画泉眼、树荫、小荷和蜻蜓……", "你把诗句变成了画面，这会让背诵和理解都更牢。", "背古诗时，脑海里有画面，文字就不再是一串孤单的句子。"]
  }),
  suns: makeLesson({
    label: "统编语文 · 第二单元",
    title: "跟着《四个太阳》学想象",
    kicker: "课文表达卡 · 想象要有愿望和理由",
    article: "课文里的“我”为不同季节画了不同颜色的太阳。颜色不是随便选的，每一种颜色都藏着一个愿望，也和那个季节的感受有关。",
    knowledge: ["想象表达", "季节特点", "因果关系", "仿写"],
    explore: [
      ["第一站 · 找颜色的理由", "为什么夏天适合画一个绿绿的太阳？", "绿色让人想到清凉和树荫", "对，作者从夏天炎热的感受出发，让绿色太阳带来清凉。", "因为夏天到处都是雪", "雪更常让人想到冬天。想象虽然大胆，也要和季节感受有联系。", "好的想象不是随便想，它会回应真实的感受和愿望。"],
      ["第二站 · 发现文章结构", "作者每写一个太阳，都在回答哪两个问题？", "画什么颜色，为什么这样画", "抓到了。颜色带出画面，理由表达愿望，文章就很清楚。", "太阳有多重，离地球多远", "这些是科学问题，但这篇课文重点表达的是颜色和愿望。", "写想象时，用“我想怎样”和“因为怎样”把想法说完整。"]
    ],
    create: ["第三站 · 画第五个太阳", "你想画一个什么样的太阳，送给谁？为什么？", "例如：我画一个柔柔的太阳，送给雨天赶路的人……", "你的太阳里藏着关心和理由，想象因此变得有意义。", "想象写作既可以奇妙，也可以表达对别人和生活的关心。"]
  }),
  animals: makeLesson({
    label: "统编语文 · 第五单元",
    title: "动物儿歌里的秘密",
    kicker: "识字阅读卡 · 从儿歌认识虫字旁",
    article: "蜻蜓、蝴蝶、蚯蚓、蚂蚁、蝌蚪、蜘蛛在儿歌里各忙各的。<br><br>许多动物名字带虫字旁，儿歌还用短短的句子写清它们在哪里、做什么。",
    knowledge: ["虫字旁", "动物习性", "句式规律", "儿歌节奏"],
    explore: [
      ["第一站 · 发现共同点", "蜻蜓、蝴蝶、蚂蚁、蜘蛛的名字为什么大多带虫字旁？", "这些字表示的小动物属于古人眼中的虫类", "对，虫字旁常给我们“这可能是一种小动物”的线索。", "因为它们都住在水里", "这些动物生活的地方并不相同。共同线索藏在字的偏旁里。", "偏旁能帮助我们成串认识生字，也能帮助猜测字义。"],
      ["第二站 · 拆开儿歌句子", "“蜻蜓半空展翅飞”说清了哪两件事？", "蜻蜓在哪里，正在做什么", "对，“半空”是地点，“展翅飞”是动作，短句也能表达得很清楚。", "蜻蜓是什么颜色，喜欢吃什么", "这句没有写颜色和食物。读句子时，要分清写了什么、没写什么。", "“谁 + 在哪里 + 做什么”是观察和表达动物活动的好句式。"]
    ],
    create: ["第三站 · 续编动物儿歌", "选择一种小动物，用“谁 + 在哪里 + 做什么”编一句儿歌。", "例如：小猫窗边晒太阳……", "你的句子有角色、有地点、有动作，像一行新的动物儿歌。", "学会句式规律后，可以换内容创造，而不只是背原句。"]
  }),
  monkey: makeLesson({
    label: "统编语文 · 第七单元",
    title: "《小猴子下山》选择实验室",
    kicker: "故事思考卡 · 看懂动作和结果",
    article: "小猴子下山后，看到喜欢的东西就拿，看到更新鲜的又扔掉原来的。最后它去追小兔子，没有追上，只好空着手回家。",
    knowledge: ["故事顺序", "动作词", "因果关系", "做事目标"],
    explore: [
      ["第一站 · 排故事顺序", "为什么讲故事时要按“先看到什么、再做什么”来讲？", "这样才能看清每次选择怎样带来最后结果", "对，顺序把一次次“拿、扔、追”连起来，让我们看懂结局为什么发生。", "因为顺序越乱越有趣", "顺序太乱，读者会不知道小猴子为什么空手回家。", "复述故事时，抓住地点变化和关键动作，就能把故事讲清楚。"],
      ["第二站 · 理解结局", "小猴子最后为什么空着手回家？", "它总被新东西吸引，没有坚持带好已经得到的东西", "你看到了选择和结果之间的关系。故事是在用经历提醒我们做事要有目标。", "因为所有东西都突然消失了", "东西没有突然消失，是小猴子自己一次次扔掉，又没追上兔子。", "读故事要问“结果是怎样一步步造成的”，而不只记住最后发生什么。"]
    ],
    create: ["第三站 · 帮小猴子做计划", "如果重新下山，你会建议小猴子选什么目标，怎样坚持完成？", "例如：今天只带玉米回家，看到别的也先不追……", "你的计划有目标，也有面对诱惑时的办法。", "从故事走向生活，可以把人物的经历变成自己的做事方法。"]
  }),
  shapes: makeLesson({
    label: "人教数学 · 第一单元",
    title: "图形设计师",
    kicker: "数学观察卡 · 认识平面图形",
    article: "桌上有长方形纸、正方形卡片、三角形小旗、圆形杯垫和平行四边形拼片。<br><br>图形设计师不只看名字，还会观察边、角和怎样拼组。",
    knowledge: ["平面图形", "图形特征", "拼组", "空间想象"],
    explore: [
      ["第一站 · 找稳定特征", "怎样向别人说明正方形和长方形不完全一样？", "正方形四条边一样长，长方形对边一样长", "你用边的特点来说明，比只说“看起来不一样”更准确。", "正方形会滚，长方形会飞", "滚和飞不是这两个图形稳定的特点。可以数边、看边的长短。", "认识图形要抓稳定特征：边有几条、角有几个、边的长短怎样。"],
      ["第二站 · 想象拼组", "两个完全一样的正方形并排放，最可能拼成什么？", "一个长方形", "对，并排后外轮廓有四条边，长和宽不一样，是长方形。", "一个圆形", "正方形的边是直的，并排后不会自动变成弯曲的圆。", "拼图时可以忽略中间的线，观察拼好后的外轮廓。"]
    ],
    create: ["第三站 · 设计图案", "用圆形、三角形和长方形设计一个物品，说说每个图形做什么。", "例如：圆形做车轮，长方形做车身……", "你把图形特点用进了设计里。", "数学中的图形不是只用来认名字，还能帮助我们观察和创造。"]
  }),
  subtraction: makeLesson({
    label: "人教数学 · 第二单元",
    title: "退位减法拆解室",
    kicker: "计算方法卡 · 20以内退位减法",
    article: "计算 13 减 6，可以想“6 加几等于 13”，也可以把 6 分成 3 和 3，先从 13 减到 10，再减 3。<br><br>不同方法都在利用已经熟悉的数。",
    knowledge: ["20以内退位减法", "破十法", "想加算减", "方法比较"],
    explore: [
      ["第一站 · 为什么先到10", "算 13 减 6 时，先算 13 减 3 等于 10，有什么好处？", "整十数更容易继续计算", "对，先走到熟悉的 10，再减剩下的 3，就得到 7。", "因为答案一定是10", "10 只是计算过程中的中间站，最后还要减去剩下的 3。", "破十法的关键不是背步骤，而是主动找到容易计算的整十数。"],
      ["第二站 · 换一条路", "为什么想“6 加几等于 13”也能算出 13 减 6？", "加法和减法表示相反方向的数量关系", "对，因为 6 加 7 等于 13，所以 13 减 6 等于 7。", "因为加号和减号长得很像", "符号样子不是原因。关键是三个数之间的关系可以互相帮助。", "想加算减能把熟悉的加法事实变成减法工具。"]
    ],
    create: ["第三站 · 讲你的算法", "选择一道题：12减7或15减8，说说你会怎样算。", "例如：我算12减7，先想7加5等于12……", "你没有只报答案，而是把脑袋里的计算路线讲了出来。", "能解释算法，说明你真正理解了计算方法。"]
  }),
  hundreds: makeLesson({
    label: "人教数学 · 第三单元",
    title: "百数表寻宝",
    kicker: "数感探索卡 · 100以内数的认识",
    article: "百数表像一张数字地图。横着看，数字一个一个变大；竖着看，数字通常增加十。<br><br>每个两位数都可以看成几个十和几个一。",
    knowledge: ["100以内数", "数位", "数的顺序", "比较大小"],
    explore: [
      ["第一站 · 看懂数位", "为什么 47 表示 4 个十和 7 个一，而不是 7 个十和 4 个一？", "十位上的4表示4个十，个位上的7表示7个一", "说得准确。数字所在的位置不同，表示的大小也不同。", "因为4总是比7大", "4 并不总比 7 大。这里要看数字在哪个数位上。", "数位像座位，数字坐在十位和个位上，就有不同的意义。"],
      ["第二站 · 比较大小", "比较 52 和 49，为什么先看十位就能判断？", "52有5个十，49只有4个十", "对，5 个十已经比 4 个十多，所以不必再比较个位。", "因为2比9小", "只看个位会得到相反判断。比较两位数要从更高的十位开始。", "比较两位数，先看十位；十位相同，再看个位。"]
    ],
    create: ["第三站 · 出一个数字谜", "编一个100以内的数字谜，要说清它有几个十、几个一。", "例如：我有6个十和3个一，我是谁？", "你的谜语把数位知识变成了线索。", "能从组成猜数，也能从一个数说组成，数感就会越来越稳。"]
  }),
  calculation: makeLesson({
    label: "人教数学 · 第四单元",
    title: "百以内加减策略",
    kicker: "计算策略卡 · 选择更聪明的路线",
    article: "计算 36 加 20，可以先想 3 个十加 2 个十；计算 36 加 4，可以先凑成 40。<br><br>数字不同，方便的方法也可能不同。",
    knowledge: ["100以内加减法", "整十数", "凑整", "估算检查"],
    explore: [
      ["第一站 · 按数位计算", "36 加 20，为什么只需要让十位发生变化？", "20是2个十，没有增加个位", "对，3 个十加 2 个十变成 5 个十，6 个一不变，所以是 56。", "因为20没有数字", "20 有数字，它表示 2 个十和 0 个一。", "整十数加减可以先看有几个十，再保留不变的个位。"],
      ["第二站 · 选择凑整", "算 36 加 4，为什么“凑成40”很方便？", "4正好补足36个位缺少的4", "对，6 加 4 得到一个新的十，36 就变成 40。", "因为所有加法答案都是40", "只有这道题正好凑成 40。要先观察数字之间的关系。", "计算前先观察数字，能发现凑整、拆分等更省力的路线。"]
    ],
    create: ["第三站 · 当算法推荐员", "给 48加20、48加2、48减8 各推荐一种方便算法。", "例如：48加2可以直接凑成50……", "你在根据数字特点选择方法，而不是机械使用同一步骤。", "熟练计算的核心，是看懂数字并灵活选择方法。"]
  }),
  patterns: makeLesson({
    label: "人教数学 · 找规律",
    title: "规律研究所",
    kicker: "规律探索卡 · 发现重复与变化",
    article: "彩旗按红、黄、蓝、红、黄、蓝排列；数字按 5、10、15、20 变化。<br><br>有的规律在重复，有的规律按照固定的数量增加或减少。",
    knowledge: ["找规律", "重复规律", "数列规律", "表达规律"],
    explore: [
      ["第一站 · 找重复单位", "红、黄、蓝、红、黄、蓝，最小的重复单位是什么？", "红、黄、蓝", "对，这三个颜色组成一组，后面整组重复。", "红、黄、蓝、红、黄、蓝", "整串当然也会重复，但我们要找最小的一组，才能更快预测后面。", "找重复规律时，先圈出最小重复单位。"],
      ["第二站 · 说清变化", "5、10、15、20 后面为什么是25？", "每次增加5", "对，把“每次增加 5”说清，就能继续写出很多个数。", "因为25看起来顺眼", "规律需要能解释前面每一步，而不只是觉得顺眼。", "发现数列规律后，要用一句话说明每次怎样变化。"]
    ],
    create: ["第三站 · 设计规律", "用颜色、动作或数字设计一个规律，让家人猜下一项。", "例如：拍手、跺脚、拍手、跺脚……", "你设计了可以被发现和继续的规律。", "真正理解规律，不只会接着填，还能自己创造并解释。"]
  }),
  problems: makeLesson({
    label: "人教数学 · 解决问题",
    title: "应用题证据局",
    kicker: "问题解决卡 · 找有用信息",
    article: "公园里原来有 28 个小朋友，又来了 10 个；后来有 6 个回家。<br><br>同一个故事可以提出不同问题。先弄清“知道什么、求什么”，才能选择算式。",
    knowledge: ["解决问题", "筛选信息", "数量关系", "检查答案"],
    explore: [
      ["第一站 · 先确定问题", "如果问“现在一共有多少人”，哪些信息有用？", "原来28人，又来10人", "对，求“又来以后的一共”，先把两部分合起来。", "后来6人回家", "这条信息发生在更后面。如果只问“又来以后”，暂时用不到它。", "应用题不是数字都要用。先看问题发生在故事的哪个时刻。"],
      ["第二站 · 检查答案", "算出 28 加 10 等于 38 后，怎样判断方向大致正确？", "有人来了，总人数应该比28多", "很好。先判断结果应该变大还是变小，可以发现加减方向是否用反。", "只要写得快就一定正确", "速度不能代替检查。用生活意义判断结果，是很有效的检查方法。", "解决问题后要回到故事检查：答案大小合理吗，单位写对了吗？"]
    ],
    create: ["第三站 · 一题多问", "根据公园故事，再提出一个需要用减法解决的问题。", "例如：38个小朋友中有6个回家，还剩多少人？", "你改变了问题，也改变了需要使用的数量关系。", "会提出问题，说明你能看懂信息之间可以怎样连接。"]
  })
});

const courseCatalog = [
  ["lotus", "chinese", "读", "统编语文 · 第六单元", "跟着《荷叶圆圆》学表达", "叠词、动作和想象"],
  ["rain", "chinese", "探", "统编语文 · 第六单元", "《要下雨了》自然侦探", "对话、证据和自然科学"],
  ["characters", "chinese", "字", "统编语文 · 识字与字词", "汉字侦探社", "偏旁、形近字和语境"],
  ["poems", "chinese", "诗", "统编语文 · 古诗积累", "古诗里的画面", "关键词、画面和人物心情"],
  ["suns", "chinese", "想", "统编语文 · 第二单元", "跟着《四个太阳》学想象", "愿望、理由和仿写"],
  ["animals", "chinese", "虫", "统编语文 · 第五单元", "动物儿歌里的秘密", "偏旁、习性和句式"],
  ["monkey", "chinese", "讲", "统编语文 · 第七单元", "《小猴子下山》选择实验室", "顺序、动作和因果"],
  ["shapes", "math", "形", "人教数学 · 第一单元", "图形设计师", "特征、拼组和空间想象"],
  ["subtraction", "math", "减", "人教数学 · 第二单元", "退位减法拆解室", "破十法和想加算减"],
  ["hundreds", "math", "数", "人教数学 · 第三单元", "百数表寻宝", "数位、顺序和比较"],
  ["calculation", "math", "算", "人教数学 · 第四单元", "百以内加减策略", "整十、凑整和检查"],
  ["market", "math", "买", "人教数学 · 第六单元", "欢乐购物街", "人民币和数量关系"],
  ["patterns", "math", "规", "人教数学 · 找规律", "规律研究所", "重复、变化和创造"],
  ["problems", "math", "问", "人教数学 · 解决问题", "应用题证据局", "信息、问题和检查"]
];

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
  const fallback = { stars: 0, rounds: 0, correct: 0, weak: {}, completed: {} };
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
  if (id === "homeScreen") renderCourseMap(document.querySelector("[data-filter].active")?.dataset.filter || "all");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCourseMap(filter = "all") {
  const courseMap = document.querySelector("#courseMap");
  const visible = courseCatalog.filter(([, subject]) => filter === "all" || subject === filter);
  courseMap.innerHTML = visible.map(([id, subject, icon, unit, title, summary]) => `
    <button class="subject-card ${subject} ${state.data.completed?.[id] ? "completed" : ""}" data-subject="${id}">
      <span class="subject-icon">${icon}</span>
      <span class="subject-copy">
        <small>${unit}</small>
        <strong>${title}</strong>
        <span>${summary}</span>
      </span>
      <span class="subject-arrow">去探索 →</span>
    </button>
  `).join("");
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
  state.data.completed ||= {};
  state.data.completed[state.lessonId] = (state.data.completed[state.lessonId] || 0) + 1;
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

document.querySelector("#courseMap").addEventListener("click", event => {
  const card = event.target.closest("[data-subject]");
  if (card) startPractice(card.dataset.subject);
});
document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item === button));
  renderCourseMap(button.dataset.filter);
}));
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
    state.data = { stars: 0, rounds: 0, correct: 0, weak: {}, completed: {} };
    saveData();
    renderCourseMap();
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
renderCourseMap();
