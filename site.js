"use strict";

const copy = {
  en: {
    downloadsLabel: "Total GitHub downloads",
    readmeHeading: "Read the README before installing",
    readmeText: "Close MSFS 2024 and remove the old version. Read the included README and extract zzzzz-tao-hud-pmdg777 into Community. Double-click the optional TaoVision.exe to toggle startup. Full sync requires EnableDataBroadcast=1 in 777_Options.ini.",
    timeline: "Version history",
    currentVersion: "Current version",
    fixed: "Fixed",
    added: "Added",
    earlierZip: "Download archived ZIP",
    aircraftTitle: "Aircraft Add-ons",
    airportTitle: "Airport Scenery",
    aircraftPreview: "Coming soon: First Officer add-on",
    airportPreview: "Coming soon: Xi’an Xianyang (ZLXY)",
    comingSoon: "Coming soon",
    roadmap: "Roadmap",
    skip: "Skip to content",
    navigation: "Main navigation",
    language: "Language",
    home: "Home",
    aircraftNav: "Aircraft Addons",
    airportNav: "Airports",
    communityNav: "Community",
    communityTitle: "Community & contact",
    communityIntro: "Ask for help, share your flights, and keep up with new Tao Addons releases.",
    discordTitle: "Discord community",
    discordDetail: "Chat with other simmers, get installation help, and follow release announcements. Chinese and English are both welcome.",
    discordJoin: "Join Tao Addons on Discord",
    contactTitle: "Contact the project",
    contactDetail: "Use GitHub Issues for bug reports, feature ideas, and website feedback. For bugs, include the add-on and simulator versions and steps to reproduce.",
    contactAction: "Open GitHub Issues",
    contactPrivacy: "Issues are public. Remove personal details from screenshots and logs before posting.",
    heroTitle: "Make the sky",
    heroAccent: "your own.",
    heroDescription: "Explore aircraft add-ons and airport scenery for your next flight.",
    browse: "Browse add-ons",
    collections: "The collection",
    aircraftDescription: "Add-ons for your aircraft and flight deck.",
    airportDescription: "Airport scenery for your next destination.",
    allCollections: "All collections",
    releases: "Add-ons",
    loading: "Loading releases…",
    empty: "No releases yet",
    emptyDetail: "Downloads will appear here when add-ons are published.",
    error: "Couldn’t load releases",
    errorDetail: "Try loading the catalogue again.",
    retry: "Try again",
    download: "Download",
    screenshots: "In-sim screenshots",
    footer: "Independent add-ons for Microsoft Flight Simulator 2024."
  },
  zh: {
    downloadsLabel: "GitHub 累计下载量",
    readmeHeading: "安装前必须读完 README",
    readmeText: "退出 MSFS 2024，先移除旧版，再按 ZIP 内 README 将 zzzzz-tao-hud-pmdg777 放入 Community。TaoVision.exe 为可选增强，双击设置或取消自启。完整同步需在 777_Options.ini 设置 EnableDataBroadcast=1。",
    timeline: "版本时间线",
    currentVersion: "当前版本",
    fixed: "修正",
    added: "新增",
    earlierZip: "下载旧版 ZIP",
    aircraftTitle: "机上插件",
    airportTitle: "机场地景",
    aircraftPreview: "即将推出：副驾驶插件",
    airportPreview: "即将推出：西安咸阳（ZLXY）",
    comingSoon: "即将推出",
    roadmap: "后续计划",
    skip: "跳到主要内容",
    navigation: "主导航",
    language: "语言",
    home: "首页",
    aircraftNav: "机上插件",
    airportNav: "机场地景",
    communityNav: "社区交流",
    communityTitle: "交流与联系",
    communityIntro: "和其他飞友交流、寻求帮助，获取 Tao Addons 的最新发布消息。",
    discordTitle: "Discord 社区",
    discordDetail: "和飞友聊模拟飞行、交流安装问题，或查看版本公告。欢迎用中文或英文交流。",
    discordJoin: "加入 Tao Addons Discord",
    contactTitle: "联系项目",
    contactDetail: "通过 GitHub Issues 报告问题、提出插件建议或反馈网站体验。报告问题时，请附上插件版本、模拟器版本和复现步骤。",
    contactAction: "打开 GitHub Issues",
    contactPrivacy: "Issues 是公开的，发帖前请遮掉截图或日志中的个人信息。",
    heroTitle: "探索你的",
    heroAccent: "下一段航程",
    heroDescription: "浏览机上插件和机场地景，为下一次模拟飞行做好准备。",
    browse: "浏览插件",
    collections: "插件分类",
    aircraftDescription: "适用于飞机和驾驶舱的扩展插件。",
    airportDescription: "为你的下一站增添机场地景。",
    allCollections: "全部分类",
    releases: "插件列表",
    loading: "正在加载发布列表…",
    empty: "暂无发布",
    emptyDetail: "插件发布后，下载链接会显示在这里。",
    error: "无法加载发布列表",
    errorDetail: "请重新加载插件目录。",
    retry: "重试",
    download: "下载",
    screenshots: "实机截图",
    footer: "适用于 Microsoft Flight Simulator 2024 的独立插件。"
  }
};

const categories = new Map([
  ["aircraft", {
    "title": "aircraftTitle",
    "description": "aircraftDescription",
    "art": "aircraft",
    "previews": [
      {
        "label": "comingSoon",
        "code": "MSFS 2024",
        "title": {
          "en": "First Officer Add-on",
          "zh": "副驾驶插件"
        },
        "detail": {
          "en": "An upcoming add-on focused on the first officer’s side of the flight deck. Details and supported aircraft will be announced later.",
          "zh": "一款面向副驾驶席的新插件，功能与支持机型将在后续公布。"
        }
      },
      {
        "label": "roadmap",
        "code": "TAO HUD",
        "title": {
          "en": "Tao HUD: Updates & Future Aircraft",
          "zh": "Tao HUD：优化与机型扩展"
        },
        "detail": {
          "en": "We’ll keep refining the PMDG 777 version and plan to add support for the Boeing 757 and MD-11. We’ll consider the 767 if we find a well-made aircraft add-on suitable for integration.",
          "zh": "现有 PMDG 777 版将逐步优化，计划适配波音 757 和 MD-11。若有完成度高并适合接入的 767 机模，再考虑适配。"
        }
      }
    ]
  }],
  ["airports", {
    "title": "airportTitle",
    "description": "airportDescription",
    "art": "airport",
    "previews": [
      {
        "label": "comingSoon",
        "code": "ZLXY · MSFS 2024",
        "title": {
          "en": "Xi’an Xianyang International Airport",
          "zh": "西安咸阳国际机场"
        },
        "detail": {
          "en": "Upcoming ZLXY airport scenery for Microsoft Flight Simulator 2024. Release details will be shared here when ready.",
          "zh": "面向 Microsoft Flight Simulator 2024 的 ZLXY 机场地景。发布信息准备好后会在这里公布。"
        }
      }
    ]
  }]
]);

const categoryId = new URLSearchParams(window.location.search).get("category");
const category = categories.get(categoryId);
const documentTitle = "Tao Addons · Microsoft Flight Simulator 2024";
const languageButtons = document.querySelectorAll("[data-lang]");
const statusPanel = document.getElementById("catalog-status");
const releaseCount = document.getElementById("release-count");
const releaseList = document.getElementById("release-list");
const retryButton = document.getElementById("retry");

let language = getInitialLanguage();
let releases = [];
let catalogueStatus = "loading";
const downloadStats = new Map([
  ["tao-hud", {
    snapshot: "./hud-downloads-seed.json",
    ledger: "https://raw.githubusercontent.com/hutao888/tao-addons/hud-download-data/hud-downloads.json",
    api: "https://api.github.com/repos/hutao888/tao-addons",
    tags: /^tao-hud-v[\w.-]+$/i,
    zips: /^Tao-HUD-PMDG777-[\w.-]+\.zip$/i
  }]
]);
const downloadCounts = new Map();

function getInitialLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem("tao-addons-language");
    if (savedLanguage === "en" || savedLanguage === "zh") return savedLanguage;
  } catch {
    // The language switch still works when browser storage is unavailable.
  }
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

function translate() {
  const messages = copy[language];
  document.documentElement.lang = language === "zh" ? "zh-Hans" : "en";
  document.title = category ? messages[category.title] + " · Tao Addons" : documentTitle;

  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = messages[element.dataset.i18n];
  }

  for (const element of document.querySelectorAll("[data-i18n-label]")) {
    element.setAttribute("aria-label", messages[element.dataset.i18nLabel]);
  }

  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }

  if (category) {
    document.getElementById("catalog-title").textContent = messages[category.title];
    document.getElementById("catalog-description").textContent = messages[category.description];
    renderCatalogue();
  }
}

function showStatus(title, detail) {
  const heading = document.createElement("strong");
  heading.textContent = title;
  statusPanel.replaceChildren(heading);
  if (detail) {
    const paragraph = document.createElement("p");
    paragraph.textContent = detail;
    statusPanel.append(paragraph);
  }
  statusPanel.hidden = false;
}

function localizedText(values) {
  return values?.[language] || values?.en || values?.zh || "";
}

function downloadURL(value) {
  if (typeof value !== "string" || !value.trim()) throw new Error("Missing download URL");

  const url = new URL(value, window.location.href);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("Unsupported download URL");
  }
  return url;
}

function renderReleaseMedia(media) {
  if (!media?.cover || !Array.isArray(media.screenshots) || !media.screenshots.length) return null;
  if (!/^\.\/tao-hud-[a-z-]+\.png$/.test(media.cover.src)) return null;
  const wrap = document.createElement("div");
  wrap.className = "release-media";

  const addImage = (parent, picture, className) => {
    if (!/^\.\/tao-hud-[a-z-]+\.png$/.test(picture?.src)) return;
    const link = document.createElement("a");
    link.className = className;
    link.href = picture.src;
    const image = document.createElement("img");
    image.src = picture.src;
    image.alt = localizedText(picture.alt);
    image.loading = "lazy";
    image.decoding = "async";
    link.append(image);
    parent.append(link);
  };

  addImage(wrap, media.cover, "release-cover");
  const heading = document.createElement("h4");
  heading.textContent = copy[language].screenshots;
  const grid = document.createElement("div");
  grid.className = "release-gallery";
  for (const shot of media.screenshots) addImage(grid, shot, "release-shot");
  wrap.append(heading);
  if (media.caption) wrap.append(ui("p", localizedText(media.caption), "gallery-caption"));
  wrap.append(grid);
  return wrap;
}

function ui(tag, text, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text) e.textContent = text;
  return e;
}

function renderInstallNotice(release) {
  if (release.requiresPackagedReadme !== true) return null;
  const t = copy[language];
  const notice = ui("aside", "", "release-install");
  notice.append(ui("strong", t.readmeHeading), ui("p", t.readmeText));
  return notice;
}

function renderTimeline(release) {
  if (!Array.isArray(release.notes) || !release.notes.length) return null;
  const t = copy[language];
  const section = ui("section", "", "release-history");
  section.setAttribute("aria-label", t.timeline);
  const rail = ui("ol", "", "version-rail");
  [release, ...(release.history || [])].forEach((v, index) => {
    const row = ui("li"), details = ui("details"), summary = ui("summary");
    summary.append(ui("strong", v.version));
    const date = new Date(v.releaseDate + "T00:00:00Z");
    if (!Number.isNaN(date.valueOf())) {
      const label = new Intl.DateTimeFormat(document.documentElement.lang, {dateStyle:"medium", timeZone:"UTC"}).format(date);
      const time = ui("time", label, "version-date");
      time.dateTime = v.releaseDate;
      summary.append(time);
    }
    if (index === 0) {
      details.open = true;
      summary.append(ui("span", t.currentVersion, "version-current"));
    }
    details.append(summary);
    for (const group of ["fixed", "added"]) {
      const notes = (v.notes || []).filter(note => note.group === group);
      if (!notes.length) continue;
      const list = ui("ul");
      for (const note of notes) {
        const li = ui("li");
        li.append(ui("strong", localizedText(note.title)), ui("p", localizedText(note.detail)));
        list.append(li);
      }
      details.append(ui("h5", t[group], "version-group"), list);
    }
    if (index > 0 && v.downloadUrl) {
      const zip = ui("a", t.earlierZip, "back-link archive-download");
      zip.href = downloadURL(v.downloadUrl).href;
      details.append(zip);
    }
    row.append(details);
    rail.append(row);
  });
  section.append(ui("h4", t.timeline), rail);
  return section;
}

async function fetchDownloadData(url) {
  const response = await fetch(url, { credentials: "omit", signal: AbortSignal.timeout(5000), cache: "no-store" });
  if (!response.ok) throw Error("Download data unavailable");
  return response;
}

async function getHudDownloadTotal(project, sources) {
  const readLedger = async (url) => {
    const data = await (await fetchDownloadData(url)).json();
    if (data.project !== project || !Array.isArray(data.assets)) throw Error("Invalid download ledger");
    return data.assets;
  };
  const readPages = async (path) => {
    const items = [];
    let href = sources.api + path + "?per_page=100";
    while (href) {
      const page = await fetchDownloadData(href);
      const data = await page.json();
      if (!Array.isArray(data)) throw Error("Invalid release list");
      items.push(...data);
      href = /<([^>]+)>; rel="next"/.exec(page.headers.get("link") ?? "")?.[1];
      if (href && !href.startsWith(sources.api + "/")) throw Error("Invalid release page link");
    }
    return items;
  };
  const readLive = async () => {
    const releases = (await readPages("/releases")).filter(r => !r.draft && sources.tags.test(r.tag_name));
    return (await Promise.all(releases.map(r => Array.isArray(r.assets) && r.assets.length < 30 ?
      r.assets : readPages("/releases/" + r.id + "/assets")))).flat()
      .filter(a => a.state === "uploaded" && sources.zips.test(a.name));
  };
  const results = await Promise.allSettled([readLedger(sources.snapshot), readLedger(sources.ledger), readLive()]);
  const counts = downloadCounts.get(project).assets;
  for (const result of results) {
    if (result.status !== "fulfilled") continue;
    for (const { id, download_count: n } of result.value) {
      if (!Number.isSafeInteger(id) || id <= 0 || !Number.isSafeInteger(n) || n < 0) continue;
      counts.set(id, Math.max(counts.get(id) ?? 0, n));
    }
  }
  if (!counts.size) return null;
  const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
  return Number.isSafeInteger(total) ? total : null;
}

function renderCount(element, release) {
  const key = release.downloadStatsId;
  const sources = downloadStats.get(key);
  if (!sources) return;
  if (!downloadCounts.has(key)) {
    const state = { assets: new Map(), last: 0, busy: false, total: null };
    downloadCounts.set(key, state);
    state.paint = () => {
      if (state.total === null || !state.element.isConnected) return;
      state.element.textContent = copy[language].downloadsLabel + " · " +
        new Intl.NumberFormat(document.documentElement.lang).format(state.total);
      state.element.hidden = false;
    };
    state.refresh = async () => {
      if (document.hidden || state.busy || Date.now() - state.last < 8000) return;
      state.busy = true;
      state.last = Date.now();
      try {
        const n = await getHudDownloadTotal(key, sources);
        if (n !== null) state.total = n;
        state.paint();
      } finally {
        state.busy = false;
      }
    };
    setInterval(state.refresh, 90000);
    document.addEventListener("visibilitychange", state.refresh);
    window.addEventListener("pageshow", state.refresh);
    document.addEventListener("click", event => {
      const link = event.target.closest?.("a");
      if (!link || !link.href.startsWith("https://github.com/hutao888/tao-addons/releases/download/tao-hud-")) return;
      clearTimeout(state.timer);
      state.timer = setTimeout(state.refresh, 10000);
    });
  }
  const state = downloadCounts.get(key);
  state.element = element;
  state.paint();
  state.refresh();
}


function renderRelease(release) {
  const item = document.createElement("li");
  item.className = "release-item";
  const details = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = localizedText(release.name);
  const description = document.createElement("p");
  description.textContent = localizedText(release.description);

  const metadata = document.createElement("p");
  metadata.className = "release-meta";
  metadata.textContent = release.version;
  if (release.releaseDate) {
    const date = new Date(release.releaseDate + "T00:00:00Z");
    if (!Number.isNaN(date.valueOf())) {
      const formattedDate = new Intl.DateTimeFormat(document.documentElement.lang, {
        dateStyle: "medium",
        timeZone: "UTC"
      }).format(date);
      metadata.textContent += " · " + formattedDate;
    }
  }

  const download = document.createElement("a");
  download.className = "button primary";
  download.href = release.url.href;
  if (release.url.origin === window.location.origin) download.download = "";
  download.textContent = copy[language].download + (release.requiresPackagedReadme ? " " + release.version : "");
  download.setAttribute("aria-label", copy[language].download + " " + title.textContent);

  details.append(title);
  if (description.textContent) details.append(description);
  if (metadata.textContent) details.append(metadata);
  const actions = ui("div", "", "release-actions");
  const count = ui("small", "", "release-download-count");
  count.hidden = true;
  actions.append(download, count);
  if (release.downloadStatsId) renderCount(count, release);
  item.append(details, actions);
  const notice = renderInstallNotice(release);
  const timeline = renderTimeline(release);
  if (notice || timeline) item.classList.add("with-media");
  if (notice) item.append(notice);
  if (timeline) item.append(timeline);
  const media = renderReleaseMedia(release.media);
  if (media) {
    item.classList.add("with-media");
    item.append(media);
  }
  return item;
}

function renderPreview(preview) {
  const item = document.createElement("li");
  item.className = "release-item release-preview";
  const kicker = document.createElement("div");
  kicker.className = "preview-kicker";
  const state = document.createElement("span");
  state.className = "preview-badge";
  state.textContent = copy[language][preview.label];
  const code = document.createElement("span");
  code.className = "preview-code";
  code.textContent = preview.code;
  kicker.append(state, code);
  const title = document.createElement("h3");
  title.textContent = localizedText(preview.title);
  const details = document.createElement("p");
  details.textContent = localizedText(preview.detail);
  item.append(kicker, title, details);
  return item;
}

function renderCatalogue() {
  const messages = copy[language];
  retryButton.hidden = catalogueStatus !== "error";
  releaseCount.hidden = true;
  releaseList.replaceChildren();

  if (catalogueStatus === "loading") {
    showStatus(messages.loading);
  } else if (catalogueStatus === "error") {
    showStatus(messages.error, messages.errorDetail);
  } else if (releases.length === 0) {
    if (category.previews.length) statusPanel.hidden = true;
    else showStatus(messages.empty, messages.emptyDetail);
  } else {
    statusPanel.hidden = true;
    releaseCount.textContent = language === "zh"
      ? releases.length + " 项发布"
      : releases.length + (releases.length === 1 ? " release" : " releases");
    releaseCount.hidden = false;
    releaseList.replaceChildren(...releases.map(renderRelease));
  }

  releaseList.append(...category.previews.map(renderPreview));
}

async function loadReleases() {
  catalogueStatus = "loading";
  renderCatalogue();

  try {
    const response = await fetch("./addons.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("Catalogue request failed");
    const data = await response.json();
    if (!Array.isArray(data[categoryId])) throw new Error("Invalid catalogue category");

    releases = data[categoryId].map((release) => {
      if (!localizedText(release?.name)) throw new Error("Missing release name");
      return { ...release, url: downloadURL(release.downloadUrl) };
    });
    catalogueStatus = "ready";
  } catch {
    catalogueStatus = "error";
  }

  renderCatalogue();
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    language = button.dataset.lang;
    try {
      window.localStorage.setItem("tao-addons-language", language);
    } catch {
      // Browser settings may prevent saving language preferences.
    }
    translate();
  });
}

if (category) {
  document.getElementById("home-view").hidden = true;
  document.getElementById("catalog-view").hidden = false;

  const illustration = document.getElementById("catalog-illustration");
  illustration.src = "./assets/" + category.art + ".svg";
  illustration.classList.add(category.art + "-art");

  document.querySelector("[data-route='home']").removeAttribute("aria-current");
  document.querySelector("[data-route='" + categoryId + "']").setAttribute("aria-current", "page");
  retryButton.addEventListener("click", loadReleases);
  loadReleases();
}

translate();
