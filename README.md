# 极简现代个人主页（AI Agent 开发者 · 在校学生版）

一套零构建依赖、可直接部署到 **GitHub Pages** 的极简现代个人网站模板，专为定位 **AI Agent 开发** 的在校学生设计。

## 特性一览

- **极简现代审美**：克制的黑白灰配色体系、清晰排版与留白、原生支持浅色 / 深色模式切换。
- **数据与界面分离**：几乎所有个人信息都在 `config.js` 中统一维护，修改名字、学校、项目、文章和社媒链接只需改一个文件。
- **贴合 AI Agent 开发者 IP**：内置「NOW 当前专注卡片」「分类筛选项目集」「Agent 能力矩阵」「思考与工程笔记」和「经历时间线」。
- **零构建直接上线**：纯静态 HTML + CSS + JS，双击 `index.html` 即可本地预览，推到 GitHub Pages 即可免费上线。

---

## 快速自定义（3 分钟完成）

1. 打开 `config.js`，按注释替换以下内容：
   - `profile`：你的名字、一句话定位、简介、邮箱、GitHub 用户名。
   - `nowCard`：当前正在做的项目、研究方向、学校专业和实习/合作意向。
   - `projects`：替换成你自己的 4~6 个代表性 AI Agent 项目及仓库/Demo 链接。
   - `writings`：替换成你的掘金、知乎、博客或 GitHub 笔记链接。
   - `about` & `socials`：填写你的学校经历与社媒主页。
2. 如果你希望项目卡片自动显示 GitHub 实时 Star 数：
   - 在 `config.js` 中将 `enableLiveGitHubStars` 改为 `true`，并为每个项目填写 `repo: "你的用户名/仓库名"`。

---

## 免费部署到 GitHub Pages

1. 登录 GitHub，点击右上角 **New repository**。
2. 仓库名填写为 **`你的GitHub用户名.github.io`**（必须完全一致），权限选择 **Public**。
3. 将本文件夹内的文件推送到该仓库的 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "feat: init minimalist AI Agent personal site"
   git branch -M main
   git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
   git push -u origin main
   ```
4. 打开仓库的 **Settings → Pages**，确认 Source 为 `Deploy from a branch`，Branch 选择 `main` / `/(root)`，保存。
5. 等待 1~2 分钟，访问 `https://你的用户名.github.io` 即可看到你的个人主页！

> **个人 IP 联动建议**：上线后，记得把这个网址填到你的 GitHub Profile 简介（Website 字段）、简历顶部以及小红书/掘金/X 主页简介里，形成统一的名片入口。
