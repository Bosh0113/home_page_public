# 个人主页（Astro 静态站）

英文在 `/`，中文在 `/zh/`，日文在 `/ja/`。push 到 `main` 后由 `.github/workflows/deploy.yml` 自动部署到 GitHub Pages。

## 修改内容

所有文字都在 `src/data/` 下的 JSON 文件里，每条内容的三种语言写在一起（`en` / `zh` / `ja`）：

| 文件 | 内容 |
| --- | --- |
| `profile.json` | 首页：职位、联系方式、链接、工作经历、教育背景、技能、爱好 |
| `research.json` | 当前研究、论文（`publications`，新的加在最前面）、学会发表、项目、学位论文 |
| `achievements.json` | 获奖、证书 |
| `activities.json` | 学术活动（`"show": false` 可隐藏某条）、志愿/社团/体育等 |
| `ui.json` | 导航和各栏目标题 |

论文和学会发表只有一份（英文），三种语言共用。

## 图片

放在 `src/assets/img/<文件夹>/1.jpg, 2.jpg …`，构建时会自动压缩成 WebP。
例如新学术活动的图片放到 `src/assets/img/reference/19/`，再在 `activities.json` 里加一条 `"images": "reference/19"`。

## 本地预览

```powershell

npm install
npm run dev
```

打开 http://localhost:4321 。
