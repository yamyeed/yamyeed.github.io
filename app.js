(() => {
  // Embedded browsers can block storage. Controls still work for this visit.
  function preference(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch { /* optional persistence */ }
  }

  const lang = new URLSearchParams(location.search).get("lang");
  const state = {
    lang: ["zh", "en"].includes(lang) ? lang : preference("portfolio_lang") || "zh",
    theme: preference("portfolio_theme") || "light",
    category: "all",
  };

  const I18N = {
    zh: {
      eyebrow: "OPEN SOURCE PORTFOLIO",
      reposLabel: "精选开源项目",
      focusLabel: "核心方向",
      licenseLabel: "开源协议",
      all: "全部",
      agent: "AI Agent & MCP",
      skills: "Claude Skills",
      tools: "本地效率工具",
      portfolioNav: "AI 产品作品集 ↗",
      portfolioUrl: "https://my-portfolio.megai.top/",
      count: (n) => `显示 ${n} 个项目`,
      footer: "Megan · 开源项目目录",
      source: "页面源码 ↗",
    },
    en: {
      eyebrow: "OPEN SOURCE PORTFOLIO",
      reposLabel: "Public Projects",
      focusLabel: "Focus Areas",
      licenseLabel: "Open Source",
      all: "All",
      agent: "AI Agent & MCP",
      skills: "Claude Skills",
      tools: "Local Tools",
      portfolioNav: "AI Product Portfolio ↗",
      portfolioUrl: "https://my-portfolio.megai.top/en/",
      count: (n) => `Showing ${n} projects`,
      footer: "Megan · Open-source projects",
      source: "Site Source ↗",
    },
  };

  const cards = [...document.querySelectorAll("#projects-grid .card")];
  const localized = [...document.querySelectorAll("[data-en]")].map(node => ({
    node, zh: node.textContent, zhHref: node.getAttribute("href"),
  }));

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    preference("portfolio_theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function render() {
    const t = I18N[state.lang];
    const english = state.lang === "en";
    for (const { node, zh, zhHref } of localized) {
      const text = english ? node.dataset.en : zh;
      if (node.textContent !== text) node.textContent = text;
      if (node.dataset.enHref) node.href = english ? node.dataset.enHref : zhHref;
    }

    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.getElementById("lang-toggle").textContent = state.lang === "zh" ? "EN" : "中文";
    const agent = document.getElementById("agent-link");
    agent.href = state.lang === "zh" ? "https://portfolio-vip.megai.top/" : "https://portfolio-vip.megai.top/en/?lang=en";
    agent.textContent = state.lang === "zh" ? "Agent 开发作品集 ↗" : "Agent Engineering ↗";
    const delivery = document.getElementById("delivery-link");
    delivery.href = state.lang === "zh" ? "https://myportfolio.megai.top/" : "https://myportfolio.megai.top/en/?lang=en";
    delivery.textContent = state.lang === "zh" ? "AI 交付作品集 ↗" : "AI Delivery Portfolio ↗";
    document.title = state.lang === "zh" ? "Megan · 语音交互与 Agent 开源目录" : "Megan · Speech and AI Agent Projects";
    const portfolioNav = document.getElementById("portfolio-nav-link");
    if (portfolioNav) {
      portfolioNav.textContent = t.portfolioNav;
      portfolioNav.href = t.portfolioUrl;
    }
    document.getElementById("hero-eyebrow").textContent = t.eyebrow;
    document.getElementById("metric-repos-label").textContent = t.reposLabel;
    document.getElementById("metric-focus-label").textContent = t.focusLabel;
    document.getElementById("metric-license-label").textContent = t.licenseLabel;

    document.getElementById("filter-all").textContent = t.all;
    document.getElementById("filter-agent").textContent = t.agent;
    document.getElementById("filter-skills").textContent = t.skills;
    document.getElementById("filter-tools").textContent = t.tools;
    document.getElementById("footer-note").textContent = t.footer;
    document.getElementById("footer-source").textContent = t.source;

    updateFilter();
  }

  function updateFilter() {
    for (const card of cards) {
      card.hidden = state.category !== "all" && card.dataset.category !== state.category;
    }
    for (const pill of document.querySelectorAll(".pill")) {
      const selected = pill.dataset.category === state.category;
      pill.classList.toggle("active", selected);
      pill.setAttribute("aria-pressed", String(selected));
    }
    const visible = cards.filter(card => !card.hidden).length;
    document.getElementById("result-count").textContent = I18N[state.lang].count(visible);
  }

  function init() {
    applyTheme(state.theme);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      state.lang = state.lang === "zh" ? "en" : "zh";
      history.replaceState(null, "", "?lang=" + state.lang);
      preference("portfolio_lang", state.lang);
      render();
    });

    for (const pill of document.querySelectorAll(".pill")) {
      pill.addEventListener("click", () => {
        state.category = pill.dataset.category || "all";
        updateFilter();
      });
    }

    render();
  }

  init();
})();
