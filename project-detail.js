const projects = {
  topfo: {
    number: '01', title: 'TopFO', visual: 'visual-topfo',
    category: { zh: '升学规划平台', en: 'Admissions planning platform' },
    coverLabel: { zh: '升学数据平台', en: 'EDUCATION DATA PLATFORM' }, coverTitle: 'TopFO',
    coverCaption: { zh: '加拿大大学录取规划', en: 'CANADIAN UNIVERSITY ADMISSIONS' },
    coverFooter: { zh: 'QS · THE · US News　×　GPA + IELTS', en: 'QS · THE · US NEWS　×　GPA + IELTS' },
    summary: { zh: '把加拿大大学录取要求、专业方向、排名与成绩匹配信息整合到一个升学规划平台中。', en: 'An admissions-planning platform that brings Canadian university requirements, fields of study, rankings, and grade matching together.' },
    problem: {
      zh: '申请加拿大大学时，院校官网、专业页面与排名榜单分散在不同入口；GPA、雅思、学费、Co-op 和申请日期也难以横向比较。TopFO 将这些选校要素放进同一套数据与规划流程，帮助学生先建立候选名单，再逐项核对申请准备。',
      en: 'Planning an application to a Canadian university means moving among institution sites, program pages, and ranking tables. GPA, IELTS, tuition, co-op options, and deadlines are difficult to compare side by side. TopFO brings these decision factors into one planning flow so students can build a shortlist and then review application preparation.'
    },
    audience: {
      zh: '计划申请加拿大高校、正在比较院校或专业的高中生、国际课程学生及其家庭。平台中的成绩匹配可作为初筛线索；具体要求仍需以目标院校当年的官方说明为准。',
      en: 'High-school and international-curriculum students, and families comparing Canadian universities or programs. The grade match is a screening aid; current requirements should still be checked with each institution.'
    },
    workflow: [
      { zh: { title: '浏览院校与专业', body: '从加拿大大学和专业方向目录进入，查看各项目目前整理的入学要求与关键条件。资料范围包括 26 所大学、9 个专业方向。' }, en: { title: 'Browse institutions and programs', body: 'Start with the Canadian university and field directory, then review the requirements and decision factors collected for each program. The repository describes coverage of 26 universities and 9 fields.' } },
      { zh: { title: '比较不同选项', body: '把 QS、THE、US News 排名与 GPA、雅思、学费、申请日期及 Co-op 信息放在选校判断中，不必只凭单一榜单决定。' }, en: { title: 'Compare options', body: 'Consider QS, THE, and US News rankings alongside GPA, IELTS, tuition, deadlines, and co-op information instead of relying on one ranking alone.' } },
      { zh: { title: '输入成绩做初步匹配', body: '提供 GPA 和雅思等成绩，查看规则计算的院校分层与 AI 辅助分析。系统分数用于帮助排序和筛选，不代表真实录取概率。' }, en: { title: 'Run an initial grade match', body: 'Enter GPA and IELTS information to see rule-based school tiers and AI-assisted analysis. The score helps organize a shortlist; it is not an admission probability.' } },
      { zh: { title: '继续整理申请进度', body: 'README 还列出申请跟踪、提醒通知、讨论交流与 AI 对话等配套功能；移动端仓库包含 Kotlin + Jetpack Compose Android App。' }, en: { title: 'Continue planning the application', body: 'The README also lists application tracking, reminders, discussions, and AI chat. A separate mobile project in the repository is an Android app using Kotlin and Jetpack Compose.' } }
    ],
    features: [
      { zh: { title: '录取要求目录', body: '按大学和专业整理 GPA、雅思等门槛，以及学费、申请日期、Co-op 等选校信息；README 所列范围为 26 所加拿大大学与 9 个方向。' }, en: { title: 'Admissions reference', body: 'Requirements are organized by university and program, with GPA, IELTS, tuition, application dates, and co-op details. The README lists 26 Canadian universities and 9 fields.' } },
      { zh: { title: '多来源排名比较', body: '将 QS、THE、US News 排名与具体专业和录取条件并列查看，减少只用综合排名判断匹配度的情况。' }, en: { title: 'Ranking comparison', body: 'QS, THE, and US News rankings sit alongside program and admissions information, helping prevent a ranking-only view of fit.' } },
      { zh: { title: '规则匹配与 AI 辅助', body: '规则逻辑根据输入成绩计算匹配分层；AI 分析提供补充解释。匹配结果不是招生委员会评估，也不是录取保证。' }, en: { title: 'Rules plus AI assistance', body: 'Programmatic rules calculate match tiers from entered grades; AI analysis adds context. Neither is an admissions decision or guarantee.' } },
      { zh: { title: '申请配套工具', body: '仓库 README 还列有申请进度跟踪、通知提醒、讨论交流与 AI 聊天。个人化推荐会用到学生提交的成绩信息；README 未记载完整的数据留存政策。' }, en: { title: 'Application tools', body: 'The README also lists application tracking, reminders, discussions, and AI chat. Personalized recommendations use submitted grade data; the README does not specify a complete data-retention policy.' } }
    ],
    architecture: [
      { zh: { title: 'Web 前端', body: '静态 HTML、CSS 与原生 JavaScript 页面通过 Cloudflare Pages 提供；Cloudflare Pages Functions 承载 API 路由。' }, en: { title: 'Web frontend', body: 'Static HTML, CSS, and vanilla JavaScript are served through Cloudflare Pages, with API routes implemented as Pages Functions.' } },
      { zh: { title: '数据与 AI 服务', body: 'D1 保存平台数据，仓库包含数据库迁移文件；Workers AI 支持推荐与对话相关接口。不同功能的数据路径以对应 API 实现为准。' }, en: { title: 'Data and AI services', body: 'D1 stores platform data and the repository includes schema migrations. Workers AI supports recommendation and chat endpoints; follow each API implementation for its data path.' } },
      { zh: { title: 'Android 客户端', body: 'Android 子项目使用 Kotlin 与 Jetpack Compose；README 还列出 Room、Retrofit 等移动端组件，以应用形式接入服务。' }, en: { title: 'Android client', body: 'The Android subproject uses Kotlin and Jetpack Compose. The README also lists client components such as Room and Retrofit.' } }
    ],
    operations: [
      { zh: { title: '本地预览', body: '在 Web 子项目中安装依赖并按仓库配置启动 Wrangler Pages 开发预览；本地开发需要同时使用匹配的 Cloudflare 配置。' }, en: { title: 'Local preview', body: 'Install dependencies in the Web project and start a Wrangler Pages development preview using the repository configuration. Local development also needs the matching Cloudflare settings.' } },
      { zh: { title: '数据库与部署', body: '首次运行需按仓库迁移文件初始化 D1；部署 Pages Functions 或 Android 客户端时，分别配置相应 Cloudflare 环境与服务地址。' }, en: { title: 'Database and deployment', body: 'Initialize D1 from the repository migrations. Configure the relevant Cloudflare environment and service URL for Pages Functions or the Android client.' } }
    ],
    boundaries: {
      zh: ['学校的招生规则和名额会随年份变化；提交申请前请回到学校官网核验。', '匹配分层是依据已录入条件的规则结果，不等同于 AI 录取预测或招生承诺。', 'README 与实现中关于 CORS 等说明存在差异，且仓库没有完整的数据留存政策；不应将未经说明的隐私承诺写成保证。'],
      en: ['Admissions rules and capacity change by year; verify requirements on university websites before applying.', 'Match tiers are rule-based results from available inputs, not an AI admission prediction or a promise.', 'Repository documentation and implementation differ on points such as CORS, and a complete retention policy is not documented; do not infer privacy guarantees that are not stated.']
    },
    tags: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Pages', 'D1', 'Workers AI', 'Kotlin · Compose'],
    updated: '2026-11-06', stars: '2', repo: 'https://github.com/ody-cai/topfo', demo: 'https://topfo.pages.dev'
  },
  'university-match-miniprogram': {
    number: '02', title: 'University Match', visual: 'visual-match',
    category: { zh: '微信升学规划小程序', en: 'University planning mini program' },
    coverLabel: { zh: '微信小程序', en: 'WECHAT MINI PROGRAM' }, coverTitle: 'University\nMatch',
    coverCaption: { zh: 'AP · A-Level · IB 选校', en: 'AP · A-LEVEL · IB' },
    coverFooter: { zh: '成绩　→　匹配　→　收藏', en: 'SCORE　→　MATCH　→　SAVE' },
    summary: { zh: '帮助 AP、A-Level 与 IB 国际课程学生依据已收录的成绩要求初筛院校、查看详情并收藏选择。', en: 'Helps AP, A-Level, and IB students screen universities against collected requirements, review school details, and save choices.' },
    problem: {
      zh: '国际课程学生需要把不同课程体系的成绩要求和各国院校信息放在一起比较；信息不完整时，也很难判断哪些结果可靠。University Match 将成绩录入、规则匹配、院校详情和收藏串成小程序流程，并明确把缺失要求留作缺失数据，而不是当作已知条件。',
      en: 'Students following international curricula need to compare different grading systems with university requirements across countries—and tell missing data from known criteria. University Match connects grade entry, rule-based matching, school details, and saved choices in a mini-program flow, while leaving uncollected requirements marked as missing.'
    },
    audience: { zh: '正在考虑美国、加拿大、澳大利亚或英国院校的 AP、A-Level、IB 学生。项目适合早期选校研究和建立候选清单，不取代院校招生办公室的正式审核。', en: 'AP, A-Level, and IB students exploring universities in the US, Canada, Australia, or the UK. It supports early research and shortlist building, not formal admissions review.' },
    workflow: [
      { zh: { title: '打开院校目录', body: '小程序随包提供院校基础数据，可先按国家/地区、排名或搜索条件浏览，不登录也能使用核心选校页面。' }, en: { title: 'Open the university catalogue', body: 'Core school data ships with the mini program. Browse by country or region, ranking, or search without signing in.' } },
      { zh: { title: '录入课程与成绩', body: '填写高中平均分、雅思成绩，并按 AP、A-Level 或 IB 课程添加相关成绩；不是每所院校都有完整录取数据。' }, en: { title: 'Enter curriculum and grades', body: 'Add a high-school average, IELTS score, and relevant AP, A-Level, or IB results. Requirements are not complete for every institution.' } },
      { zh: { title: '运行规则匹配', body: '客户端按已知要求计算得分与匹配层级，并展示可用条件或数据缺口；分数来自确定性规则，不是 AI 模型。' }, en: { title: 'Run the rules-based match', body: 'The client calculates a score and tier from known requirements, showing available criteria and data gaps. It is a deterministic rules engine, not an AI model.' } },
      { zh: { title: '查看、筛选并收藏', body: '从结果进入学校详情，按地区或其他筛选条件继续比较；收藏和个人成绩保存在本地，登录后可启用云端同步。' }, en: { title: 'Review, filter, and save', body: 'Open school details from results and continue comparing with filters. Grades and favorites are stored locally; cloud sync can be enabled after login.' } }
    ],
    features: [
      { zh: { title: '四个国家/地区的院校库', body: '仓库记录收录 99 所美国、加拿大、澳大利亚和英国院校，并包含 QS 2027 排名字段。' }, en: { title: 'Four-region school catalogue', body: 'The repository lists 99 institutions across the US, Canada, Australia, and the UK, with QS 2027 ranking fields.' } },
      { zh: { title: '明确标注数据覆盖', body: '核查时，99 所中有 89 所收录录取要求、77 所收录雅思字段。其余缺项不应被理解成“无需要求”或符合条件。' }, en: { title: 'Visible data coverage', body: 'At review, 89 of 99 schools had admission requirements and 77 had IELTS fields. Missing fields do not mean there is no requirement or that a student qualifies.' } },
      { zh: { title: '本地匹配与院校筛选', body: '成绩判断在小程序端基于已收录条件运行；搭配地区、排名筛选、学校详情和收藏形成日常选校流程。' }, en: { title: 'Local matching and filters', body: 'Grade checks run on the mini-program client against collected criteria, alongside region and ranking filters, school details, and saved favorites.' } },
      { zh: { title: '本地优先与可选同步', body: '无需登录即可浏览和做核心匹配，个人资料与收藏默认存于本地；登录后才使用账号与云端同步路径。' }, en: { title: 'Local-first with optional sync', body: 'Browse and run core matches without login. Personal data and favorites are local by default; account and cloud-sync paths require sign-in.' } }
    ],
    architecture: [
      { zh: { title: '微信原生小程序', body: '使用 JavaScript、WXML、WXSS 组织页面，适配微信开发者工具与小程序运行环境。' }, en: { title: 'Native WeChat mini program', body: 'Pages use JavaScript, WXML, and WXSS, targeting WeChat Developer Tools and the mini-program runtime.' } },
      { zh: { title: '客户端规则引擎与数据包', body: '匹配逻辑在本地执行，院校数据编译为随包加载的 JavaScript 数据模块，减少核心目录对在线 API 的依赖。' }, en: { title: 'Client rules and bundled data', body: 'Matching runs locally and university data is compiled into a JavaScript bundle, reducing reliance on a live API for the core catalogue.' } },
      { zh: { title: 'API 适配与云同步', body: 'API 适配层连接账号、反馈、内容更新等服务；仓库也记录微信云开发函数部署路径和同步实现。' }, en: { title: 'API adapter and cloud sync', body: 'An API adapter connects account, feedback, and content-update services. The repository also documents WeChat Cloud Development functions and sync.' } }
    ],
    operations: [
      { zh: { title: '本地开发', body: '在微信开发者工具中导入小程序目录，可先体验依赖随包数据的浏览与匹配流程。' }, en: { title: 'Local development', body: 'Import the mini-program directory into WeChat Developer Tools to work with the bundled browsing and matching flow.' } },
      { zh: { title: '启用云端能力', body: '账号同步、反馈或云函数接口需要配置微信云开发环境、对应函数和合法域名；README 记载的历史部署记录不保证线上服务目前可用。' }, en: { title: 'Enable cloud services', body: 'Account sync, feedback, or cloud functions require a configured WeChat Cloud environment, functions, and allowed domains. A historical deployment note in the README does not guarantee current service availability.' } }
    ],
    boundaries: {
      zh: ['匹配分数由规则计算，不是录取概率、AI 评估或录取保证；招生要求应以大学官网最新信息为准。', '院校要求与雅思字段覆盖并非 100%，空缺字段表示资料未完整收录。', '专业探索、申请时间轴和文书等入口在 README 中标为开发中；不要把所有界面入口等同于已交付服务。'],
      en: ['Scores come from rules; they are not admission odds, an AI evaluation, or a guarantee. Use current university requirements as the authority.', 'Coverage of school requirements and IELTS fields is incomplete; blank fields mean the data is not fully collected.', 'Program exploration, an application timeline, and essay tools are marked in development in the README; a visible entry point is not proof of a completed service.']
    },
    tags: ['JavaScript', 'WXML', 'WXSS', 'WeChat Mini Program', 'wx.cloud'],
    updated: '2026-10-13', stars: '3', status: true, repo: 'https://github.com/ody-cai/university-match-miniprogram'
  },
  'OctoSense-Calendar-OMA': {
    number: '03', title: 'OctoSense Calendar', visual: 'visual-octo',
    category: { zh: '离线日历 / ICS 冲突消解', en: 'Offline calendar / ICS conflict resolution' },
    coverLabel: { zh: 'OctoSense · 本地优先', en: 'OCTOSENSE · LOCAL FIRST' }, coverTitle: 'Calendar\nConflict Lab',
    coverCaption: { zh: 'ICS 导入 · 冲突处理', en: 'ICS IMPORT · CONFLICT RESOLUTION' },
    coverFooter: { zh: '无需账户　·　无云同步　·　本机存储', en: 'NO ACCOUNT　·　NO CLOUD SYNC　·　LOCAL STORAGE' },
    summary: { zh: '面向本机日程管理与 ICS 用户的 Splash 卡片应用：手动安排日程，识别重叠事件，并审阅冲突调整方案。', en: 'A Splash card app for local scheduling and ICS users: create events, detect overlaps, and review conflict-resolution proposals.' },
    origin: { zh: '上游原仓库：mark-liuzh/OctoSense-Calendar-OMA · 本页按上游资料整理，仓库按钮打开 ody-cai 个人 fork', en: 'Upstream: mark-liuzh/OctoSense-Calendar-OMA · this page follows upstream docs; the repository button opens ody-cai’s personal fork' },
    upstream: 'https://github.com/mark-liuzh/OctoSense-Calendar-OMA',
    developers: ['ody-cai'],
    problem: {
      zh: '日程冲突常被埋在外部日历和重复事件里；简单移动事件又可能破坏原有 ICS 时间、时区或标识信息。OctoSense Calendar 将本地日程、ICS 文本导入、重叠识别、调整审阅和导出放在同一个隔离宿主应用中，重点是让用户看清变更并决定是否接受。',
      en: 'Conflicts can be buried in external calendars and recurring events, while a quick reschedule can damage original ICS times, time zones, or identifiers. OctoSense Calendar brings local events, ICS text import, overlap detection, reviewable changes, and export into one isolated-host app—keeping the user in control of whether to apply a proposal.'
    },
    audience: { zh: '需要本机日历、从 ICS 导入行程并希望先审阅冲突再修改的人。它也适合关注无账户、无云同步的本地优先工作方式的使用者。', en: 'People who manage a local calendar, import schedules as ICS, and want to review conflicts before making changes—especially those who prefer a local-first tool without accounts or cloud sync.' },
    workflow: [
      { zh: { title: '安排本地日程', body: '在日、周、月视图中添加事件，设置简单重复规则，也可用待办、心情和目标模块记录日常安排。' }, en: { title: 'Create local events', body: 'Add events in day, week, or month views, set simple recurrence, and use the to-do, mood, and goal tools to organize daily plans.' } },
      { zh: { title: '粘贴并预览 ICS', body: '把 ICS 文本粘贴到导入流程；应用先解析并展示待处理事件，而不是在确认之前直接覆盖现有日程。' }, en: { title: 'Paste and preview ICS', body: 'Paste ICS text into the import flow. The app parses and previews events before applying changes to the existing calendar.' } },
      { zh: { title: '合并并检查冲突', body: '导入合并使用 UID 和 SEQUENCE 辅助判定更新；检测时间重叠后显示冲突持续时间与候选调整时段。' }, en: { title: 'Merge and inspect conflicts', body: 'Import merging uses UID and SEQUENCE to help identify updates. Overlaps are surfaced with their duration and candidate time slots.' } },
      { zh: { title: '审阅、提交或回滚', body: '可选模型建议用于辅助思考；用户检查方案后再接受，应用重新校验日程并保存变更记录，必要时可回滚。' }, en: { title: 'Review, apply, or roll back', body: 'An optional model can suggest alternatives. The user reviews and accepts a proposal; the app revalidates changes, records them, and supports rollback.' } },
      { zh: { title: '导出日历', body: '导出 ICS 时尽量保留 TZID、日期字段与未识别属性，便于把结果带回其他日历工具。' }, en: { title: 'Export the calendar', body: 'ICS export aims to preserve TZID, date fields, and unknown properties so schedules can return to other calendar tools.' } }
    ],
    features: [
      { zh: { title: '日历与轻量重复', body: '支持手动日程、日/周/月视图以及简单的重复安排；与完整 iCalendar recurrence 引擎并不相同。' }, en: { title: 'Calendar and simple recurrence', body: 'Supports manual events, day/week/month views, and simple recurrence—not a full iCalendar recurrence engine.' } },
      { zh: { title: 'ICS 导入 / 导出', body: '导入采用粘贴文本、预览和 UID + SEQUENCE 合并；导出尽量保存时区标识与未识别字段。' }, en: { title: 'ICS import and export', body: 'Import uses pasted text, preview, and UID + SEQUENCE merging. Export preserves time-zone identifiers and unknown fields where possible.' } },
      { zh: { title: '冲突工作台', body: '标出事件重叠和持续时间，生成候选空档；调整需经用户确认，支持校验、保存记录与回滚。' }, en: { title: 'Conflict workbench', body: 'Shows overlaps and their duration, suggests available slots, and requires user review before validation and saving; changes can be rolled back.' } },
      { zh: { title: '本地生活记录与可选服务', body: '待办、心情、目标、时间胶囊等存于本机；天气/地点查询、模型建议和邮件预览属于可选能力。' }, en: { title: 'Local journaling and optional services', body: 'To-dos, mood, goals, and capsules are local. Weather/location lookup, model suggestions, and mail preview are optional capabilities.' } }
    ],
    architecture: [
      { zh: { title: 'Splash 卡片应用', body: '应用以 Splash 运行包与清单定义，通过 OctoSense 隔离宿主提供的存储、网络及可选模型/邮件能力接入运行环境。' }, en: { title: 'Splash card app', body: 'A Splash bundle and manifest connect the app to its isolated OctoSense host, which provides storage, network, and optional model/mail capabilities.' } },
      { zh: { title: '本地优先数据路径', body: '日程核心数据保存在设备本地，不需要账户或云同步。允许的联网服务用于天气与地理编码；这不等于日历同步。' }, en: { title: 'Local-first data path', body: 'Core event data stays on-device, with no account or cloud sync. Allowed network services support weather and geocoding; they are not calendar sync.' } },
      { zh: { title: '可选模型协助', body: '模型不是自动改动日程的后台决策者：冲突标题与时长可能随用户请求提交给所选模型，建议需经人工确认。' }, en: { title: 'Optional model assistance', body: 'The model does not silently change events. Conflict titles and durations may be sent to the selected model on request, and suggestions require user approval.' } }
    ],
    operations: [
      { zh: { title: '运行方式', body: '在 OctoSense / Splash 兼容的隔离卡片宿主中加载应用包；日程功能在本地工作。天气、地理编码或模型等选项依赖宿主授权与相应服务。' }, en: { title: 'Run the app', body: 'Load the bundle in an OctoSense/Splash-compatible isolated card host. Calendar functions work locally; weather, geocoding, or model options depend on host permissions and their services.' } },
      { zh: { title: '资料版本', body: '上游原仓库的发布说明记录 v0.5.21（2026-10-22）。这是版本资料，不代表持续维护或后续版本承诺。' }, en: { title: 'Documented release', body: 'Upstream release notes record v0.5.21 (2026-10-22). This is version history, not a promise of ongoing maintenance or future releases.' } }
    ],
    boundaries: {
      zh: ['ICS 通过粘贴文本导入，文件大小上限 256 KB、事件数上限 2,000；导入的 RRULE 不会展开，不能把“保留规则”理解为完整重复实例生成。', 'TZID 会保留，但不会自动换算到其他时区；手动创建的简单重复与导入 RRULE 的处理能力不同。', '时间胶囊 JSON 不加密。天气查询会发送所选地点，模型建议会发送冲突事件标题和时长；请按需开启可选服务。'],
      en: ['ICS is imported by pasting text, with a 256 KB and 2,000-event limit. Imported RRULEs are not expanded into recurring instances.', 'TZID is preserved but not converted to another time zone. Simple manually created recurrence differs from imported RRULE handling.', 'Capsule JSON is not encrypted. Weather lookup sends the selected location, and model suggestions send conflicting event titles and durations; enable optional services deliberately.']
    },
    tags: ['Splash', 'JavaScript', 'ICS / iCalendar', 'Local-first', 'Offline-capable'],
    updated: '2026-10-04', originValue: true, repo: 'https://github.com/ody-cai/OctoSense-Calendar-OMA'
  },
  'code-archaeology': {
    number: '04', title: 'Code Archaeology', visual: 'visual-archaeology',
    category: { zh: '代码考古 / 黑客松项目', en: 'Code archaeology / hackathon project' },
    coverLabel: { zh: '代码考古', en: 'CODE ARCHAEOLOGY' }, coverTitle: 'Trace the\nmissing why.',
    coverCaption: { zh: 'GitHub 历史 · 基于证据', en: 'GITHUB HISTORY · EVIDENCE-BASED' },
    coverFooter: { zh: '提交 SHA　→　决策脉络', en: 'COMMIT SHA　→　DECISION TRACE' },
    summary: { zh: '从真实 GitHub 提交历史中追查代码信息流失，找回被放弃方案、反复回滚和关键决策背后的线索。', en: 'Traces lost engineering context in real GitHub history, surfacing abandoned approaches, repeated reversions, and clues behind key decisions.' },
    problem: {
      zh: '代码可以保留“改了什么”，却未必保留“为什么这么改”。随着人员和时间变化，已放弃的方案、反复重写、整仓回滚和代码所有权变化很容易失去上下文。Code Archaeology 将 GitHub 提交历史转成可追溯的客观指标，再把基于模型的解释作为可选假设，并要求引用具体提交证据。',
      en: 'Code can preserve what changed without preserving why. As people and time change, abandoned approaches, repeated rewrites, repository-wide reversions, and ownership shifts lose context. Code Archaeology turns GitHub history into traceable objective metrics, then treats model-generated explanations as optional hypotheses tied to specific commits.'
    },
    audience: { zh: '维护历史较长、正在交接或准备重构的开发团队与仓库维护者；也适合希望从 Git 历史理解系统演进和技术债的人。', en: 'Repository maintainers and development teams working through long-lived codebases, handoffs, or refactors—and anyone using Git history to understand system evolution and technical debt.' },
    workflow: [
      { zh: { title: '选择公开仓库', body: '提供 GitHub owner/repository，工具通过 GitHub REST API 读取提交与文件变更。README 记录一次分析的提交范围为最近 10–100 条。' }, en: { title: 'Choose a public repository', body: 'Provide a GitHub owner/repository and the tool reads commits and file changes through the REST API. The README describes an analysis window of 10–100 commits.' } },
      { zh: { title: '计算可核验指标', body: '挖掘代码 churn、热点文件、回滚、被放弃尝试、重复改动、贡献者所有权与提交节奏等历史特征。' }, en: { title: 'Compute inspectable metrics', body: 'Mine history for churn, hot files, reversions, abandoned attempts, repeated edits, contributor ownership, and activity rhythm.' } },
      { zh: { title: '选择是否加入模型分析', body: '不接模型也能得到客观报告；启用时由不同角色生成叙述与假设，再验证引用的 commit SHA 是否存在。' }, en: { title: 'Optionally add model analysis', body: 'The objective report works without an AI provider. When enabled, separate roles produce narratives and hypotheses, then check that cited commit SHAs exist.' } },
      { zh: { title: '审阅结论与可选修复', body: '先对照提交证据审阅推断。可选重构会产出范围受限的单文件补丁；只有用户明确确认后才创建 draft PR，不会自动合并。' }, en: { title: 'Review findings and optional fixes', body: 'Compare interpretations against commit evidence. An optional refactor creates a bounded single-file patch; a draft PR is created only after explicit user approval and is never auto-merged.' } }
    ],
    features: [
      { zh: { title: '提交历史挖掘', body: '按提交、文件与贡献者分析代码 churn、热点、回滚和重复修改，寻找需要进一步人工阅读的区域。' }, en: { title: 'Commit-history mining', body: 'Analyze churn, hot spots, reversions, and repeated edits by commit, file, and contributor to identify areas for further human review.' } },
      { zh: { title: '变化与所有权信号', body: '结合被放弃尝试、所有权分布、提交规范和活动节奏，呈现代码库演进及潜在维护风险的线索。' }, en: { title: 'Change and ownership signals', body: 'Abandoned attempts, ownership distribution, commit hygiene, and activity rhythm provide clues about repository evolution and possible maintenance risks.' } },
      { zh: { title: '三角色模型解释', body: '可选的 AI 叙述、假设与评估流程为客观指标补充阅读角度；结论应视为待验证解释，而非提交者真实意图。' }, en: { title: 'Three-role model analysis', body: 'Optional narration, hypotheses, and appraisal add interpretations to objective metrics; they are hypotheses, not proof of a contributor’s intent.' } },
      { zh: { title: '证据化修复草案', body: '可选重构限定为单文件补丁，并保留用户批准这一步；项目不会自行创建可直接合并的变更。' }, en: { title: 'Evidence-linked refactor draft', body: 'Optional refactors are limited to a single-file patch and keep an explicit approval step; the tool does not create an auto-merge change.' } }
    ],
    architecture: [
      { zh: { title: 'GitHub 数据采集', body: '核心逻辑通过 GitHub REST API 获取提交历史和差异，并对提交范围进行约束；无需模型即可形成客观结果。' }, en: { title: 'GitHub data mining', body: 'Core logic retrieves commit history and diffs through the GitHub REST API and bounds the requested window. Objective results do not require a model.' } },
      { zh: { title: '指标管线与验证', body: '矿工模块计算历史指标；可选 agent 编排器将多个角色的输出组合，并通过引用 SHA 检查连接回原始历史。' }, en: { title: 'Metric pipeline and checks', body: 'The miner computes history metrics. An optional agent orchestrator combines role outputs and links findings back to history with SHA checks.' } },
      { zh: { title: '多种运行入口', body: '仓库资料包含 Cloudflare Pages/Workers、命令行与 Electron 壳的运行路径；模型供应方可配置，密钥应留在服务端。' }, en: { title: 'Multiple runtime surfaces', body: 'Repository docs describe Cloudflare Pages/Workers, CLI, and an Electron shell. Model providers are configurable; credentials belong on the server.' } }
    ],
    operations: [
      { zh: { title: '快速分析', body: '按仓库 DEPLOY 文档启动 Web 或 CLI，提供公开仓库标识和 10–100 条提交范围；模型配置为可选项。' }, en: { title: 'Run an analysis', body: 'Start the Web app or CLI using the repository deployment guide, then supply a public repository and a 10–100 commit window. Model setup is optional.' } },
      { zh: { title: 'API 与结果复核', body: 'GitHub 未认证 REST API 通常受每小时 60 次请求限制；运行较大任务需遵循仓库中的授权配置方式。模型解释和 SHA 存在性检查都应回到原始差异复核。' }, en: { title: 'API limits and review', body: 'Unauthenticated GitHub REST API access is generally limited to 60 requests per hour; use the repository’s documented authorization setup for larger workloads. Review model interpretations and SHA checks against the original diffs.' } }
    ],
    boundaries: {
      zh: ['commit SHA 检查只能确认被引用的提交存在，不能证明模型对“为什么”的解释真实。', 'AI 叙述、推断和风险判断均需人工对照原始 diff；无模型时仍可使用客观指标。', '一次分析受提交范围 10–100 条限制；GitHub API 请求量也受认证状态和速率限制影响。'],
      en: ['A commit-SHA check confirms that a cited commit exists; it cannot prove the model’s explanation of why it happened.', 'AI narratives, inferences, and risk judgments need human review against the original diff. Objective metrics remain available without a model.', 'An analysis is limited to a 10–100 commit window and is also subject to GitHub API authentication and rate limits.']
    },
    tags: ['JavaScript', 'Node.js', 'Cloudflare Workers', 'GitHub REST API', 'LLM agents', 'CLI', 'Electron'],
    updated: '2026-09-20', stars: '0', status: true, repo: 'https://github.com/ody-cai/code-archaeology'
  },
  'oa-system': {
    number: '05', title: 'OA System', visual: 'visual-oa',
    category: { zh: '办公自动化系统', en: 'Office automation system' },
    coverLabel: { zh: '办公自动化', en: 'OFFICE AUTOMATION' }, coverTitle: 'OA\nSystem',
    coverCaption: { zh: '文件 · 公告 · 即时通讯', en: 'FILES · ANNOUNCEMENTS · MESSAGING' },
    coverFooter: { zh: 'Next.js 16　+　Supabase　+　对象存储', en: 'NEXT.JS 16　+　SUPABASE　+　OBJECT STORAGE' },
    summary: { zh: '一个面向组织日常协作的 OA 系统原型，将文件管理、公告、站内消息和管理员用户管理放在同一套界面中。', en: 'An office-system prototype bringing file management, announcements, internal messages, and administrator user management into one workspace.' },
    problem: {
      zh: '团队日常文件、通知和消息若分散在不同入口，容易增加查找和协同成本。OA System 尝试把常见的内部工作流程聚合为一个仪表盘和权限角色框架；从仓库页面可见，核心模块围绕文件、公告、站内消息和管理员用户管理组织。',
      en: 'When team files, notices, and messages are scattered across tools, routine coordination and retrieval become harder. OA System brings common internal workflows into a shared dashboard and role framework; the repository’s visible modules center on files, announcements, internal messages, and administrator-managed users.'
    },
    audience: { zh: '需要内部文件入口和公告/消息功能的小型组织或团队；当前更适合作为可继续开发的 OA 原型，而非未经验证即可投入生产的完整办公套件。', en: 'Small organizations or teams needing an internal file, announcement, and messaging workspace. The current code is better treated as an extensible OA prototype than an unverified production-ready suite.' },
    workflow: [
      { zh: { title: '登录入口与角色设计', body: '仓库包含登录界面、管理员与员工角色；但登录接口返回的 JWT 尚未由前端附加到受保护 API 请求，因此当前不能把登录后的完整工作台流程视为已打通。' }, en: { title: 'Sign-in and role design', body: 'The repository contains a login screen and administrator/employee roles, but the frontend does not attach the returned JWT to protected API requests, so the complete signed-in workflow is not yet connected.' } },
      { zh: { title: '文件与公告模块', body: '仓库中的文件页面提供查找、上传、预览、下载等界面，公告页展示通知与置顶内容；需要受保护 API 的实际操作可能受上述 JWT 衔接缺口影响。' }, en: { title: 'Files and announcements', body: 'The repository contains file-search, upload, preview, and download surfaces plus notices and pinned items; operations that call protected APIs may be affected by the JWT integration gap noted above.' } },
      { zh: { title: '进行站内沟通', body: '消息模块展示一对一对话、未读状态与已读状态，供成员在工作区内继续沟通。' }, en: { title: 'Message colleagues', body: 'The messaging module presents one-to-one conversations, unread state, and read state inside the workspace.' } },
      { zh: { title: '管理员维护账号', body: '管理员页面提供用户管理相关操作和存储配额管理入口；部分外围设置和账号恢复流程尚未完整实现。' }, en: { title: 'Admins manage accounts', body: 'The administrator area includes user-management actions and storage-quota controls. Some surrounding settings and account-recovery flows are not complete.' } }
    ],
    features: [
      { zh: { title: '文件中心', body: '仓库实现了文件浏览、搜索、上传、预览、下载和删除相关页面/API；元数据与文件内容使用不同存储层，但受保护操作的前端 JWT 衔接仍有缺口。' }, en: { title: 'File center', body: 'The repository implements file browsing, search, upload, preview, download, and deletion surfaces/APIs. Metadata and file contents use separate storage layers, but frontend JWT wiring for protected operations remains incomplete.' } },
      { zh: { title: '公告管理', body: '组织公告在独立页面展示，可查看已发布内容与置顶信息，作为内部通知入口。' }, en: { title: 'Announcements', body: 'A dedicated page presents organization notices, including published and pinned items.' } },
      { zh: { title: '站内消息', body: '消息页面以一对一会话组织内部沟通，并呈现未读和已读状态。' }, en: { title: 'Internal messaging', body: 'The messaging page organizes internal communication into one-to-one threads and shows unread/read state.' } },
      { zh: { title: '角色与管理', body: '用户管理页面针对管理员操作设计，仓库还包含存储配额与组织工作台概览。README 本身主要是项目模板说明，不能据此推定每项功能均端到端可用。' }, en: { title: 'Roles and administration', body: 'User-management pages are designed for administrators, with storage quotas and a workspace overview. The README is largely starter-template documentation, not proof that every feature works end to end.' } }
    ],
    architecture: [
      { zh: { title: '应用层', body: '使用 Next.js 16 App Router、React 19、TypeScript、Tailwind CSS 4，并以 shadcn/ui 与 Radix UI 组织交互组件。' }, en: { title: 'Application layer', body: 'Built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and shadcn/ui/Radix UI interaction components.' } },
      { zh: { title: '关系数据', body: 'Supabase PostgreSQL 保存用户、文件元数据、公告与消息记录；后端 API 使用服务端配置连接。' }, en: { title: 'Relational data', body: 'Supabase PostgreSQL stores user records, file metadata, announcements, and messages, accessed through server-side API configuration.' } },
      { zh: { title: '文件对象存储', body: '文件内容存入 S3 兼容的 Coze 对象存储，下载可通过限时签名 URL 提供；部署需要数据库、对象存储与 JWT 配置。' }, en: { title: 'Object storage', body: 'File contents use S3-compatible Coze object storage, with downloads available through time-limited signed URLs. Deployment requires database, object storage, and JWT configuration.' } }
    ],
    operations: [
      { zh: { title: '开发启动', body: '仓库使用 pnpm 管理依赖，可按项目配置安装并启动 Next.js 开发服务器；首次运行前需填入服务端环境变量。' }, en: { title: 'Start development', body: 'The repository uses pnpm. Install dependencies and start the Next.js dev server using the project scripts; configure server-side environment variables first.' } },
      { zh: { title: '部署依赖', body: '配置 Supabase PostgreSQL、S3 兼容文件存储、存储桶和 JWT_SECRET 后再启动应用；生产部署还需单独验证登录与受保护 API 的完整链路。' }, en: { title: 'Deployment dependencies', body: 'Configure Supabase PostgreSQL, S3-compatible storage, buckets, and JWT_SECRET before launching. Verify the complete sign-in and protected-API path separately before production deployment.' } }
    ],
    boundaries: {
      zh: ['源码检查发现登录接口返回 JWT，但前端登录流程未将 Bearer token 附加到受保护 API 请求；相关工作流可能需先修复认证衔接。', '设置页部分保存操作为模拟交互，忘记密码页面没有对应的后端重置流程。', 'README 以 starter 模板内容为主；隐私、数据保留和生产部署保证没有完整记载，不应把页面入口等同于已验证的成品功能。'],
      en: ['Code inspection found that login returns a JWT but the frontend does not attach a Bearer token to protected API requests; related workflows may need an authentication integration fix.', 'Some settings saves are simulated, and the forgotten-password page has no corresponding backend reset flow.', 'The README is primarily starter-template material. Privacy, retention, and production guarantees are not fully documented; a visible page is not proof of a verified feature.']
    },
    tags: ['TypeScript', 'Next.js 16', 'React 19', 'Supabase', 'PostgreSQL', 'S3-compatible storage', 'Tailwind CSS'],
    updated: '2026-09-16', stars: '1', status: true, repo: 'https://github.com/ody-cai/oa-system'
  },
  yilutongxing: {
    number: '06', title: '「驿」路同行', visual: 'visual-yilu',
    titleEn: 'Yilu Tongxing',
    category: { zh: '公益服务 / 河南郑州', en: 'Community service / Zhengzhou, China' },
    coverLabel: { zh: '公益服务 · 郑州', en: 'PUBLIC SERVICE · ZHENGZHOU' }, coverTitle: '「驿」路同行',
    coverTitleEn: 'Yilu Tongxing',
    coverCaption: { zh: '户外劳动者驿站地图', en: 'REST STATION MAP FOR OUTDOOR WORKERS' },
    coverFooter: { zh: 'Web　·　微信小程序　·　五星项目', en: 'WEB　·　WECHAT MINI PROGRAM　·　FIVE-STAR PROJECT' },
    summary: { zh: '为郑州环卫工人、快递员和外卖骑手寻找户外劳动者驿站，并提供站点服务、报修反馈与管理入口。', en: 'Helps sanitation workers, couriers, and delivery riders in Zhengzhou find rest stations, with station services, repair feedback, and management tools.' },
    problem: {
      zh: '环卫工人、快递员与外卖骑手长时间在户外工作，临时寻找休息点、补给和服务信息并不方便。「驿」路同行尝试把郑州驿站信息、地图检索、服务反馈与运营管理接到 Web 和微信小程序中，缩短“需要帮助”与“找到站点”之间的路径。',
      en: 'Sanitation workers, couriers, and delivery riders spend long periods outdoors and may have difficulty finding nearby rest stops, supplies, and services. Yilu Tongxing connects Zhengzhou station information, map search, service feedback, and operations tools across Web and WeChat mini-program experiences.'
    },
    audience: { zh: '郑州户外劳动者及为驿站提供服务的管理人员，也包括负责维护站点资料、处理报修和审核反馈的运营者。', en: 'Outdoor workers in Zhengzhou, station-service staff, and operators who maintain station records, review feedback, and handle repair requests.' },
    workflow: [
      { zh: { title: '定位或搜索附近驿站', body: '从地图或列表浏览站点，可按区域和可用服务筛选，再查看站点详情、开放信息与位置。' }, en: { title: 'Locate nearby stations', body: 'Browse a map or list, filter by area and available services, then inspect station details, opening information, and location.' } },
      { zh: { title: '前往需要的服务点', body: '在站点详情中核对地点和服务信息；小程序侧包含地图、详情与位置能力，具体地址和开放状态以当前站点数据为准。' }, en: { title: 'Choose a service point', body: 'Review location and service information before setting out. The mini program includes map, detail, and location features; rely on current station data for access information.' } },
      { zh: { title: '反馈设施或信息问题', body: '用户可提交站点建议、反馈或文字报修；检查到的报修表单与 API 为文字内容，README 中的照片上传描述与当前实现不一致。' }, en: { title: 'Report an issue', body: 'Users can suggest station updates or submit text feedback/repair reports. The inspected form and API are text-based, unlike the README’s photo-upload description.' } },
      { zh: { title: '后台审核与同步', body: '管理端处理站点、公告、反馈与报修；微信小程序使用随包缓存和增量同步模块更新部分数据。' }, en: { title: 'Moderate and sync', body: 'The admin surface handles station records, announcements, feedback, and repairs. The WeChat mini program uses bundled/cache data and incremental sync for some records.' } }
    ],
    features: [
      { zh: { title: '站点地图与检索', body: 'Web 页面和微信小程序提供地图/列表、附近站点、筛选与站点详情，用于查看可用休息点和服务信息。' }, en: { title: 'Station map and search', body: 'Web and WeChat mini-program surfaces provide map/list views, nearby stations, filters, and details for rest points and services.' } },
      { zh: { title: '报修与建议', body: '提供面向站点问题的文字反馈和报修入口；README 所述照片上传与检查到的当前表单实现不一致。' }, en: { title: 'Repairs and suggestions', body: 'Text feedback and repair-report flows are present. The README’s photo-upload description does not match the inspected form implementation.' } },
      { zh: { title: '运营与管理页面', body: '仓库包含站点、反馈、公告及管理相关页面，支持持续维护公共服务信息。' }, en: { title: 'Operations and admin pages', body: 'The repository includes station, feedback, announcement, and management surfaces for maintaining public-service information.' } },
      { zh: { title: '小程序同步与附加服务', body: '微信端有站点详情、搜索、位置和本地缓存/增量同步实现；独立 Web 页面还包含人脸打卡与手动模式。' }, en: { title: 'Mini-program sync and extra services', body: 'The WeChat client includes station details, search, location, and local-cache/incremental-sync logic. A separate Web page also contains face check-in and manual mode.' } }
    ],
    architecture: [
      { zh: { title: 'Web 服务', body: '前端为原生 JavaScript 单页体验；Cloudflare Workers + TypeScript API 提供服务，D1 保存站点、用户、反馈等结构化数据。' }, en: { title: 'Web service', body: 'The Web experience is a vanilla-JavaScript SPA. A TypeScript API on Cloudflare Workers uses D1 for structured station, user, and feedback records.' } },
      { zh: { title: '微信小程序', body: '独立小程序包含地图、站点详情、搜索、定位和本地数据同步逻辑；正式调用云端 API 前需要配置微信合法请求域名。' }, en: { title: 'WeChat mini program', body: 'A separate mini program implements map, station detail, search, location, and local-data sync. Cloud API requests require an allowed WeChat request domain.' } },
      { zh: { title: '地图与边缘部署', body: 'Web 地图接入高德 JS API；Worker/D1 与静态 Pages 分开部署，站点详情和地图坐标来源需以实际部署数据核验。' }, en: { title: 'Maps and edge deployment', body: 'The Web map uses the AMap JavaScript API. Worker/D1 and static Pages are deployed separately; station details and coordinates should be verified against live data.' } }
    ],
    operations: [
      { zh: { title: 'Web 部署', body: '按仓库说明创建 Cloudflare D1 并应用 schema，再配置 Worker 变量和地图服务；静态前端部署到 Pages 并指向 API。' }, en: { title: 'Deploy the Web app', body: 'Create Cloudflare D1 and apply the schema, configure Worker variables and map service, then deploy the static frontend to Pages and connect it to the API.' } },
      { zh: { title: '小程序联调', body: '在微信开发者工具中导入小程序项目，配置合法 request 域名和同步环境；可用的本地缓存不代表云端 API 始终在线。' }, en: { title: 'Connect the mini program', body: 'Import the mini program in WeChat Developer Tools and configure the allowed request domain and sync environment. Local cache does not guarantee that the cloud API is always available.' } }
    ],
    boundaries: {
      zh: ['仓库材料中的站点数字不一致：README/数据文件提及 82 条，About 页面写 639（其中包含计划站点），且部分数据标记为未核实；此页不把 639 当成已验证可用站点数。', '坐标系说明在不同文件中存在冲突；实际导航前应以地图展示和现场站点信息复核。', '人脸打卡实现会处理并返回人脸缩略图数据，而 README 隐私文字与此实现不完全一致；因此不宣称只保存特征、不保存图片。'],
      en: ['Repository materials disagree on station totals: the README/data cite 82, while the About page says 639 including planned stations; some records are unverified. This page does not present 639 as verified, available stations.', 'Coordinate-system notes conflict across files; check map presentation and on-site station information before navigation.', 'The face-check-in implementation handles and returns face-thumbnail data, which does not fully align with the README privacy wording. This page does not claim that only embeddings—not images—are stored.']
    },
    tags: ['JavaScript', 'TypeScript', 'Cloudflare Workers', 'D1', 'AMap JS API', 'WeChat Mini Program'],
    updated: '2026-09-16', stars: '2', repo: 'https://github.com/ody-cai/yilutongxing'
  }
};

const params = new URLSearchParams(window.location.search);
let language = params.get('lang') === 'en' ? 'en' : params.get('lang') === 'zh' ? 'zh' : null;
if (!language) {
  try { language = localStorage.getItem('odyfolio-language') === 'en' ? 'en' : 'zh'; }
  catch { language = 'zh'; }
}
const project = projects[params.get('project')];
const $ = (selector) => document.querySelector(selector);
const text = (selector, value) => { const element = $(selector); if (element) element.textContent = value; };
const translations = {
  zh: {
    skip: '跳到主要内容', home: '返回作品集', back: '← 返回项目列表', navLabel: '主要导航', kicker: '精选项目 / 项目介绍',
    contextKicker: '01 / 背景与目标', contextTitle: '要解决什么问题', audienceKicker: '适用人群', audienceTitle: '谁会使用',
    workflowKicker: '02 / 使用流程', workflowTitle: '从开始到完成', workflowIntro: '沿着实际使用路径，了解项目如何把问题转化为一组可操作的任务。',
    featuresKicker: '03 / 功能拆解', featuresTitle: '主要功能', featuresIntro: '依据仓库中的说明与实现归纳；文档列出不等于每项均已端到端验证。',
    implementationKicker: '04 / 技术实现', implementationTitle: '系统如何构成', implementationIntro: '从客户端、服务端到数据处理，展示仓库中能够确认的实现层次。',
    operationsKicker: '05 / 运行与部署', operationsTitle: '如何运行', operationsIntro: '按仓库所需的开发工具和外部服务整理；线上可用状态需单独确认。',
    boundariesKicker: '06 / 范围与边界', boundariesTitle: '使用前需要知道', boundariesIntro: '把数据缺口、未完成模块和实现/文档差异单独标出，避免将推测写成项目承诺。',
    techKicker: '07 / 技术栈', techTitle: '开发语言与技术', repo: '打开 GitHub 仓库 ↗', demo: '在线体验 ↗',
    upstream: '打开上游仓库 ↗', developer: '开发者之一',
    updated: '仓库更新', stars: 'GitHub 星标', status: '维护状态', paused: '已基本暂停维护', origin: '上游来源',
    footer: '依据本项目对应仓库 README、文档与可见实现整理，资料核查日期：2026-12-07。',
    footerLink: '← 返回全部项目', brand: 'ODY CAI 首页', notFound: '项目不存在', notFoundSummary: '请从主页选择一个项目查看详情。',
    notFoundProblem: '此页面只展示通过主页项目卡打开的单个项目资料。'
  },
  en: {
    skip: 'Skip to main content', home: 'Back to portfolio', back: '← Back to selected work', navLabel: 'Main navigation', kicker: 'SELECTED WORK / PROJECT DETAILS',
    contextKicker: '01 / CONTEXT & GOAL', contextTitle: 'The problem it addresses', audienceKicker: 'INTENDED USERS', audienceTitle: 'Who it is for',
    workflowKicker: '02 / USER FLOW', workflowTitle: 'From start to finish', workflowIntro: 'Follow the practical path from the original problem to the work a user can complete.',
    featuresKicker: '03 / CAPABILITIES', featuresTitle: 'What it includes', featuresIntro: 'Summarized from repository documentation and implementation; a documented feature is not necessarily verified end to end.',
    implementationKicker: '04 / IMPLEMENTATION', implementationTitle: 'How it is built', implementationIntro: 'A view of the client, services, and data paths that can be confirmed from the repository.',
    operationsKicker: '05 / RUN & DEPLOY', operationsTitle: 'How to run it', operationsIntro: 'Development tools and external services are summarized from repository instructions; live availability must be checked separately.',
    boundariesKicker: '06 / SCOPE & LIMITS', boundariesTitle: 'Important context', boundariesIntro: 'Data gaps, unfinished modules, and differences between docs and code are identified rather than presented as promises.',
    techKicker: '07 / TECHNOLOGY', techTitle: 'Languages & technology', repo: 'Open GitHub repository ↗', demo: 'Try it online ↗',
    upstream: 'Open upstream repository ↗', developer: 'One of the developers',
    updated: 'Repository updated', stars: 'GitHub stars', status: 'Maintenance', paused: 'Maintenance largely paused', origin: 'Upstream source',
    footer: 'Based on this project’s repository README, docs, and visible implementation; reviewed 2026-12-07.',
    footerLink: '← Back to all projects', brand: 'ODY CAI home', notFound: 'Project not found', notFoundSummary: 'Choose a project from the portfolio to view its details.',
    notFoundProblem: 'This page is designed to show only the single project opened from its portfolio card.'
  }
};

function setBackLinks() {
  const home = `/?lang=${language}#work`;
  ['#detail-home-link', '#detail-back-link', '#detail-footer-link'].forEach((selector) => {
    const element = $(selector);
    if (element) element.href = home;
  });
  const wordmark = $('#detail-wordmark');
  const footerBrand = $('#detail-footer-brand');
  if (wordmark) wordmark.href = `/?lang=${language}`;
  if (footerBrand) footerBrand.href = `/?lang=${language}`;
}

function renderArt(item) {
  const art = $('#detail-art');
  art.replaceChildren();
  const localizedTitle = language === 'en' && item.titleEn ? item.titleEn : item.title;
  art.setAttribute('aria-label', language === 'en' ? `${localizedTitle} project visual` : `${localizedTitle} 项目主题视觉`);
  const cover = document.createElement('div');
  cover.className = `repo-visual detail-cover ${item.visual}`;
  const top = document.createElement('div');
  top.className = 'repo-cover-top';
  const label = document.createElement('span');
  label.textContent = item.coverLabel[language];
  const date = document.createElement('span');
  date.textContent = item.updated.slice(0, 7).replace('-', '.');
  top.append(label, date);
  const center = document.createElement('div');
  center.className = 'repo-cover-center';
  const title = document.createElement('strong');
  title.textContent = language === 'en' && item.coverTitleEn ? item.coverTitleEn : item.coverTitle;
  const caption = document.createElement('small');
  caption.textContent = item.coverCaption[language];
  center.append(title, caption);
  const bottom = document.createElement('div');
  bottom.className = 'repo-cover-bottom';
  bottom.textContent = item.coverFooter[language];
  cover.append(top, center, bottom);
  art.append(cover);
}

function renderCards(selector, entries, className) {
  const container = $(selector);
  container.replaceChildren();
  entries.forEach((entry, index) => {
    const card = document.createElement('article');
    card.className = className;
    const number = document.createElement('span');
    number.className = 'detail-card-index';
    number.textContent = String(index + 1).padStart(2, '0');
    const heading = document.createElement('h3');
    heading.textContent = entry[language].title;
    const body = document.createElement('p');
    body.textContent = entry[language].body;
    card.append(number, heading, body);
    container.append(card);
  });
}

function renderProject(item, copy) {
  document.body.classList.toggle('project-not-found', !item);
  if (!item) {
    text('#detail-index', 'PROJECT / —');
    text('#detail-title', copy.notFound);
    text('#detail-summary', copy.notFoundSummary);
    text('#detail-problem', copy.notFoundProblem);
    ['#detail-meta', '#detail-actions', '#detail-art', '#detail-workflow', '#detail-features', '#detail-architecture', '#detail-operations', '#detail-boundaries', '#detail-tags'].forEach((selector) => $(selector)?.replaceChildren());
    document.title = `${copy.notFound} — ody-cai`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.notFoundSummary);
    return;
  }

  const localizedTitle = language === 'en' && item.titleEn ? item.titleEn : item.title;
  text('#detail-index', `PROJECT / ${item.number}`);
  text('#detail-kicker', `${copy.kicker} · ${item.category[language]}`);
  text('#detail-title', localizedTitle);
  text('#detail-summary', item.summary[language]);
  text('#context-title', copy.contextTitle);
  text('#detail-problem', item.problem[language]);
  text('#audience-title', copy.audienceTitle);
  text('#detail-audience', item.audience[language]);

  const meta = $('#detail-meta');
  meta.replaceChildren();
  const metaValues = [
    [copy.updated, item.updated],
    ...(item.stars ? [[copy.stars, `★ ${item.stars}`]] : []),
    ...(item.status ? [[copy.status, copy.paused]] : []),
    ...(item.origin ? [[copy.origin, item.origin[language]]] : []),
    ...(item.developers?.length ? [[copy.developer, item.developers.join(' · ')]] : [])
  ];
  for (const [labelText, valueText] of metaValues) {
    const itemElement = document.createElement('div');
    itemElement.className = 'detail-meta-item';
    const label = document.createElement('span');
    label.textContent = labelText;
    const value = document.createElement('strong');
    value.textContent = valueText;
    itemElement.append(label, value);
    meta.append(itemElement);
  }

  const actions = $('#detail-actions');
  actions.replaceChildren();
  const repoLink = document.createElement('a');
  repoLink.className = 'button button-dark';
  repoLink.href = item.repo;
  repoLink.target = '_blank';
  repoLink.rel = 'noopener noreferrer';
  repoLink.textContent = copy.repo;
  actions.append(repoLink);
  if (item.upstream) {
    const upstreamLink = document.createElement('a');
    upstreamLink.className = 'button detail-upstream-button';
    upstreamLink.href = item.upstream;
    upstreamLink.target = '_blank';
    upstreamLink.rel = 'noopener noreferrer';
    upstreamLink.textContent = copy.upstream;
    actions.append(upstreamLink);
  }
  if (item.demo) {
    const demoLink = document.createElement('a');
    demoLink.className = 'detail-demo-link';
    demoLink.href = item.demo;
    demoLink.target = '_blank';
    demoLink.rel = 'noopener noreferrer';
    demoLink.textContent = copy.demo;
    actions.append(demoLink);
  }

  renderCards('#detail-workflow', item.workflow, 'detail-flow-card');
  renderCards('#detail-features', item.features, 'detail-feature-card');
  renderCards('#detail-architecture', item.architecture, 'detail-architecture-card');
  renderCards('#detail-operations', item.operations, 'detail-operation-card');
  const boundaries = $('#detail-boundaries');
  boundaries.replaceChildren();
  item.boundaries[language].forEach((point) => {
    const listItem = document.createElement('li');
    listItem.textContent = point;
    boundaries.append(listItem);
  });
  const tags = $('#detail-tags');
  tags.replaceChildren();
  item.tags.forEach((tag) => {
    const element = document.createElement('span');
    element.textContent = tag;
    tags.append(element);
  });
  renderArt(item);
  document.title = `${localizedTitle} — ody-cai`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', item.summary[language]);
}

function applyLanguage(nextLanguage, persist = false) {
  language = nextLanguage === 'en' ? 'en' : 'zh';
  const copy = translations[language];
  document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
  text('.skip-link', copy.skip);
  text('#detail-home-link', copy.home);
  text('#detail-back-link', copy.back);
  text('#detail-kicker', copy.kicker);
  text('#context-kicker', copy.contextKicker);
  text('#context-title', copy.contextTitle);
  text('#audience-kicker', copy.audienceKicker);
  text('#audience-title', copy.audienceTitle);
  text('#workflow-kicker', copy.workflowKicker);
  text('#workflow-title', copy.workflowTitle);
  text('#workflow-intro', copy.workflowIntro);
  text('#features-kicker', copy.featuresKicker);
  text('#features-title', copy.featuresTitle);
  text('#features-intro', copy.featuresIntro);
  text('#implementation-kicker', copy.implementationKicker);
  text('#implementation-title', copy.implementationTitle);
  text('#implementation-intro', copy.implementationIntro);
  text('#operations-kicker', copy.operationsKicker);
  text('#operations-title', copy.operationsTitle);
  text('#operations-intro', copy.operationsIntro);
  text('#boundaries-kicker', copy.boundariesKicker);
  text('#boundaries-title', copy.boundariesTitle);
  text('#boundaries-intro', copy.boundariesIntro);
  text('#tech-kicker', copy.techKicker);
  text('#tech-title', copy.techTitle);
  text('#detail-footer-link', copy.footerLink);
  text('#detail-footer-note', copy.footer);
  const toggle = $('#detail-language-toggle');
  if (toggle) {
    toggle.textContent = language === 'en' ? '简体中文' : 'EN';
    toggle.setAttribute('aria-label', language === 'en' ? 'Switch language to Simplified Chinese' : '切换到 English');
    toggle.setAttribute('aria-pressed', String(language === 'en'));
  }
  document.querySelector('.detail-site-header .site-nav')?.setAttribute('aria-label', copy.navLabel);
  document.querySelector('.detail-workflow')?.setAttribute('aria-label', copy.workflowTitle);
  document.querySelector('.detail-features')?.setAttribute('aria-label', copy.featuresTitle);
  $('#detail-wordmark')?.setAttribute('aria-label', copy.brand);
  setBackLinks();
  renderProject(project, copy);
  if (persist) {
    try { localStorage.setItem('odyfolio-language', language); } catch { /* Storage may be unavailable. */ }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState(null, '', url);
  }
}

const stickyHeader = document.querySelector('.site-header');
const updateStickyHeader = () => {
  stickyHeader?.classList.toggle('is-scrolled', window.scrollY > 8);
};
window.addEventListener('scroll', updateStickyHeader, { passive: true });
updateStickyHeader();

$('#detail-language-toggle')?.addEventListener('click', () => applyLanguage(language === 'en' ? 'zh' : 'en', true));
if (params.has('lang')) {
  try { localStorage.setItem('odyfolio-language', language); } catch { /* URL language remains authoritative. */ }
}
applyLanguage(language);
