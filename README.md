# yamyeed.github.io

**Megan (`@yamyeed`) 开源项目目录 / Open Source Project Index**

🌐 **Live Site**: [https://yamyeed.github.io](https://yamyeed.github.io)
💼 **Portfolio & CV / 作品集与简历**: [https://my-portfolio.megai.top](https://my-portfolio.megai.top)

---

这是一个面向开源仓库的轻量静态导航页，收录我在 **AI Agent / MCP 工程**、**Claude Code Skills** 与 **本地优先效率工具** 方向的公开项目、在线 Demo 与对应交付案例入口。

A lightweight static index of Megan's open-source repositories, live demos, and engineering case studies across AI Agent / MCP harnesses, Claude Code Skills, and local-first tools.

## 结构说明 / Overview

- 初始 HTML 已包含项目标题、卡片和链接，关闭 JavaScript 也能浏览全部项目；
- 支持中英文双语切换、深浅色主题切换与项目分类筛选；
- 项目元数据统一由 [`projects.json`](projects.json) 驱动。

## 更新项目 / Update projects

修改 `projects.json` 后执行 `node prerender.mjs`，将更新后的 `index.html` 与数据一起提交。预渲染只用 Node.js 内置模块。浏览器直接读取页面中的卡片，切换语言和筛选项目都无需再请求 JSON。

After editing `projects.json`, run `node prerender.mjs` and commit both the source data and the generated `index.html`. No package installation is required.

## 本地预览 / Local Preview

```bash
python3 -m http.server 8000
```

## License

[MIT](LICENSE)
