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

  nav: { work: "作品", experience: "工作經驗", beyond: "履歷以外", resume: "履歷", contact: "聯絡" },

  hero: {
    headline: "軟件工程師，專注 backend 與 applied AI。",
    subtext:
      "雲端基建、production AI 系統，以及受規管環境下的身分驗證工具。",
    readout: [
      { label: "職位", value: "軟件工程師" },
      { label: "專注", value: "Backend / Platform" },
      { label: "兼及", value: "Applied AI、金融科技" },
    ],
    origin:
      "在多倫多出生，童年有一段在廣州度過，其後在溫哥華長大。母語粵語 — 這也是本網站設有三種語言的原因。",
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
          "為非確定性的 AI 行為建立可重現的回歸測試情境：retry、格式錯誤與空白回應、缺少 grounding，以及不同 provider 的協定差異。",
          "透過依賴關係梳理、明確的取捨、可重現的調查與 code review 影響技術決策 — 包括在證據改變時修正方向。",
        ],
      },
    },
  },

  experience: {
    heading: "工作經驗",
    intro:
      "在一間身分驗證公司三年，由 co-op 到 Software Engineer II；另有一學期擔任系統課程助教，那門課正好解釋了這一切為何行得通。",
    locations: {
      trulioo: "加拿大溫哥華",
      ubc: "加拿大溫哥華",
      pspc: "加拿大溫哥華",
    },
    roles: {
      "trulioo-swe2": {
        title: "Software Engineer II",
        period: "2025年2月 – 現在",
        description:
          "為 AI 輔助的企業實體與最終受益人查找建立 backend：provider 支援的 API、grounded search，以及現時把關每次 merge 的確定性回歸測試。",
      },
      "trulioo-junior": {
        title: "Junior Software Engineer",
        period: "2023年4月 – 2025年1月",
        description:
          "面向客戶的驗證 microfrontend，以及其背後的 event-driven 持久化 — retry、排序、重複事件與最終一致性。",
      },
      "trulioo-coop": {
        title: "Junior Software Engineer（Co-op）",
        period: "2022年5月 – 12月",
        description:
          "橫跨 88 張 ticket 的全端企業驗證工作。獨力完成一項功能的端到端交付 — web UI、microfrontend、SDK 與設定 — 其後主動提交後續重構。學期尾以一個 graph database 原型作結，從公開登記資料整理公司股權關係。",
      },
      "ubc-ta": {
        title: "CPSC 213 助教",
        period: "2023年1月 – 4月",
        description:
          "Introduction to Computer Systems：由高階程式碼一路講到 assembly、記憶體佈局、I/O 裝置、virtual processor 與並行處理。支援三個講課組別約 470 名學生 — 主持 lab、開放辦公時間、回覆課程論壇、批改及監考。",
      },
      "pspc-coop": {
        title: "Web Application Developer（Co-op）",
        period: "2021年9月 – 2022年4月",
        description:
          "為區域政府客戶開發內部網頁應用，前後端兼顧。審核同事的 pull request、直接處理客戶需求，並交付一項全端功能，涵蓋 jQuery 表單與一次 code-first migration，把外鍵由一個表移到另一個表。",
      },
    },
  },

  curiosity: {
    heading: "好奇心",
    intro:
      "與工作無關。我喜歡弄清楚一個地方為何變成今日的模樣，而且用與這裡其他內容相同的標準：按次序講因果、標明年份，並清楚分開已經查證與尚未查證的部分。",
    items: {
      "first-freeway": {
        title: "美國第一條高速公路，至今仍是 1940 年的規格",
        body: "Arroyo Seco Parkway 於 1940 年 12 月 30 日通車，連接洛杉磯市中心與帕薩迪納。它被列為國家歷史地標，因此從未現代化 — 匝道口仍設停車標誌，也沒有加速車道。我在 2026 年 1 月花了一天在洛杉磯開車，幾乎肯定沒有經過它。",
      },
      "cars-first": {
        title: "為何洛杉磯攤開，而紐約疊高",
        body: "紐約的城市形態在十九世紀、汽車出現之前已經定型，島上無處可去，只能向上發展，於是有了密度與鐵路。洛杉磯的人口爆發正好碰上汽車普及，而且身處毫無限制的開闊盆地，於是修的是高速公路。紐約是先有密度，汽車遷就它；洛杉磯是先有汽車，城市遷就它。",
      },
      "waystation": {
        title: "聖地牙哥本來只是一個中途站",
        body: "西班牙在 1769 年設立它，並非看中港口，而是出於恐懼 — 俄國與英國正沿太平洋岸南下。Portolá 遠征隊由下加利福尼亞北上插旗，真正目標是蒙特雷。聖地牙哥之所以成為第一個永久聚落，主要是因為蒙特雷不易找到。今日沿 I-5 一字排開的傳教站城鎮，仍然循著那條路線。",
      },
      "alaska": {
        title: "把阿拉斯加隔開的，正是它被賣掉的原因",
        body: "俄國在 1867 年以 720 萬美元賣掉阿拉斯加，一部分為了償還克里米亞戰爭的債務，一部分是不想它落入英國手中。當時英國控制的，正是今日的卑詩省 — 而那片土地，至今仍把阿拉斯加與美國本土分開。",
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
    "quirky":
      "集合瀏覽器小遊戲與工具的 hub — 十一款每日謎題，另有測驗與計算機。無 build step、無後端、無需帳戶、無需下載：打開即玩。",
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
