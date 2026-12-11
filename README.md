# yamyeed.github.io

Personal portfolio site for **Megan (`yamyeed`)**, hosted on GitHub Pages at **https://yamyeed.github.io**.

Zero build step, zero framework runtime — pure static HTML/CSS/JS driven by `projects.json`.

## 如何更新作品集 / How to Update

只需修改 [`projects.json`](projects.json) 并推送到 `main` 分支，GitHub Pages 会自动重新部署（通常 30 秒内生效）：

```bash
# 1. 编辑 projects.json 新增或修改项目条目
# 2. 推送到 main
git add projects.json
git commit -m "docs: add new project"
git push origin main
```

本地预览（可选）：

```bash
python3 -m http.server 8000
```

## License

[MIT](LICENSE)
