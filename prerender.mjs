import { readFileSync, writeFileSync } from "node:fs";

const { profile, projects } = JSON.parse(readFileSync(new URL("projects.json", import.meta.url), "utf8"));
const page = new URL("index.html", import.meta.url);
const categories = {
  agent: { zh: "AI Agent & MCP", en: "AI Agent & MCP" },
  skills: { zh: "Claude Skill", en: "Claude Skill" },
  tools: { zh: "本地工具", en: "Local Tool" },
};

function escape(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function bilingual({ zh, en }) {
  return `data-en="${escape(en)}">${escape(zh)}`;
}

function href(value) {
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error("Expected an HTTPS URL: " + value);
  return escape(url.href);
}

function link(css, url, zh, en) {
  const target = typeof url === "string"
    ? `href="${href(url)}"`
    : `href="${href(url.zh)}" data-en-href="${href(url.en)}"`;
  return `<a class="${css}" ${target} target="_blank" rel="noopener noreferrer" ${bilingual({ zh, en })}</a>`;
}

function card(item) {
  const actions = [link("card-link", item.repoUrl, "GitHub 仓库 ↗", "Repository ↗")];
  if (item.demoUrl) actions.push(link("card-link demo", item.demoUrl, "在线 Demo ↗", "Live Demo ↗"));
  if (item.caseStudyUrl) actions.push(link("card-link case", item.caseStudyUrl, "案例与验证 ↗", "Case Study & Evidence ↗"));

  return `      <article class="card" data-category="${escape(item.category)}">
        <div>
          <div class="card-top">
            <span class="category-badge" ${bilingual(categories[item.category])}</span>${item.featured ? '<span class="featured-badge">Pinned</span>' : ""}
          </div>
          <h2 class="card-title" ${bilingual(item.title)}</h2>
          <p class="card-summary" ${bilingual(item.summary)}</p>
          <div class="card-highlight" ${bilingual(item.highlight)}</div>
        </div>
        <div>
          <div class="card-tags">${item.tags.map(tag => `<span class="tag">${escape(tag)}</span>`).join("")}</div>
          <div class="card-actions">${actions.join("")}</div>
        </div>
      </article>`;
}

if (!projects.length) throw new Error("The catalog cannot be empty");
const source = readFileSync(page, "utf8");
const result = source
  .replace(/id="hero-tagline"[^>]*>.*?<\/p>/, () => `id="hero-tagline" ${bilingual(profile.tagline)}</p>`)
  .replace(/id="hero-bio"[^>]*>.*?<\/p>/, () => `id="hero-bio" ${bilingual(profile.bio)}</p>`)
  .replace(/id="metric-repos">.*?<\/span>/, `id="metric-repos">${projects.length}</span>`)
  .replace(/id="result-count">.*?<\/span>/, `id="result-count">显示 ${projects.length} 个项目</span>`)
  .replace(/id="projects-grid"[^>]*>[\s\S]*?<\/section>/, () =>
    `id="projects-grid" aria-live="polite">\n${projects.map(card).join("\n")}\n    </section>`);
if (result.match(/<article class="card"/g)?.length !== projects.length) {
  throw new Error("Check project grid markup");
}
if (result !== source) writeFileSync(page, result);
