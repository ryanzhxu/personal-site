import type { Dictionary } from "./types";

/**
 * Simplified Chinese (zh-Hans), mainland conventions.
 *
 * IMPORTANT: this is NOT a character conversion of the Hong Kong file. HK and
 * mainland genuinely diverge on word choice, not just glyphs — verified
 * examples include 解像度 (HK) vs 分辨率 (mainland) and 質素 (HK) vs 質量
 * (mainland). Running OpenCC over zh-hk.ts would produce Simplified characters
 * carrying Hong Kong wording, which reads as foreign.
 *
 * Deliberate mainland word choices made here, where HK differs:
 *   履歷 → 简历      聯絡 → 联系      原始碼 → 源代码
 *   主控台 → 控制台   分頁 → 标签页    情境 → 场景
 *   排程 → 调度      唯讀 → 只读      貼文 → 帖子
 *   基建 → 基础设施   訊號 → 信号      雜訊 → 噪音
 *   學歷 → 教育背景   作品 → 项目      接線 → 对接
 *
 * ENGLISH POLICY — this is where zh-cn and zh-hk deliberately diverge most,
 * and the divergence is the localisation working, not an inconsistency:
 *
 *   Hong Kong code-switches heavily. HK job listings themselves write
 *   前端（Frontend）、後端（Backend）、全端（Full Stack）, so leaving Latin
 *   technical words inline there is idiomatic. zh-hk.ts keeps them.
 *
 *   Mainland technical writing translates concept words. Real mainland job
 *   descriptions read 后端服务, 分布式系统, 事件驱动, 限流/熔断/重试/超时,
 *   微服务架构 — none of those left in English. So this file translates them.
 *
 * What still stays in English here, because mainland writing keeps it too:
 *   - acronyms: AI, API, SDK, UI, I/O, PDF
 *   - product and proper nouns: React, TypeScript, C#, .NET, AWS, jQuery,
 *     Cloudflare Workers, Threads, GitHub, LinkedIn, Prisma, Next.js
 *   - Ryan's actual employment titles, which are English at the employer
 *
 * Punctuation is mainland too: “” for quotation, not the 「」 used in zh-hk.
 *
 * Draft copy pending Ryan's review.
 */
export const zhCN: Dictionary = {
  locale: "zh-cn",
  htmlLang: "zh-Hans",
  nativeName: "简体",
  prefix: "/zh-cn",
  displayName: "Ryan Xu",

  meta: {
    title: "Ryan Xu — 后端与 AI 应用工程师",
    description:
      "软件工程师，专注云基础设施、生产环境 AI 系统，以及受监管级别的后端工具。",
  },

  nav: { work: "项目", experience: "工作经历", beyond: "简历之外", resume: "简历", contact: "联系", lab: "rxlab" },

  hero: {
    headline: "软件工程师，专注后端与 AI 应用。",
    subtext:
      "云基础设施、生产环境 AI 系统，以及受监管环境下的身份验证工具。",
    readout: [
      { label: "职位", value: "软件工程师" },
      { label: "专注", value: "后端 / 平台" },
      { label: "兼顾", value: "AI 应用、金融科技" },
    ],
    origin:
      "在多伦多出生，童年有一段在广州度过，之后在温哥华长大。母语粤语 — 这也是本网站提供三种语言的原因。",
    viewProjects: "浏览项目",
    resume: "简历",
  },

  work: {
    heading: "项目",
    intro: (count) =>
      `${count} 个项目。已上线的会在新标签页打开；其余仅提供预览，取决于各自涉及什么。`,
    liveLabel: "已上线 · 在新标签页打开",
    privateLabel: "私有项目 · 仅供预览",
    internalLabel: "内部工具 · 仅供预览",
    source: "源代码 ↗",
    openInNewTab: (name) => `在新标签页打开 ${name}`,
  },

  beyond: {
    heading: "简历之外",
    intro:
      "简历条目容易压平的部分：动手之前先量化了什么、行不通时如何如实汇报，以及事后为大家减少了多少噪音。",
    clusters: {
      "engineering-judgment": {
        title: "工程判断",
        items: [
          "在实现之前先预测每个测试的耗时影响，随后实测结果与预测相符。",
          "另一个相关的性能实验未带来耗时改善，如实汇报，而非悄悄略过。",
          "确认 AI 智能体分析的是过时分支后，主动撤回该缺陷报告。",
          "通过直接测量两条代码路径，定位间歇性失败的取消测试成因，并修复底层竞态条件，而非用重试掩盖。",
        ],
      },
      "signal-and-noise": {
        title: "信号与噪音",
        items: [
          "调整错误日志的默认严重级别，使后续新增的错误码除非被刻意标记为需要告警，否则保持静默。",
          "修正超时测试场景，使其真正走客户端超时路径，而非仅验证模拟对象的延迟行为。",
        ],
      },
      "systems-and-influence": {
        title: "系统与影响力",
        items: [
          "建立可复用的场景对齐审核流程，覆盖权威文档、模拟路由、端到端调用与断言。",
          "为非确定性的 AI 行为建立可复现的回归测试场景：重试、格式错误与空响应、缺少事实依据，以及不同服务方的协议差异。",
          "通过依赖梳理、明确的取舍、可复现的调查与代码评审影响技术决策 — 包括在证据改变时修正方向。",
        ],
      },
    },
  },

  experience: {
    heading: "工作经历",
    intro:
      "在一家身份验证公司三年，从实习做到 Software Engineer II；另有一学期担任系统课程助教，那门课正好解释了这一切为何成立。",
    locations: {
      trulioo: "加拿大温哥华",
      ubc: "加拿大温哥华",
      pspc: "加拿大温哥华",
    },
    roles: {
      "trulioo-swe2": {
        title: "Software Engineer II",
        period: "2025年2月 – 至今",
        description:
          "为 AI 辅助的企业实体与最终受益人发现构建后端：服务方支撑的 API、有据可溯的检索，以及目前把关每次合并的确定性回归测试。",
      },
      "trulioo-junior": {
        title: "Junior Software Engineer",
        period: "2023年4月 – 2025年1月",
        description:
          "面向客户的验证微前端，以及其背后的事件驱动持久化 — 重试、排序、重复事件与最终一致性。",
      },
      "trulioo-coop": {
        title: "Junior Software Engineer（实习）",
        period: "2022年5月 – 12月",
        description:
          "横跨 88 张工单的全栈企业验证工作。独立完成一项功能的端到端交付 — 网页 UI、微前端、SDK 与配置 — 此后主动提交后续重构。学期末以一个图数据库原型收尾，从公开登记数据梳理公司股权关系。",
      },
      "ubc-ta": {
        title: "CPSC 213 助教",
        period: "2023年1月 – 4月",
        description:
          "计算机系统导论：从高级语言代码一路讲到汇编、内存布局、I/O 设备、虚拟处理器与并发。支持三个讲课班约 470 名学生 — 主持实验课、开放答疑时间、回复课程论坛、批改与监考。",
      },
      "pspc-coop": {
        title: "Web Application Developer（实习）",
        period: "2021年9月 – 2022年4月",
        description:
          "为区域政府客户开发内部网页应用，前后端兼顾。评审同事的合并请求、直接处理客户需求，并交付一项全栈功能，涵盖 jQuery 表单与一次代码优先的数据库迁移，把外键从一个表移到另一个表。",
      },
    },
  },

  curiosity: {
    heading: "好奇心",
    intro:
      "与工作无关。我喜欢弄清楚一个地方为何变成今天的样子，并且用与这里其他内容相同的标准：按顺序讲因果、标注年份，并清楚区分已经查证与尚未查证的部分。都在美国，因为那是我一直在走的地方。属于我的城市在下面。",
    items: {
      "first-freeway": {
        title: "美国第一条高速公路，至今仍是 1940 年的规格",
        body: "Arroyo Seco Parkway 于 1940 年 12 月 30 日通车，连接洛杉矶市中心与帕萨迪纳。它被列为国家历史地标，因此从未现代化 — 匝道口仍设停车标志，也没有加速车道。我在 2026 年 1 月用一天时间在洛杉矶开车，几乎可以肯定没有经过它。",
      },
      "cars-first": {
        title: "为何洛杉矶摊开，而纽约叠高",
        body: "纽约的城市形态在十九世纪、汽车出现之前就已定型，岛上无处可去，只能向上发展，于是有了密度与轨道交通。洛杉矶的人口爆发恰好赶上汽车普及，又身处毫无限制的开阔盆地，于是修的是高速公路。纽约是先有密度，汽车迁就它；洛杉矶是先有汽车，城市迁就它。",
      },
      "alaska": {
        title: "把阿拉斯加隔开的，正是它被卖掉的原因",
        body: "俄国在 1867 年以 720 万美元卖掉阿拉斯加，一部分为了偿还克里米亚战争的债务，一部分是不想让它落入英国手中。当时英国控制的，正是今天的不列颠哥伦比亚省 — 而那片土地，至今仍把阿拉斯加与美国本土分开。",
      },
    },
  },

  colophon: {
    heading: "制作说明",
    intro:
      "这个网站是怎么建成的，以及代价是什么。下面的数字是量出来的，不是说出来的 — 字体体积在每次生成页面时直接读取实际文件，所以不会过期。",
    measuredLabel: "实测",
    link: "制作说明",
    footnote:
      "这里的一切都是静态文件。没有服务器、没有数据库、没有账户系统，因为个人网站根本不需要，而每一项都是额外要维护的东西。",
    entries: {
      stack: {
        title: "刻意做成静态",
        body: "Next.js 导出为纯文件，由 Cloudflare 边缘节点提供。你打开这一页时，没有任何服务器在执行我的代码 — HTML 在构建时已经写好，直接交给你。这是最便宜的托管方式，也是最少东西会坏的做法。",
      },
      fonts: {
        title: "把中文字体裁到刚好",
        body: "提供中文就是提供数以千计的字。上游字体家族约 125MB。一个构建脚本会读出本站实际用到的每一个中文字，把字体裁到只剩这些；另有检查程序，一旦新文案出现子集未覆盖的字就让构建失败。它已经拦截过四次。",
      },
      prefetch: {
        title: "我不小心发出去的一 MB",
        body: "语言切换器位于置顶栏，所以始终在画面上。Next 默认会 prefetch 链接，于是每一位英文访客都默默下载了两个中文版本及其字体 — 一个没有中文的页面，却收了一 MB 的字。看源代码永远找不到：那些请求只在真实浏览器 hydration 之后才出现。最后一个属性就修好了。",
      },
      languages: {
        title: "三种语言，刻意不一致",
        body: "香港版与内地版并非同一段文字换字形。香港的写法本身夹杂英文 — 当地招聘广告就写“前端（Frontend）”— 所以繁体版保留英文技术词。内地技术写作会翻译，所以简体版写“后端”“微前端”“事件驱动”。两边用同一套措辞，其中一边必然读起来像外人写的。",
      },
      privacy: {
        title: "这一页对你知道什么",
        body: "没有 cookie、没有指纹追踪、没有第三方嵌入，也没有广告或社交网站的脚本。一条严格的 content-security policy 列明所有获准执行的来源，而清单很短：本站，加上 Cloudflare 那个不收集个人信息的访客统计。这条策略最初几周连统计本身都一并挡掉了，而且是悄悄挡的，直到被量出来为止。",
      },
      motion: {
        title: "动效可以关掉",
        body: "光标、点阵、雷达扫描与区块淡入，全都会检查你的系统是否要求减少动态效果，若是则以静态呈现。这不是藏在菜单里的开关 — 它跟随你操作系统本来就有的设置。",
      },
    },
  },

  cities: {
    heading: "四座城市",
    intro:
      "四个我一再回去的地方。每一个都有它变成今天样子的原因，也有它属于我的原因 — 而这两个原因并不相同。",
    items: {
      toronto: {
        name: "多伦多",
        fact: "Spadina Expressway 从 1940 年代开始规划，1971 年 6 月 3 日被取消，当时北段已经建成。多伦多面对过与温哥华同样的争论，结果却不同：它拦下了一条高速公路，但 Gardiner 与 Don Valley Parkway 早已存在，于是这座城市只实现了一半的决定。Allen Road 至今仍然止于当年争论结束的地方。",
        mine: "我在这里出生，不到一个月就离开。此后二十五年没有再回去，但它依然像我来自的地方。",
      },
      guangzhou: {
        name: "广州",
        fact: "从 1757 到 1842 年，清廷下令这里是西方人唯一可以合法通商的口岸。外商只能留在珠江边的十三行，不得进入国内其他地方。早在深圳出现之前的几百年，它已经是世界性的港口。",
        mine: "我童年的十年在这里 — 幼儿园和小学的一部分。离开之后八年才再回去，而我第一样认出来的，是食物。",
      },
      vancouver: {
        name: "温哥华",
        fact: "北美唯一市中心没有高速公路的大城市。1967 年，市议会通过在 Carrall Street 修建一条架空八车道公路，方案会拆掉 Strathcona 约 600 间房屋，并在唐人街架起十米高的高架桥。居民组织起来反对，规划委员会主席辞职抗议，1968 年方案被否决。",
        mine: "从小学、中学到大学，还有我所有的朋友。我人生的大部分，以及其中大部分的决定，都在这里。",
      },
      "hong-kong": {
        name: "香港",
        fact: "全境约四分之三是山地或受保护的郊野公园 — 其中约四成是自 1970 年代起受法律保护的郊野公园 — 而只有大约百分之七的土地划作住宅用途。那些高楼并非人多的结果，而是一座城市决定保留大部分土地、把其余的往上叠起来的结果。",
        mine: "它是隔着边界从广州传到我这里的：新闻、剧集、电影。在我真正踏足之前，我对广府文化的认识大多来自它。",
      },
    },
  },

  contact: { heading: "联系", github: "GitHub ↗", linkedin: "LinkedIn ↗", resume: "简历" },

  resume: {
    heading: "简历",
    downloadPdf: "下载 PDF",
    skills: "技术技能",
    experience: "工作经历",
    education: "教育背景",
    languageNote: "简历内容以英文为准。",
  },

  projects: {
    "maplebenefits":
      "免费且保护隐私的工具，助你发现可能错过的加拿大政府福利。只需填一次简短问卷，即可看到你可能符合资格的所有联邦及省级福利 — 按估算金额排序，每项附有浅白的符合理由及申请方法。提供英文、繁体中文及简体中文，无需注册、不作追踪：答案只留在浏览器。",
    "finance-monorepo":
      "市场分析控制台：分析与筛选服务构建在 Cloudflare Worker API 之上，配合已部署的 React 前端，用于研究与服务健康监控。",
    "courtly":
      "免费的球拍运动轮换调度工具 — 羽毛球、匹克球、网球、板式网球、乒乓球。粘贴球员名单即可生成公平的每一轮：人人有得打、搭档每轮更换，而不想撞在一起的组合也不会撞在一起。每位球员用自己的手机打开同一条链接查看赛程，不必再围着组织者那部手机。它最初是为我自己的球队而做的。",
    "vancouver-bus-map":
      "大温哥华地区每一辆公交车的实时地图，整个架构由一个限制决定：TransLink 的接口对每个密钥每天只允许 1,000 次请求。浏览器从不直接调用 TransLink——所有请求由一个持久对象统一发出，测试会在任何改动超出上限时让构建失败。两次轮询之间，每辆公交车按自己实测的速度沿真实路线向前推算；标记会随推算变旧而淡出，所以地图不会把推测当作事实。",
    "quirky":
      "集合浏览器小游戏与工具的合集 — 十一款每日谜题，另有测验与计算器。无构建步骤、无后端、无需账户、无需下载：打开即玩。",
    "neon-keep":
      "霓虹主题的浏览器街机游戏，内含两款小游戏。一款是刁钻石像鬼把守金库的猜谜游戏——只能问旁敲侧击的是非题，不能直接问密码。另一款是只有一条命的生存游戏，需要按攻击预示的方向闪避或招架，判定窗口随波数递减。无构建步骤、无后端、无需账户。",
    "personality":
      "一个四字母性格测试，会告诉你结果里还藏着哪个类型。三十六道题，七档量表，答题过程中不显示任何实时统计。无需注册，不保存任何数据，也不上传到任何地方。",
    "farewatch":
      "监控航班价格，当某条航线价格跌破上限时发送邮件提醒。监控项目通过密码保护的管理页面创建与管理，也提供公开的订阅表单供任何人申请新的监控——申请需经审批方可生效。每日查询额度会分配给所有已启用的监控项目，避免单一航线耗尽额度。",
    "ai-learning-inbox":
      "持续收集 AI 相关帖子，将每条转化为简短摘要及“为何重要”注释，让信息流变成可回顾的阅读列表。",
    "career-intel":
      "先看资格、后看相关度的求职搜索：硬性条件筛选在任何相似度评分之前执行。每条结果附带佐证、差距与来源，并如实说明本次搜索未能覆盖的范围。",
    "personal-finance-hub":
      "以资产负债表为先的个人理财，围绕一个问题构建：现在该做什么？主界面先呈现拥有与负债，而非一列交易记录。",
    "position-lens":
      "只读的投资组合复盘。将某一时点的快照转为确定性的收盘后报告，仅在需要时才向外请求研究数据。刻意不设下单接口。",
    "threads-autoposter":
      "Threads 的起草、调度与发布。设计上在接入真实凭证之前即可完整演练：发布默认为空跑模式，未设置 API 密钥时文案生成回退到确定性的预设内容。",
    "robofolio":
      "两个相互隔离、无人值守的自动交易策略，通过 IBKR API 下单——一个是系统化策略，另一个根据 finance-monorepo 的信号反应——各自使用固定的起始资金，并设有自动回撤熔断开关，与任何真实投资组合完全隔离。",
  },

  switcher: { label: "语言" },
  themeToggle: "切换浅色／深色",
};
