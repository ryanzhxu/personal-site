import type { Dictionary } from "./types";

/**
 * Hong Kong Traditional Chinese (zh-Hant-HK).
 *
 * HK conventions, deliberately not Taiwan's — these differ on exactly the
 * vocabulary a software CV is made of: 軟件 not 軟體, 解像度 not 解析度,
 * 質素 not 品質, 網誌 not 部落格, 互聯網 not 網際網路.
 *
 * English technical terms are LEFT IN ENGLISH on purpose. Hong Kong
 * professional writing code-switches; inventing Chinese equivalents for
 * backend / API / CI would read as translated-from-Taiwan, not as local.
 * Do not "finish translating" these.
 *
 * Draft copy pending Ryan's review.
 */
export const zhHK: Dictionary = {
  locale: "zh-hk",
  htmlLang: "zh-Hant-HK",
  nativeName: "繁體",
  prefix: "/zh-hk",
  displayName: "Ryan Xu",

  meta: {
    title: "Ryan Xu — Backend 與 Applied AI 工程師",
    description:
      "軟件工程師，專注雲端基建、production AI 系統，以及受規管級別的 backend 工具。",
  },

  nav: { work: "作品", beyond: "履歷以外", resume: "履歷", contact: "聯絡" },

  hero: {
    headline: "Backend、Applied AI，金融級可靠性。",
    subtext:
      "雲端基建、production AI 系統，以及受規管級別的 backend 工具。寫出來是為了讓人讀得懂，也為了讓人信得過。",
    readout: [
      { label: "職位", value: "軟件工程師" },
      { label: "專注", value: "Backend / Platform" },
      { label: "兼及", value: "Applied AI、金融科技" },
    ],
    viewProjects: "瀏覽作品",
    resume: "履歷",
  },

  work: {
    heading: "作品",
    intro: "八個項目。已上線的會在新分頁開啟；其餘只提供預覽，視乎各自涉及甚麼。",
    liveLabel: "已上線 · 於新分頁開啟",
    privateLabel: "私人項目 · 只供預覽",
    internalLabel: "內部工具 · 只供預覽",
    source: "原始碼 ↗",
    openInNewTab: (name) => `在新分頁開啟 ${name}`,
  },

  beyond: {
    heading: "履歷以外",
    intro:
      "履歷條目容易壓平的部分：動手之前先量度了甚麼、行不通時如何如實匯報，以及事後為大家省下了多少雜訊。",
    clusters: {
      "engineering-judgment": {
        title: "工程判斷",
        items: [
          "在實作之前先預測每個 test 的時間影響，其後實測結果與預測相符。",
          "另一個相關的效能實驗未帶來時間改善，如實匯報，而非悄悄略過。",
          "確認 AI agent 分析的是過時分支後，主動撤回該 bug report。",
          "透過直接量度兩條 code path，找出間歇性失敗的 cancellation test 成因，並修正底層 race condition，而非加 retry 掩蓋。",
        ],
      },
      "signal-and-noise": {
        title: "訊號與雜訊",
        items: [
          "調整 error log 的預設嚴重程度，令日後新增的 error code 除非刻意標示為需要警示，否則保持靜默。",
          "修正 timeout 測試情境，令其真正走 client timeout 的路徑，而非只驗證 mock 的延遲行為。",
        ],
      },
      "systems-and-influence": {
        title: "系統與影響力",
        items: [
          "建立可重用的情境對齊審核流程，涵蓋 canonical 文件、mock routing、end-to-end 呼叫與 assertion。",
          "編寫最初的 agent 指引與 AI engineering workflow；其後由同事持續維護，配合 provider、timeout、recovery、summary 及 source collection 行為的演變。",
          "透過依賴關係梳理、明確的取捨、可重現的調查與 code review 影響技術決策 — 包括在證據改變時修正方向。",
        ],
      },
    },
  },

  contact: { heading: "聯絡", github: "GitHub ↗", linkedin: "LinkedIn ↗", resume: "履歷" },

  resume: {
    heading: "履歷",
    downloadPdf: "下載 PDF",
    skills: "技術技能",
    experience: "工作經驗",
    education: "學歷",
    // HK CVs are English by default, so this states a fact rather than apologising.
    languageNote: "履歷內容以英文為準。",
  },

  projects: {
    "finance-monorepo":
      "市場分析主控台：analyst 及 screener 服務建於 Cloudflare Worker API 之上，配合已部署的 React 前端，用於研究與服務健康監察。",
    "badminton-scheduler":
      "為恆常羽毛球組別而設的輪換排程工具：平衡場地、球員與隊伍衝突規則，然後生成並追蹤每週賽程。",
    "orbit":
      "集合八個瀏覽器小遊戲與工具的 hub — 每日謎題、測驗與計算機。無 build step、無後端、無需帳戶、無需下載：打開即玩。",
    "ai-learning-inbox":
      "持續收集 AI 相關貼文，將每則轉化為簡短摘要及「為何重要」註解，令 feed 變成可回顧的閱讀清單。",
    "career-intel":
      "先看資格、後看相關度的求職搜尋：hard gates 在任何相似度評分之前執行。每項結果附帶佐證、落差與來源，並如實交代今次搜尋未能覆蓋的範圍。",
    "personal-finance-hub":
      "以資產負債表為先的個人理財，圍繞一個問題而建：現在應該做甚麼？主畫面先呈現擁有與欠負，而非一列交易紀錄。",
    "position-lens":
      "唯讀的投資組合檢視。將某一時點的快照轉為確定性的收市後報告，僅在有需要時才向外請求研究資料。刻意不設下單 endpoint。",
    "threads-autoposter":
      "Threads 的草擬、排程與發佈。設計上在接入真實憑證之前已可完整試行：發佈預設為 dry run，未設 API key 時文案生成回退至確定性的預設內容。",
  },

  switcher: { label: "語言" },
  themeToggle: "切換淺色／深色",
};
