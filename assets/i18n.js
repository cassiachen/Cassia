/* 中英双语切换
   做法：正文写英文，这里维护一份「英文 → 中文」词典。
   切换时遍历所有文本节点，命中词典就替换，没命中就保持英文。
   选择记在 localStorage，下次打开自动沿用。 */

(function () {
  var DICT = {
    /* ---------- 全站通用 ---------- */
    "Skip to content": "跳到主要内容",
    "Cassia Chen": "陈静媛",
    "Cases": "案例",
    "Writing": "写作",
    "Projects": "项目",
    "Life": "生活",
    "Now": "现在",
    "Contact": "联系",
    "Press G for grid": "按 G 显示栅格",
    "Components": "组件总览",

    /* ---------- 首屏 ---------- */
    "I work in overseas sales.": "我做海外销售。",
    "I also write, build tools and take photos.": "平时也写点东西、做点小工具、拍拍照。",
    "Based in Shenzhen. I got into export sales before graduating and stayed for the part I like: finding the right partners and keeping a deal moving until it ships.":
      "人在深圳。还没毕业就入了外贸这行，一直做到现在，是因为喜欢中间这段：找到合得来的人，把一单跟到发货。",
    "Revenue": "销售额",
    "USD 300,000+": "30 万美元以上",
    "Shipments": "出货",
    "400+ cross-border": "400+ 跨境",
    "Conversations": "客户沟通",
    "3,000+ customers": "3,000+ 次",

    /* ---------- 关于 ---------- */
    "About": "关于",
    "I'm Cassia, an overseas sales representative at a printing equipment company in Shenzhen. Most of my days go to European distributors: finding them, working out whether they fit, then keeping the conversation alive through samples, quotations and shipping dates.":
      "我是 Cassia，在深圳一家印刷设备公司做海外销售。一天大部分时间都花在欧洲经销商身上：找客户，看合不合得来，然后靠样品、报价、船期，一直把话聊下去。",
    "The rest of the time I write down how this job actually works, build small tools about time, and take photographs. This site is where all of it lands.":
      "其余时间，我会把这行的门道写下来，做几个跟时间有关的小工具，也拍拍照。这些都放在这个网站上。",
    "Overview": "概览",
    "Business English": "商务英语",
    "CET-6 · Fluent": "CET-6 · 流利",
    "Based in": "常驻",
    "Shenzhen · GMT+8": "深圳 · GMT+8",
    "B.A. Business English": "商务英语学士",
    "USD revenue generated": "美元销售额",
    "Cross-border shipments": "跨境发货",
    "Customer communications": "客户沟通",
    "European distributors secured": "签约欧洲经销商",

    /* ---------- 案例 ---------- */
    "Three things I actually did": "我真正做过的三件事",
    "Represented Procolored at one of Europe's largest printing industry exhibitions.":
      "代表 Procolored 参加欧洲最大的印刷行业展会之一。",
    "May 2026 · Trade show": "2026 年 5 月 · 展会",
    "CRM System Development": "CRM 系统搭建",
    "Built an overseas customer workflow in Notion: lead tracking, quotation and follow-up.":
      "用 Notion 搭了一套海外客户流程：追线索、报价、跟进。",
    "Oct 2025 · Systems": "2025 年 10 月 · 系统",
    "European Distributor Development": "欧洲经销商开发",
    "Secured cooperation with two European distributors, from first contact to sample orders.":
      "从第一次接触到样品单，谈成两家欧洲经销商。",
    "Feb – May 2026 · Channel": "2026 年 2–5 月 · 渠道",
    "← All cases": "← 全部案例",
    "Role": "角色",
    "Sales representative": "销售代表",
    "When": "时间",
    "Market": "市场",
    "Europe · multi-country": "欧洲 · 多国",
    "Output": "产出",
    "Leads TBD": "线索数待补",
    "Designer & owner": "设计与搭建",
    "Tool": "工具",
    "Notion": "Notion",
    "Scope": "范围",
    "Lead → after-sales": "线索 → 售后",
    "Prospecting & negotiation": "开发与谈判",
    "Result": "结果",
    "2 distributors": "2 家经销商",
    "Background": "背景",
    "What I did": "我做了什么",
    "The show runs three days. The follow-up runs thirty.":
      "展会开三天，跟进要做三十天。",
    "Every lead gets a next action date. Everything else is decoration.":
      "每条线索都得写下下次联系的时间。别的都是摆设。",
    "Signing a distributor takes weeks. Keeping them selling takes new reasons every quarter.":
      "签下一家经销商要几周，但要让他们一直卖，每个季度都得给点新理由。",
    "FESPA is one of Europe's largest printing industry exhibitions. Procolored went to reach distributors and resellers across Europe, and the target was qualified conversations we could follow up once the show closed.":
      "FESPA 是欧洲最大的印刷展会之一。Procolored 去参展，是想认识欧洲各地的经销商和代理商。真正要攒的，是展会后还能接着聊的那几个人。",
    "← Previous": "← 上一篇",
    "Next →": "下一篇 →",

    /* ---------- 写作 ---------- */
    "Methods, written down": "把方法写下来",
    "How to develop customers: a repeatable method": "怎么开发客户：一套能反复用的方法",
    "Method · Draft": "方法论 · 草稿",
    "How to run market research": "怎么做市场调研",
    "Research · Draft": "调研 · 草稿",
    "How to build a distributor network": "怎么搭起经销商网络",
    "Channel · Draft": "渠道 · 草稿",
    "← All writing": "← 全部文章",
    "How to develop customers:": "怎么开发客户：",
    "a repeatable method": "一套能反复用的方法",
    "Finding overseas customers works like a pipeline you can run every week. Here is the one I use.":
      "开发海外客户，有点像一条每周都要跑的流水线。下面这条，就是我在用的。",
    "Most deals die between the second and fourth message.":
      "大部分单子死在第二条和第四条消息之间。",
    "Topic": "主题",
    "Published": "发布",
    "TBD": "待定",
    "Reading": "阅读",
    "TBD min": "待定分钟",
    "Status": "状态",
    "Draft": "草稿",
    "Article": "文章",
    "More writing": "更多文章",
    "Keep reading": "接着读",
    "All writing": "全部文章",

    /* ---------- 项目 ---------- */
    "Tools about time": "关于时间的工具",
    "Turns every purchase into the working hours it actually costs.":
      "把每一笔消费，换算成你真正要付出多少小时。",
    "A personal planning page that breaks a day into a path you can actually walk.":
      "一个时间规划页，把一天拆成一条真走得完的路线。",
    "Work out your real hourly rate — and what a price tag means in hours.":
      "算算你真实的时薪，再看看一个价签背后是多少个小时。",
    "Mini program": "小程序",
    "TimeValue · WeChat mini program": "TimeValue · 微信小程序",
    "Cassia · this website": "Cassia · 这个网站",
    "Personal site": "个人站点",

    /* ---------- 生活 / 现在 ---------- */
    "Photos and videos": "照片与视频",
    "Now · Sep 2026": "现在 · 2026 年 9 月",
    "Three more repositories on GitHub": "GitHub 上还有三个仓库",
    "TimeValue mini program · V2 · this site": "TimeValue 小程序 · V2 · 这个网站",
    "Also on": "也可以在这里找到我：",
    "Photo 01 · 16:9": "照片 01 · 16:9",
    "Photo 02 · 4:3": "照片 02 · 4:3",
    "Photo 03 · 4:3": "照片 03 · 4:3",
    "Photo 04 · 4:3": "照片 04 · 4:3",
    "Photo 05 · 4:3": "照片 05 · 4:3",
    "Photo 06 · 4:3": "照片 06 · 4:3",
    "Photography. Drop files into assets/photos/ and swap the boxes for <img>. Six across two rows keeps the grid even.":
      "摄影作品。把图放进 assets/photos/，再把占位块换成 <img>。六张排两行，网格最稳。",
    "Video title TBD": "视频标题待补",
    "Platform · length": "平台 · 时长",
    "What I am into lately": "最近在看的、在听的",
    "On my desk": "在读",
    "On screen": "在看",
    "On repeat": "在听",
    "Manchester by the Sea": "《海边的曼彻斯特》",
    "Productize yourself": "把自己产品化",
    "Becoming yourself": "成为自己",
    "On the way to becoming yourself, nobody can beat you.": "在成为自己这条路上，没人能赢过你。",

    /* ---------- 联系 / 页脚 ---------- */
    "Say hello. I answer email.": "想聊就写信，我会回。",
    "WhatsApp ↗": "WhatsApp ↗",
    "© 2026 Cassia Chen · Shenzhen": "© 2026 陈静媛 · 深圳",
    "Case template": "案例模板",

    /* ---------- 404 ---------- */
    "Nothing lives at this address. The link may be old, or the page may not exist yet.":
      "这个地址没有对应的页面。链接可能过期了，或者页面还没做出来。",
    "Back to home": "回首页",
    "See the cases": "看案例",
    "Home": "首页",
    "Index": "首页",
    "Selected work": "精选案例",
    "Methods": "方法文章",
    "Style guide": "样式指南"
  };

  var KEY = 'site-lang';
  var current = 'en';
  var texts = [];

  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent) continue;
      if (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') continue;
      if (!node.nodeValue.trim()) continue;
      texts.push({ node: node, en: node.nodeValue });
    }
  }

  function apply(lang) {
    texts.forEach(function (t) {
      var key = t.en.trim();
      var val = lang === 'zh' ? (DICT[key] || key) : key;
      t.node.nodeValue = t.en.replace(key, val);
    });
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    var btn = document.querySelector('[data-lang-toggle]');
    if (btn) btn.textContent = lang === 'zh' ? 'EN' : '中文';
  }

  function mount() {
    var nav = document.querySelector('.site-head .nav');
    if (!nav) return;
    var a = document.createElement('a');
    a.href = '#';
    a.className = 'lang-toggle';
    a.setAttribute('data-lang-toggle', '');
    a.textContent = current === 'zh' ? 'EN' : '中文';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      current = current === 'zh' ? 'en' : 'zh';
      try { localStorage.setItem(KEY, current); } catch (err) {}
      apply(current);
    });
    nav.appendChild(a);
  }

  try {
    var saved = localStorage.getItem(KEY);
    if (saved === 'zh' || saved === 'en') current = saved;
  } catch (err) {}

  collect();
  mount();
  apply(current);

  /* 滚动浮现：进入视口时轻微淡入上移 */
  (function () {
    var els = document.querySelectorAll('.section, .hero, .project');
    if (!('IntersectionObserver' in window) || !els.length) return;
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });
    els.forEach(function (el) { io.observe(el); });
  })();
})();
