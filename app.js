(() => {
  const lang = new URLSearchParams(location.search).get("lang");
  const state = {
    lang: ["zh", "en"].includes(lang) ? lang : localStorage.getItem("portfolio_lang") || "zh",
    theme: localStorage.getItem("portfolio_theme") || "light",
    category: "all",
    data: null,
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
      featured: "Pinned",
      portfolioNav: "AI 产品作品集 ↗",
      portfolioUrl: "https://my-portfolio.megai.top/",
      repoBtn: "GitHub 仓库 ↗",
      demoBtn: "在线 Demo ↗",
      caseStudyBtn: "案例与验证 ↗",
      count: (n) => `显示 ${n} 个项目`,
      footer: "Megan · 开源项目目录",
      source: "页面源码 ↗",
      loadError: "项目清单加载失败，请稍后刷新重试。",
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
      featured: "Pinned",
      portfolioNav: "AI Product Portfolio ↗",
      portfolioUrl: "https://my-portfolio.megai.top/en/",
      repoBtn: "Repository ↗",
      demoBtn: "Live Demo ↗",
      caseStudyBtn: "Case Study & Evidence ↗",
      count: (n) => `Showing ${n} projects`,
      footer: "Megan · Open-source projects",
      source: "Site Source ↗",
      loadError: "Failed to load projects.json. Please refresh.",
    },
  };

  const CATEGORY_LABELS = {
    zh: { agent: "AI Agent & MCP", skills: "Claude Skill", tools: "本地工具" },
    en: { agent: "AI Agent & MCP", skills: "Claude Skill", tools: "Local Tool" },
  };

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function render() {
    if (!state.data) return;
    const t = I18N[state.lang];
    const { profile, projects } = state.data;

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
    document.getElementById("hero-tagline").textContent = profile.tagline[state.lang];
    document.getElementById("hero-bio").textContent = profile.bio[state.lang];
    document.getElementById("metric-repos").textContent = String(projects.length);
    document.getElementById("metric-repos-label").textContent = t.reposLabel;
    document.getElementById("metric-focus-label").textContent = t.focusLabel;
    document.getElementById("metric-license-label").textContent = t.licenseLabel;

    document.getElementById("filter-all").textContent = t.all;
    document.getElementById("filter-agent").textContent = t.agent;
    document.getElementById("filter-skills").textContent = t.skills;
    document.getElementById("filter-tools").textContent = t.tools;
    document.getElementById("footer-note").textContent = t.footer;
    document.getElementById("footer-source").textContent = t.source;

    const visible = state.category === "all"
      ? projects
      : projects.filter((p) => p.category === state.category);

    document.getElementById("result-count").textContent = t.count(visible.length);

    const grid = document.getElementById("projects-grid");
    grid.replaceChildren();

    for (const item of visible) {
      const card = document.createElement("article");
      card.className = "card";

      const body = document.createElement("div");

      const top = document.createElement("div");
      top.className = "card-top";

      const catBadge = document.createElement("span");
      catBadge.className = "category-badge";
      catBadge.textContent = CATEGORY_LABELS[state.lang][item.category] || item.category;
      top.appendChild(catBadge);

      if (item.featured) {
        const feat = document.createElement("span");
        feat.className = "featured-badge";
        feat.textContent = t.featured;
        top.appendChild(feat);
      }

      const title = document.createElement("h2");
      title.className = "card-title";
      title.textContent = item.title[state.lang];

      const summary = document.createElement("p");
      summary.className = "card-summary";
      summary.textContent = item.summary[state.lang];

      const highlight = document.createElement("div");
      highlight.className = "card-highlight";
      highlight.textContent = item.highlight[state.lang];

      body.append(top, title, summary, highlight);

      const footer = document.createElement("div");

      const tagsWrap = document.createElement("div");
      tagsWrap.className = "card-tags";
      for (const tagText of item.tags) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = tagText;
        tagsWrap.appendChild(tag);
      }

      const actions = document.createElement("div");
      actions.className = "card-actions";

      const repoLink = document.createElement("a");
      repoLink.className = "card-link";
      repoLink.href = item.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      repoLink.textContent = t.repoBtn;
      actions.appendChild(repoLink);

      if (item.demoUrl) {
        const demoLink = document.createElement("a");
        demoLink.className = "card-link demo";
        demoLink.href = item.demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.textContent = t.demoBtn;
        actions.appendChild(demoLink);
      }

      if (item.caseStudyUrl && item.caseStudyUrl[state.lang]) {
        const caseLink = document.createElement("a");
        caseLink.className = "card-link case";
        caseLink.href = item.caseStudyUrl[state.lang];
        caseLink.target = "_blank";
        caseLink.rel = "noopener noreferrer";
        caseLink.textContent = t.caseStudyBtn;
        actions.appendChild(caseLink);
      }

      footer.append(tagsWrap, actions);
      card.append(body, footer);
      grid.appendChild(card);
    }
  }

  async function init() {
    applyTheme(state.theme);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      state.lang = state.lang === "zh" ? "en" : "zh";
      history.replaceState(null, "", "?lang=" + state.lang);
      localStorage.setItem("portfolio_lang", state.lang);
      render();
    });

    for (const pill of document.querySelectorAll(".pill")) {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".pill").forEach((el) => el.classList.remove("active"));
        pill.classList.add("active");
        state.category = pill.dataset.category || "all";
        render();
      });
    }

    try {
      const resp = await fetch("projects.json");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      state.data = await resp.json();
      render();
    } catch (err) {
      const grid = document.getElementById("projects-grid");
      const msg = document.createElement("p");
      msg.className = "card-summary";
      msg.textContent = I18N[state.lang].loadError;
      grid.replaceChildren(msg);
      console.error(err);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
