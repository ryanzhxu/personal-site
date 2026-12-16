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

  nav: { work: "作品", experience: "工作經驗", beyond: "履歷以外", resume: "履歷", contact: "聯絡", lab: "rxlab" },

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
    intro: (count) =>
      `${count} 個項目。已上線的會在新分頁開啟；其餘只提供預覽，視乎各自涉及甚麼。`,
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
      "與工作無關。我喜歡弄清楚一個地方為何變成今日的模樣，而且用與這裡其他內容相同的標準：按次序講因果、標明年份，並清楚分開已經查證與尚未查證的部分。都在美國，因為那是我一直在走的地方。屬於我的城市在下面。",
    items: {
      "first-freeway": {
        title: "美國第一條高速公路，至今仍是 1940 年的規格",
        body: "Arroyo Seco Parkway 於 1940 年 12 月 30 日通車，連接洛杉磯市中心與帕薩迪納。它被列為國家歷史地標，因此從未現代化 — 匝道口仍設停車標誌，也沒有加速車道。我在 2026 年 1 月花了一天在洛杉磯開車，幾乎肯定沒有經過它。",
      },
      "cars-first": {
        title: "為何洛杉磯攤開，而紐約疊高",
        body: "紐約的城市形態在十九世紀、汽車出現之前已經定型，島上無處可去，只能向上發展，於是有了密度與鐵路。洛杉磯的人口爆發正好碰上汽車普及，而且身處毫無限制的開闊盆地，於是修的是高速公路。紐約是先有密度，汽車遷就它；洛杉磯是先有汽車，城市遷就它。",
      },
      "alaska": {
        title: "把阿拉斯加隔開的，正是它被賣掉的原因",
        body: "俄國在 1867 年以 720 萬美元賣掉阿拉斯加，一部分為了償還克里米亞戰爭的債務，一部分是不想它落入英國手中。當時英國控制的，正是今日的卑詩省 — 而那片土地，至今仍把阿拉斯加與美國本土分開。",
      },
    },
  },

  colophon: {
    heading: "製作說明",
    intro:
      "這個網站是怎樣建成的，以及代價是甚麼。下面的數字是量出來的，不是講出來的 — 字型體積在每次生成頁面時直接讀取實際檔案，所以不會過期。",
    measuredLabel: "實測",
    link: "製作說明",
    footnote:
      "這裡的一切都是靜態檔案。沒有伺服器、沒有資料庫、沒有帳戶系統，因為個人網站根本不需要，而每一項都是額外要維護的東西。",
    entries: {
      stack: {
        title: "刻意做成靜態",
        body: "Next.js 匯出成純檔案，由 Cloudflare 邊緣節點供應。你打開這一頁時，沒有任何伺服器在執行我的程式 — HTML 在 build 時已經寫好，直接交給你。這是最便宜的託管方式，也是最少東西會壞的做法。",
      },
      fonts: {
        title: "把中文字型裁到剛好",
        body: "供應中文即是供應數以千計的字。上游字型家族約 125MB。一個 build script 會讀出本站實際用到的每一個中文字，把字型裁到只剩這些；另有檢查程式，一旦新文案出現子集未涵蓋的字就令 build 失敗。它已經攔截過四次。",
      },
      prefetch: {
        title: "我不小心送出去的一 MB",
        body: "語言切換器位於置頂列，所以永遠在畫面上。Next 預設會 prefetch 連結，於是每一位英文訪客都默默下載了兩個中文版本及其字型 — 一個沒有中文的頁面，卻收了一 MB 的字。看原始碼永遠找不到：那些請求只在真實瀏覽器 hydration 之後才出現。最後一個屬性就修好了。",
      },
      languages: {
        title: "三種語言，刻意不一致",
        body: "香港版與內地版並非同一段文字換字體。香港的寫法本身夾雜英文 — 當地招聘廣告就是寫「前端（Frontend）」— 所以繁體版保留英文技術詞。內地技術寫作會翻譯，所以簡體版寫「后端」「微前端」「事件驱动」。兩邊用同一套措辭，其中一邊必然讀起來像外人寫的。",
      },
      privacy: {
        title: "這一頁對你知道甚麼",
        body: "沒有 cookie、沒有指紋追蹤、沒有第三方嵌入，也沒有廣告或社交網站的 script。一條嚴格的 content-security policy 列明所有獲准執行的來源，而清單很短：本站，加上 Cloudflare 那個不收集個人資料的訪客統計。這條政策最初幾星期連統計本身都一併擋掉了，而且是靜靜地擋，直到被量出來為止。",
      },
      motion: {
        title: "動效可以關掉",
        body: "游標、點陣、雷達掃描與區塊淡入，全部會檢查你的系統是否要求減少動態效果，若是則以靜態呈現。這不是藏在選單裡的開關 — 它跟隨你作業系統本來就有的設定。",
      },
    },
  },

  cities: {
    heading: "四座城市",
    intro:
      "四個我一再回去的地方。每一個都有它變成今日模樣的原因，也有它屬於我的原因 — 而這兩個原因並不相同。",
    items: {
      toronto: {
        name: "多倫多",
        fact: "Spadina Expressway 由 1940 年代開始規劃，1971 年 6 月 3 日被取消，當時北段已經建成。多倫多面對過與溫哥華同樣的爭論，結果卻不同：它攔下了一條高速公路，但 Gardiner 與 Don Valley Parkway 早已存在，於是這座城市只實現了一半的決定。Allen Road 至今仍然止於當年爭論結束的地方。",
        mine: "我在這裡出生，不夠一個月便離開。此後二十五年沒有再回去，但它依然像我來自的地方。",
      },
      guangzhou: {
        name: "廣州",
        fact: "由 1757 至 1842 年，清廷下令這裡是西方人唯一可以合法通商的口岸。外商只能留在珠江邊的十三行，不得進入國內其他地方。早在深圳出現之前的幾百年，它已經是世界性的港口。",
        mine: "我童年的十年在這裡 — 幼稚園和小學的一部分。離開之後八年才再回去，而我第一樣認得出來的，是食物。",
      },
      vancouver: {
        name: "溫哥華",
        fact: "北美唯一市中心沒有高速公路的大城市。1967 年，市議會通過在 Carrall Street 興建一條架空八線公路，方案會拆掉 Strathcona 約 600 間房屋，並在唐人街架起十米高的天橋。居民組織起來反對，規劃委員會主席辭職抗議，1968 年方案被否決。",
        mine: "由小學、中學到大學，還有我所有的朋友。我人生的大部分，以及當中大部分的決定，都在這裡。",
      },
      "hong-kong": {
        name: "香港",
        fact: "全境約四分之三是山地或受保護的郊野公園 — 其中約四成是自 1970 年代起受法例保護的郊野公園 — 而只有大約百分之七的土地劃作住宅用途。那些高樓並非人多的結果，而是一座城市決定保留大部分土地、把其餘的往上疊起來的結果。",
        mine: "它是隔著邊界從廣州傳到我這裡的：新聞、劇集、電影。在我真正踏足之前，我對廣府文化的認識大多來自它。",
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
    "maplebenefits":
      "免費且保護私隱的工具，助你發掘可能錯過的加拿大政府福利。只需填一次簡短問卷，即可看到你可能符合資格的所有聯邦及省級福利 — 按估算金額排序，每項附有淺白的符合理由及申請方法。提供英文、繁體中文及簡體中文，無需註冊、不作追蹤：答案只留在瀏覽器。",
    "finance-monorepo":
      "市場分析主控台：analyst 及 screener 服務建於 Cloudflare Worker API 之上，配合已部署的 React 前端，用於研究與服務健康監察。",
    "courtly":
      "免費的球拍運動輪換排程工具 — 羽毛球、匹克球、網球、板式網球、乒乓球。貼上球員名單即可生成公平的每一輪：人人有得打、拍檔每輪更換，而不想撞在一起的組合也不會撞在一起。每位球員用自己的手機開同一條連結看賽程，不必再圍著搞手那部電話。它最初是為我自己的球隊而做的。",
    "vancouver-bus-map":
      "大溫哥華地區每一輛巴士的實時地圖，整個架構由一個限制決定：TransLink 的 API 每個 key 每日只准 1,000 次請求。瀏覽器從不直接呼叫 TransLink——所有請求由一個 Durable Object 統一發出，測試會在任何改動超出上限時令 build 失敗。兩次輪詢之間，每輛巴士按自己實測的速度沿真實路線向前推算；標記會隨推算變舊而淡出，所以地圖不會把推測當成事實。",
    "quirky":
      "集合瀏覽器小遊戲與工具的 hub — 十一款每日謎題，另有測驗與計算機。無 build step、無後端、無需帳戶、無需下載：打開即玩。",
    "neon-keep":
      "霓虹主題的瀏覽器 arcade，內含兩款小遊戲。一款是刁鑽石像鬼把守金庫的猜謎遊戲——只可以問拐彎抹角的是非題，不可以直接問密碼。另一款是得一條命的生存遊戲，要按攻擊預示的方向閃避或格擋，判定窗口隨波數遞減。無 build step、無後端、無需帳戶。",
    "personality":
      "一個四字母性格測試，會告訴你這次結果裏還藏著哪一個類型。三十六條題目，七檔量表，答題期間不會顯示任何即時統計。無需註冊，不會保存任何資料，亦不會傳送到任何地方。",
    "farewatch":
      "監察機票價格，當航線價格跌穿上限便會寄 email 通知你。監察項目經密碼保護嘅管理頁面建立同管理，亦設有公開嘅訂閱表單俾人申請新監察——申請需經審批先會生效。每日查詢額度會分配俾所有已啟用嘅監察項目，避免單一航線耗盡額度。",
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
    "robofolio":
      "兩個互相隔離、無人值守的自動交易策略，透過 IBKR API 落盤——一個是系統化策略，另一個根據 finance-monorepo 的訊號反應——各自分配固定起始資金，並設有自動回撤 kill switch，與任何真實投資組合完全隔離。",
  },

  switcher: { label: "語言" },
  themeToggle: "切換淺色／深色",
};
