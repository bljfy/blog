# kelvin li 's blog

面向计算机专业学习记录的 Astro 技术博客，整体遵循极简主义：少即是多，内容优先。

## 一键工作流

```bash
npm install
npm run dev
npm run verify
```

## 脚本

- `npm run dev`：本地开发。
- `npm run check`：Astro 类型与内容检查。
- `npm run build`：生产构建。
- `npm run preview`：本地预览构建结果。
- `npm run verify`：一键执行检查与构建。
- `npm run deploy:preview`：使用 Vercel CLI 部署预览版本。
- `npm run deploy:prod`：使用 Vercel CLI 部署生产版本。

## 部署

创建 GitHub 仓库 `bljfy/li_blog`，推送 `main`，然后在 Vercel 中导入该仓库。
Vercel 项目名建议为 `li-blog`，构建命令为 `npm run build`，输出目录为 `dist`。
