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
 * English technical terms stay in English here too — common in mainland tech
 * writing as well, though less pervasively than in Hong Kong.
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
    title: "Ryan Xu — Backend 与 Applied AI 工程师",
    description:
      "软件工程师，专注云基础设施、production AI 系统，以及受监管级别的 backend 工具。",
  },

  nav: { work: "项目", experience: "工作经历", beyond: "简历之外", resume: "简历", contact: "联系" },

  hero: {
    headline: "软件工程师，专注 backend 与 applied AI。",
    subtext:
      "云基础设施、production AI 系统，以及受监管环境下的身份验证工具。",
    readout: [
      { label: "职位", value: "软件工程师" },
      { label: "专注", value: "Backend / Platform" },
      { label: "兼顾", value: "Applied AI、金融科技" },
    ],
    viewProjects: "浏览项目",
    resume: "简历",
  },

  work: {
    heading: "项目",
    intro: "八个项目。已上线的会在新标签页打开；其余仅提供预览，取决于各自涉及什么。",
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
          "在实现之前先预测每个 test 的耗时影响，随后实测结果与预测相符。",
          "另一个相关的性能实验未带来耗时改善，如实汇报，而非悄悄略过。",
          "确认 AI agent 分析的是过时分支后，主动撤回该 bug report。",
          "通过直接测量两条 code path，定位间歇性失败的 cancellation test 成因，并修复底层 race condition，而非用 retry 掩盖。",
        ],
      },
      "signal-and-noise": {
        title: "信号与噪音",
        items: [
          "调整 error log 的默认严重级别，使后续新增的 error code 除非被刻意标记为需要告警，否则保持静默。",
          "修正 timeout 测试场景，使其真正走 client timeout 路径，而非仅验证 mock 的延迟行为。",
        ],
      },
      "systems-and-influence": {
        title: "系统与影响力",
        items: [
          "建立可复用的场景对齐审核流程，覆盖 canonical 文档、mock routing、end-to-end 调用与 assertion。",
          "为非确定性的 AI 行为建立可复现的回归测试场景：retry、格式错误与空响应、缺少 grounding，以及不同 provider 的协议差异。",
          "通过依赖梳理、明确的取舍、可复现的调查与 code review 影响技术决策 — 包括在证据改变时修正方向。",
        ],
      },
    },
  },

  experience: {
    heading: "工作经历",
    intro:
      "在一家身份验证公司三年，从 co-op 到 Software Engineer II；另有一学期担任系统课程助教，那门课正好解释了这一切为何成立。",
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
          "为 AI 辅助的企业实体与最终受益人发现构建 backend：provider 支撑的 API、grounded search，以及目前把关每次 merge 的确定性回归测试。",
      },
      "trulioo-junior": {
        title: "Junior Software Engineer",
        period: "2023年4月 – 2025年1月",
        description:
          "面向客户的验证 microfrontend，以及其背后的 event-driven 持久化 — retry、排序、重复事件与最终一致性。",
      },
      "trulioo-coop": {
        title: "Junior Software Engineer（Co-op）",
        period: "2022年5月 – 12月",
        description:
          "横跨 88 张 ticket 的全栈企业验证工作。独立完成一项功能的端到端交付 — web UI、microfrontend、SDK 与配置 — 此后主动提交后续重构。学期末以一个 graph database 原型收尾，从公开登记数据梳理公司股权关系。",
      },
      "ubc-ta": {
        title: "CPSC 213 助教",
        period: "2023年1月 – 4月",
        description:
          "Introduction to Computer Systems：从高级代码一路讲到 assembly、内存布局、I/O 设备、virtual processor 与并发。支持三个讲课班约 470 名学生 — 主持 lab、开放办公时间、回复课程论坛、批改与监考。",
      },
      "pspc-coop": {
        title: "Web Application Developer（Co-op）",
        period: "2021年9月 – 2022年4月",
        description:
          "为区域政府客户开发内部网页应用，前后端兼顾。评审同事的 pull request、直接处理客户需求，并交付一项全栈功能，涵盖 jQuery 表单与一次 code-first migration，把外键从一个表移到另一个表。",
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
    "finance-monorepo":
      "市场分析控制台：analyst 与 screener 服务构建在 Cloudflare Worker API 之上，配合已部署的 React 前端，用于研究与服务健康监控。",
    "badminton-scheduler":
      "为固定羽毛球小组设计的轮换调度工具：平衡场地、球员与队伍冲突规则，然后生成并跟踪每周赛程。",
    "quirky":
      "集合浏览器小游戏与工具的 hub — 十一款每日谜题，另有测验与计算器。无 build step、无后端、无需账户、无需下载：打开即玩。",
    "ai-learning-inbox":
      "持续收集 AI 相关帖子，将每条转化为简短摘要及「为何重要」注释，让 feed 变成可回顾的阅读列表。",
    "career-intel":
      "先看资格、后看相关度的求职搜索：hard gates 在任何相似度评分之前执行。每条结果附带佐证、差距与来源，并如实说明本次搜索未能覆盖的范围。",
    "personal-finance-hub":
      "以资产负债表为先的个人理财，围绕一个问题构建：现在该做什么？主界面先呈现拥有与负债，而非一列交易记录。",
    "position-lens":
      "只读的投资组合复盘。将某一时点的快照转为确定性的收盘后报告，仅在需要时才向外请求研究数据。刻意不设下单 endpoint。",
    "threads-autoposter":
      "Threads 的起草、调度与发布。设计上在接入真实凭证之前即可完整演练：发布默认为 dry run，未设置 API key 时文案生成回退到确定性的预设内容。",
  },

  switcher: { label: "语言" },
  themeToggle: "切换浅色／深色",
};
