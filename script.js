const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const languageButton = document.querySelector('#language-toggle');

const copy = [
  ['.skip-link', 'Skip to main content'],
  ['.site-nav a[href="#work"]', 'Projects <span>01</span>'],
  ['.site-nav a[href="#about"]', 'About <span>02</span>'],
  ['.site-nav a[href="#stack"]', 'Stack <span>03</span>'],
  ['.site-nav .nav-contact', 'Contact <span aria-hidden="true">↗</span>'],
  ['.hero .eyebrow', '<span class="status-dot"></span> Public work <span class="eyebrow-sep">/</span> GitHub repositories · 06', '<span class="status-dot"></span> 公开作品 <span class="eyebrow-sep">/</span> GitHub 公开仓库 · 06'],
  ['#hero-title', 'Turn ideas,<br /><span>into reality.</span>'],
  ['.hero-intro', 'Hi, I’m <strong>ody-cai</strong>. My public repositories span education planning, WeChat mini programs, offline calendars, code analysis, office systems, and community service. Project details below are based on GitHub repositories and READMEs.'],
  ['.hero-actions .button-dark', 'Explore selected work <span aria-hidden="true">↓</span>'],
  ['.hero-meta > div:nth-child(1) .meta-label', 'PUBLIC REPOSITORIES'],
  ['.hero-meta > div:nth-child(1) .meta-value', '<i class="availability-dot"></i> 6 projects <span class="edit-hint">· GitHub API</span>'],
  ['.hero-meta > div:nth-child(2) .meta-label', 'FOCUS AREAS'],
  ['.hero-meta > div:nth-child(2) .meta-value', 'Education / Productivity / Social good'],
  ['.terminal-code p:nth-child(3)', '<span class="line-num">03</span>&nbsp;&nbsp;focus: <span class="syntax-green">"Product &amp; engineering"</span>,'],
  ['.terminal-code p:nth-child(5)', '<span class="line-num">05</span>&nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-yellow">"Keep it simple",</span>'],
  ['.terminal-code p:nth-child(6)', '<span class="line-num">06</span>&nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-yellow">"Keep refining"</span>'],
  ['.terminal-footer span:first-child', '✓ Build passed'],
  ['.chip-top span:last-child', 'Build with care', '用心构建'],
  ['.chip-bottom span:last-child', 'From idea to product'],
  ['.visual-index', 'FIG. 01 — THE BUILDER', '图 01 — 创造者'],
  ['.hero-bottom-rule > span:first-child', 'Selected work', '精选项目'],
  ['.hero-bottom-rule > span:nth-child(2)', 'Scroll to explore <span aria-hidden="true">↓</span>', '向下探索 <span aria-hidden="true">↓</span>'],
  ['.hero-bottom-rule > span:nth-child(3)', '2026 — Ongoing', '2026 — 持续更新'],
  ['.work-section .section-kicker', 'SELECTED WORK <span class="eyebrow-sep">/</span> 01'],
  ['#work-title', 'Start with real problems. Build <span class="accent-word">useful tools</span>.'],
  ['.work-section .section-aside', 'Project names, summaries, languages, and update dates come from GitHub’s public API and repository READMEs. Retrieved on 2026-12-07; descriptions preserve each project’s original intent.'],
  ['.filter-row .filter-label', 'FILTER'],
  ['.filter-button[data-filter="all"]', 'All <small>06</small>'],
  ['.filter-button[data-filter="education"]', 'Education <small>02</small>'],
  ['.filter-button[data-filter="productivity"]', 'Productivity <small>02</small>'],
  ['.filter-button[data-filter="tools"]', 'Dev tools <small>01</small>'],
  ['.filter-button[data-filter="public-service"]', 'Social good <small>01</small>'],
  ['.template-label', '<i></i> Source: github.com/ody-cai', '<i></i> 来源：github.com/ody-cai'],

  ['.project-card:nth-child(1) .repo-cover-top span:first-child', 'EDUCATION DATA PLATFORM', '升学数据平台'],
  ['.project-card:nth-child(1) .repo-cover-center small', 'CANADIAN UNIVERSITY ADMISSIONS', '加拿大大学录取规划'],
  ['.project-card:nth-child(1) .repo-cover-stats span:nth-child(1) small', 'UNIVERSITIES', '所大学'],
  ['.project-card:nth-child(1) .repo-cover-stats span:nth-child(2) small', 'FIELDS', '个专业'],
  ['.project-card:nth-child(1) .repo-cover-bottom', '<span>QS · THE · US NEWS</span><b>×</b><span>GPA + IELTS</span>', '<span>QS · THE · US News 排名</span><b>×</b><span>GPA + IELTS 匹配</span>'],
  ['.project-card:nth-child(1) .project-meta', 'Admissions planning <span>·</span> ★ 2 <span>·</span> Updated 2026-11-06'],
  ['.project-card:nth-child(1) .project-description', 'Combines admission requirements for 26 Canadian universities across 9 fields, QS / THE / US News rankings, and GPA / IELTS matching. README also lists a Kotlin + Jetpack Compose Android app.'],
  ['.project-card:nth-child(1) .tag-list', '<span>HTML</span><span>Python</span><span>JavaScript</span><span>Kotlin · Compose</span>'],
  ['.project-card:nth-child(1) .live-demo-link', 'Try TopFO online ↗'],
  ['.project-card:nth-child(1) .repo-button', 'Open repository <span>↗</span>'],

  ['.project-card:nth-child(2) .repo-cover-top span:first-child', 'WECHAT MINI PROGRAM', '微信小程序'],
  ['.project-card:nth-child(2) .maintenance-stamp', 'MAINTENANCE<br />LARGELY PAUSED', '已基本<br />暂停维护'],
  ['.project-card:nth-child(2) .repo-cover-center strong', 'University<br />Match', '升学规划<br />小程序'],
  ['.project-card:nth-child(2) .repo-cover-center small', 'AP · A-LEVEL · IB'],
  ['.project-card:nth-child(2) .repo-cover-bottom', '<span>SCORE</span><b>→</b><span>MATCH</span><b>→</b><span>SAVE</span>', '<span>成绩</span><b>→</b><span>匹配</span><b>→</b><span>收藏</span>'],
  ['.project-card:nth-child(2) .project-meta', 'WeChat mini program <span>·</span> ★ 3 <span>·</span> Updated 2026-10-13'],
  ['.project-card:nth-child(2) .project-description', 'For AP, A-Level, and IB students: enter grades, match with universities, review details, and save choices. The README says university data ships with the app, while account details and feedback use WeChat Cloud Development.'],
  ['.project-card:nth-child(2) .tag-list', '<span>JavaScript</span><span>WeChat Mini Program</span><span>wx.cloud</span>'],
  ['.project-card:nth-child(2) .repo-button', 'Open repository <span>↗</span>'],

  ['.project-card:nth-child(3) .repo-cover-top span:first-child', 'OCTOSENSE · TEAM OMA', 'OctoSense · OMA 团队'],
  ['.project-card:nth-child(3) .repo-cover-center strong', 'Calendar<br />Conflict Lab'],
  ['.project-card:nth-child(3) .repo-cover-center small', 'ICS IMPORT · CONFLICT RESOLUTION', 'ICS 导入 · 冲突处理'],
  ['.project-card:nth-child(3) .mini-calendar-header small', 'LOCAL CALENDAR', '本地日历'],
  ['.project-card:nth-child(3) .mini-calendar-foot', '<i></i>CONFLICT CHECK', '<i></i>冲突检测'],
  ['.project-card:nth-child(3) .repo-cover-bottom', '<span>NO ACCOUNT</span><b>·</b><span>NO CLOUD SYNC</span><b>·</b><span>OFFLINE</span>', '<span>无需账户</span><b>·</b><span>无云同步</span><b>·</b><span>离线运行</span>'],
  ['.project-card:nth-child(3) .project-meta', 'Calendar / ICS conflict resolution <span>·</span> Fork · team project <span>·</span> Updated 2026-10-04'],
  ['.project-card:nth-child(3) .project-description', 'Add events to a month view, import ICS files, resolve conflicts, and export calendars without losing data. The README describes an isolated host with no accounts, cloud sync, or network permission.'],
  ['.project-card:nth-child(3) .tag-list', '<span>Splash</span><span>ICS</span><span>Offline</span>'],
  ['.project-card:nth-child(3) .repo-button', 'Open repository <span>↗</span>'],

  ['.project-card:nth-child(4) .repo-cover-top span:first-child', 'CODE-ARCHAEOLOGY', '代码考古'],
  ['.project-card:nth-child(4) .maintenance-stamp', 'MAINTENANCE<br />LARGELY PAUSED', '已基本<br />暂停维护'],
  ['.project-card:nth-child(4) .repo-cover-center strong', 'Trace the<br />missing why.', '追踪消失的<br />决策理由'],
  ['.project-card:nth-child(4) .repo-cover-center small', 'GITHUB HISTORY · EVIDENCE-BASED', 'GitHub 历史 · 基于证据'],
  ['.project-card:nth-child(4) .repo-cover-bottom', '<span>COMMIT SHA</span><b>→</b><span>DECISION TRACE</span>', '<span>提交 SHA</span><b>→</b><span>决策脉络</span>'],
  ['.project-card:nth-child(4) .project-meta', 'Code archaeology / hackathon <span>·</span> ★ 0 <span>·</span> Updated 2026-09-20'],
  ['.project-card:nth-child(4) .project-description', 'Audits information lost from code history, surfacing abandoned approaches, repository-wide reversions, and unexplained decisions. The README requires findings to cite specific commit SHAs.'],
  ['.project-card:nth-child(4) .tag-list', '<span>JavaScript</span><span>Python</span><span>Electron</span><span>CLI</span>'],
  ['.project-card:nth-child(4) .repo-button', 'Open repository <span>↗</span>'],

  ['.project-card:nth-child(5) .repo-cover-top span:first-child', 'OFFICE AUTOMATION', '办公自动化'],
  ['.project-card:nth-child(5) .maintenance-stamp', 'MAINTENANCE<br />LARGELY PAUSED', '已基本<br />暂停维护'],
  ['.project-card:nth-child(5) .repo-cover-center small', 'FILES · ANNOUNCEMENTS · MESSAGING', '文件 · 公告 · 即时通讯'],
  ['.project-card:nth-child(5) .repo-cover-bottom', '<span>NEXT.JS 16</span><b>+</b><span>SHADCN/UI</span>'],
  ['.project-card:nth-child(5) .project-meta', 'Office automation <span>·</span> ★ 1 <span>·</span> Updated 2026-09-16'],
  ['.project-card:nth-child(5) .project-description', 'An office system combining cloud storage, file management, announcements, user administration, and internal messaging. The README lists Next.js 16 and shadcn/ui.'],
  ['.project-card:nth-child(5) .tag-list', '<span>TypeScript</span><span>Next.js 16</span><span>shadcn/ui</span>'],
  ['.project-card:nth-child(5) .repo-button', 'Open repository <span>↗</span>'],

  ['.project-card:nth-child(6) .repo-cover-top span:first-child', 'PUBLIC SERVICE · ZHENGZHOU', '公益服务 · 郑州'],
  ['.project-card:nth-child(6) .repo-cover-center strong', 'Yilu Tongxing', '「驿」路同行'],
  ['.project-card:nth-child(6) .repo-cover-center small', 'REST STATION MAP FOR OUTDOOR WORKERS', '户外劳动者驿站地图'],
  ['.project-card:nth-child(6) .station-network-title', 'REST-STOP NETWORK', '驿站服务网络'],
  ['.project-card:nth-child(6) .station-network-caption', 'NEARBY REST POINTS', '附近休息点'],
  ['.project-card:nth-child(6) .repo-cover-bottom', '<span>WEB</span><b>·</b><span>WECHAT MINI PROGRAM</span><b>·</b><span>FIVE-STAR PROJECT</span>', '<span>Web</span><b>·</b><span>微信小程序</span><b>·</b><span>五星项目</span>'],
  ['.project-card:nth-child(6) .project-meta', 'Community service / Zhengzhou <span>·</span> ★ 2 <span>·</span> Updated 2026-09-16'],
  ['.project-card:nth-child(6) .project-description', 'A digital service and station map for sanitation workers, couriers, and delivery riders, helping them find nearby rest stops. The README records a five-star honor at the 17th National Student Leadership Exhibition.'],
  ['.project-card:nth-child(6) .tag-list', '<span>JavaScript</span><span>Web</span><span>WeChat Mini Program</span><span>Cloudflare Pages</span>'],
  ['.project-card:nth-child(6) .repo-button', 'Open repository <span>↗</span>'],

  ['.work-footnote', '<span>*</span> Select a project card to open its dedicated details page; use “Open repository” to visit its GitHub repository. Stars and update dates come from the GitHub API; project details are based on repository READMEs. Retrieved: 2026-12-07.', '<span>*</span> 点击项目卡片查看独立介绍页；通过“打开仓库”访问对应 GitHub 仓库。星标与更新时间来自 GitHub API，项目资料依据仓库 README。抓取日期：2026-12-07。'],
  ['.about-label .section-kicker', 'ABOUT <span class="eyebrow-sep">/</span> 02'],
  ['#about-title', 'More than code.<br /><span>Focused on what it solves.</span>'],
  ['.about-copy > p', 'Public repositories span education services, productivity tools, office systems, code analysis, and community projects. Formats include web apps, WeChat mini programs, Android apps, and Electron / CLI. This portfolio prioritizes project details and update dates that can be verified from the repositories.'],
  ['.principles > div:nth-child(1) b', 'Keep it simple'],
  ['.principles > div:nth-child(1) small', 'Avoid unnecessary complexity'],
  ['.principles > div:nth-child(2) b', 'Ship useful work'],
  ['.principles > div:nth-child(2) small', 'Turn ideas into usable tools'],
  ['.principles > div:nth-child(3) b', 'Keep improving'],
  ['.principles > div:nth-child(3) small', 'Learn from real feedback'],
  ['.about-panel-header span:first-child', 'PROJECT SNAPSHOT'],
  ['.about-panel-total span', 'public projects'],
  ['.about-panel-label', 'Project areas <small>Based on portfolio categories</small>'],
  ['.about-breakdown-row:nth-child(1) > span', 'Education'],
  ['.about-breakdown-row:nth-child(2) > span', 'Productivity'],
  ['.about-breakdown-row:nth-child(3) > span', 'Dev tools'],
  ['.about-breakdown-row:nth-child(4) > span', 'Social good'],
  ['.about-panel-note', 'Counts correspond to the public repositories shown below.'],

  ['.stack-heading .section-kicker', 'TOOLBOX <span class="eyebrow-sep">/</span> 03'],
  ['#stack-title', 'Choose the right <span class="accent-word">tools</span>.'],
  ['.stack-heading .section-aside', 'These signals come from GitHub language statistics and repository READMEs. They show what appears in the repositories, not proficiency ratings.'],
  ['.stack-intro h3', 'Six repositories,<br />across different<br /><span>problem spaces.</span>'],
  ['.stack-intro > p', 'Summarized from GitHub language statistics and repository READMEs; not a skills rating.'],
  ['.stack-note', 'Retrieved: 2026-12-07'],
  ['.stack-group:nth-child(1) h4', 'Repository languages'],
  ['.stack-group:nth-child(2) h4', 'Mentioned in READMEs'],
  ['.stack-group:nth-child(2) .stack-pills', '<span>Next.js 16</span><span>shadcn/ui</span><span>Jetpack Compose</span><span>WeChat Cloud Development</span>'],
  ['.stack-group:nth-child(3) h4', 'Project formats'],
  ['.stack-group:nth-child(3) .stack-pills', '<span>Web apps</span><span>WeChat mini programs</span><span>Android apps</span><span>Electron / CLI</span>'],

  ['.activity-heading .section-kicker', 'REPOSITORY ACTIVITY <span class="eyebrow-sep">/</span> 04'],
  ['#activity-title', 'Projects with recent <span class="accent-word">updates</span>.'],
  ['.activity-heading > p:last-child', 'Grouped by the last update to each public GitHub repository. These dates are not project start dates or employment history.'],
  ['.repo-timeline-item:nth-child(2) .repo-entry:nth-child(1) .maintenance-badge', 'Maintenance largely paused'],
  ['.repo-timeline-item:nth-child(3) .repo-entry:nth-child(1) .maintenance-badge', 'Maintenance largely paused'],
  ['.repo-timeline-item:nth-child(3) .repo-entry:nth-child(2) .maintenance-badge', 'Maintenance largely paused'],
  ['.repo-timeline-item:nth-child(1) .repo-entry small', 'University admissions planning data platform'],
  ['.repo-timeline-item:nth-child(2) .repo-entry:nth-child(1) small', 'University matching mini program for AP / A-Level / IB students'],
  ['.repo-timeline-item:nth-child(2) .repo-entry:nth-child(2) small', 'Offline ICS calendar and conflict resolution'],
  ['.repo-timeline-item:nth-child(3) .repo-entry:nth-child(1) small', 'Auditing information loss in code history'],
  ['.repo-timeline-item:nth-child(3) .repo-entry:nth-child(2) small', 'Office automation and collaboration system'],
  ['.repo-timeline-item:nth-child(3) .repo-entry:nth-child(3) small', 'Rest-stop map service for outdoor workers'],
  ['.repo-timeline-item:nth-child(3) .repo-entry:nth-child(3) strong', 'Yilu Tongxing', '「驿」路同行'],

  ['.contact-kicker', 'GET IN TOUCH <span>/</span> 05'],
  ['#contact-title', 'Have a good idea?<br /><span>Let’s build it together.</span>'],
  ['.contact-note', 'Reach out about products, open-source collaboration, or an idea still taking shape.'],
  ['.button-light', 'Send me an email <span aria-hidden="true">↗</span>'],
  ['.contact-links > a:nth-child(2) > span', 'Bonjour'],
  ['.contact-placeholder', 'Email me about projects, open-source collaboration, or opportunities.'],
  ['.site-footer > span:nth-of-type(1)', 'Project data from GitHub · 2026-12-07'],
  ['.back-top', 'Back to top ↑']
];

const attributeCopy = [
  ['.wordmark', 'aria-label', 'ody-cai 首页', 'ody-cai home'],
  ['.site-nav', 'aria-label', '主要导航', 'Main navigation'],
  ['.filter-row', 'aria-label', '按项目类型筛选', 'Filter projects by type'],
  ['.hero-visual', 'aria-label', '终端风格的开发者名片', 'Developer profile in a terminal-style card'],
  ['.terminal-code', 'aria-label', '自我介绍代码示例', 'Code-style introduction'],
  ['.about-panel', 'aria-label', '六个公开项目的分类统计', 'Category breakdown of six public projects'],
  ['.project-card:nth-child(1) .project-preview', 'aria-label', '查看 TopFO 项目介绍', 'View TopFO project details'],
  ['.project-card:nth-child(2) .project-preview', 'aria-label', '查看 University Match 项目介绍', 'View University Match project details'],
  ['.project-card:nth-child(3) .project-preview', 'aria-label', '查看 OctoSense Calendar 项目介绍', 'View OctoSense Calendar project details'],
  ['.project-card:nth-child(4) .project-preview', 'aria-label', '查看 Code Archaeology 项目介绍', 'View Code Archaeology project details'],
  ['.project-card:nth-child(5) .project-preview', 'aria-label', '查看 OA System 项目介绍', 'View OA System project details'],
  ['.project-card:nth-child(6) .project-preview', 'aria-label', '查看「驿」路同行项目介绍', 'View Yilu Tongxing project details']
];

const originalHTML = new WeakMap();
for (const [selector] of copy) {
  const element = document.querySelector(selector);
  if (element && !originalHTML.has(element)) originalHTML.set(element, element.innerHTML);
}
function updateMenuLabel() {
  if (!menuButton) return;
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-label', currentLanguage === 'en'
    ? (isOpen ? 'Close navigation menu' : 'Open navigation menu')
    : (isOpen ? '关闭导航菜单' : '打开导航菜单'));
}

function syncProjectDetailLinks() {
  document.querySelectorAll('.project-detail-link[data-project-id]').forEach((link) => {
    const id = link.dataset.projectId;
    link.setAttribute('href', `/project.html?project=${encodeURIComponent(id)}&lang=${currentLanguage}`);
  });
}

function updateProjectCardLabels() {
  document.querySelectorAll('.project-card').forEach((card) => {
    card.tabIndex = 0;
    card.setAttribute('role', 'group');
    const title = card.querySelector('h3')?.childNodes[0]?.textContent.trim() || '';
    card.setAttribute('aria-label', currentLanguage === 'en' ? `Open ${title} project details` : `查看${title}项目介绍`);
  });
}

function applyLanguage(language, persist = false) {
  currentLanguage = language === 'en' ? 'en' : 'zh';
  document.documentElement.lang = currentLanguage === 'en' ? 'en' : 'zh-CN';

  for (const [selector, englishHTML, chineseHTML] of copy) {
    const element = document.querySelector(selector);
    if (!element) continue;
    const translated = currentLanguage === 'en' ? englishHTML : chineseHTML;
    element.innerHTML = translated ?? originalHTML.get(element) ?? element.innerHTML;
  }

  for (const [selector, attribute, chineseValue, englishValue] of attributeCopy) {
    const element = document.querySelector(selector);
    if (element) element.setAttribute(attribute, currentLanguage === 'en' ? englishValue : chineseValue);
  }

  const isEnglish = currentLanguage === 'en';
  document.title = isEnglish ? 'ody-cai — Developer Portfolio' : 'ody-cai — 开发者作品集';
  document.querySelector('meta[name="description"]')?.setAttribute('content', isEnglish
    ? 'Developer portfolio of ody-cai, featuring six public GitHub projects across education, productivity, developer tools, and social good.'
    : 'ody-cai 的开发者作品集，展示六个公开 GitHub 项目及真实仓库链接。');
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', isEnglish
    ? 'Six public projects spanning education, productivity, developer tools, and social good.'
    : '来自 GitHub 公开仓库的六个项目：升学数据、开发工具、效率应用与公益服务。');

  if (languageButton) {
    languageButton.textContent = isEnglish ? '简体中文' : 'EN';
    languageButton.setAttribute('aria-label', isEnglish ? '切换到简体中文' : 'Switch language to English');
    languageButton.setAttribute('aria-pressed', String(isEnglish));
  }
  updateMenuLabel();
  syncProjectDetailLinks();
  updateProjectCardLabels();
  if (persist) {
    try { localStorage.setItem('odyfolio-language', currentLanguage); } catch { /* Storage may be unavailable. */ }
    const currentUrl = new URL(window.location.href);
    if (currentUrl.searchParams.has('lang')) {
      currentUrl.searchParams.set('lang', currentLanguage);
      window.history.replaceState(null, '', currentUrl);
    }
  }
}

function closeMenu() {
  siteNav?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  updateMenuLabel();
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  siteNav?.classList.toggle('open', !isOpen);
  updateMenuLabel();
});

siteNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
languageButton?.addEventListener('click', () => {
  applyLanguage(currentLanguage === 'zh' ? 'en' : 'zh', true);
  closeMenu();
});

document.querySelectorAll('.filter-button').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('.project-card').forEach((card) => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !visible);
      card.setAttribute('aria-hidden', String(!visible));
    });
  });
});

document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.target.closest('a, button, input, select, textarea, [contenteditable="true"]')) return;
    const detailLink = card.querySelector('.project-preview.project-detail-link');
    if (detailLink) window.location.href = detailLink.href;
  });
  card.addEventListener('keydown', (event) => {
    if (event.target !== card || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    const detailLink = card.querySelector('.project-preview.project-detail-link');
    if (detailLink) window.location.href = detailLink.href;
  });
});

let currentLanguage = 'zh';
const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
if (requestedLanguage === 'en' || requestedLanguage === 'zh') currentLanguage = requestedLanguage;
else {
  try {
    if (localStorage.getItem('odyfolio-language') === 'en') currentLanguage = 'en';
  } catch { /* Default to Chinese if storage is unavailable. */ }
}
applyLanguage(currentLanguage);

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const stickyHeader = document.querySelector('.site-header');
const updateStickyHeader = () => {
  stickyHeader?.classList.toggle('is-scrolled', window.scrollY > 8);
};
window.addEventListener('scroll', updateStickyHeader, { passive: true });
updateStickyHeader();
