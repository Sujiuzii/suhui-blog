# suhui-blog

基于 Astro Whisper 主题个性化的个人博客。当前阶段保持 Astro 静态站点思路，用于本地开发、写作和微调，不包含后端、数据库、自托管评论系统、搜索或统计。

Theme: [Astro Whisper by JustSteveKing](https://github.com/JustSteveKing/astro-whisper).  
上游主题许可证信息请以原仓库为准；本项目保留对 Astro Whisper / JustSteveKing 的 attribution。

## 本地开发

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

`pnpm dev` 默认在 `http://localhost:4321` 本地预览。

生产构建时建议设置站点 URL，用于 canonical、sitemap、RSS 和 Open Graph：

```bash
PUBLIC_SITE_URL="https://你的真实域名" pnpm build
```

## Docker Compose 部署

服务器上首次部署：

```bash
git clone git@github.com:Sujiuzii/suhui-blog.git
cd suhui-blog
cp .env.example .env
```

编辑 `.env`，至少把 `PUBLIC_SITE_URL` 改成真实域名，例如 `https://blog.example.com`。如果前面有 Caddy、Traefik 或 Nginx Proxy Manager，推荐保持默认的本机绑定：

```env
BLOG_HTTP_BIND=127.0.0.1
BLOG_HTTP_PORT=8080
```

启动：

```bash
docker compose up -d --build
```

更新：

```bash
git pull
docker compose up -d --build
```

容器内只运行 Nginx，服务 Astro 构建后的静态 `dist/`，不需要数据库或后端。反向代理上游地址默认是 `http://127.0.0.1:8080`。

## 常用编辑位置

- 个人资料：`src/data/profile.ts`
- 酒单文章：`src/content/drinks/`
- 友链数据：`src/data/friends.ts`
- 评论配置：`src/config/comments.ts`
- 站点配置：`src/config/site.ts`
- 页面配置：`src/config/page.ts`
- 页面内容：`src/pages/`
- 博客文章：`src/content/blog/`
- 样式微调：`src/styles/main.css`
- Docker Compose 部署：`Dockerfile`、`compose.yaml`、`.env.example`、`deploy/nginx/default.conf`
- 部署说明：`DEPLOYMENT_NOTES.md`

## 如何新增文章

在 `src/content/blog/` 下新建 Markdown 文件，例如：

```md
---
title: '文章标题'
description: '文章摘要'
pubDate: '2026-05-25'
category: 'Linux'
tags: ['linux', 'nix']
---

正文内容。
```

当前 content collection 要求 `title`、`description`、`pubDate` 字段；`category` 和 `tags` 建议保留，方便分类页和标签页生成。

## 如何新增酒单条目

酒单模块使用 Astro content collection。新增一杯酒时，在 `src/content/drinks/` 下新建 Markdown 文件，例如：

```md
---
title: '酒名'
description: '一句话描述这杯酒。'
pubDate: '2026-05-27'
bar: '酒吧名'
location: '城市'
countryOrRegion: '国家或地区'
image: '/drinks/example.jpg'
baseSpirits:
  - 'Gin'
ingredients:
  - name: 'Gin'
    amount: '45 ml'
  - name: 'Lemon juice'
    amount: '20 ml'
method:
  - '加冰摇和。'
  - '过滤入杯，加入装饰。'
flavorNotes: '酸甜、草本、清爽。'
bartenderConversation:
  - '记录和酒保的一句有趣对话。'
tags:
  - cocktail
status: draft
draft: false
---

## 酒吧故事

这里写当晚的氛围、故事、菜单背景、和酒保的对话等。
```

固定字段说明：

- `title`：酒名或酒吧菜单上的名称
- `description`：列表页和 SEO 用的一句话摘要
- `pubDate`：记录日期或发布日期
- `bar` / `location` / `countryOrRegion`：酒吧、城市、国家或地区
- `image`：可选，建议把图片放在 `public/drinks/` 后填写 `/drinks/xxx.jpg`
- `baseSpirits` / `ingredients` / `method`：基酒、材料和调制步骤
- `flavorNotes`：风味记录
- `bartenderConversation`：可选，用于结构化展示和酒保的有趣对话
- `tags`：例如 `cocktail`、`travel`、`bar`
- `status`：未完成先用 `draft`，确认可展示后改成 `published`
- 正文：写酒吧故事、额外记录、复现想法等长文本

## 评论与留言板

当前评论和留言板使用 giscus，也就是 GitHub Discussions。文章页底部会显示评论区，`/guestbook` 页面作为留言板。

配置步骤：

1. 创建或选择一个公开 GitHub 仓库；当前配置使用 `Sujiuzii/giscus-discussions`
2. 在该仓库开启 GitHub Discussions
3. 安装 giscus GitHub App，并授权到评论仓库
4. 打开 `https://giscus.app` 生成 `repoId` 和 `categoryId`
5. 把生成的配置填入 `src/config/comments.ts`

访客需要 GitHub 账号才能评论。后续如果想完全自托管，可以再考虑 Artalk 或 Waline；当前项目不启用这些方案，也不引入后端或数据库。

## 如何替换个人资料

优先修改 `src/data/profile.ts`：

- `name` / `nickname`
- `institution` / `department`
- `email`
- `description` / `heroSubtitle`
- `links.github` / `links.douban`
- `systems` / `languages` / `interests`
- `details`

`src/config/site.ts` 会从这个数据文件派生站点标题、描述、作者和社交链接。页面中确实需要展示个人信息时，也尽量从 `profile` 导入。

## 主题与样式

主题保留 Whisper 的极简、Catppuccin Latte/Mocha、暗色模式、响应式和可访问性基础。中文阅读相关的字体 fallback、正文行高和段落间距在 `src/styles/main.css` 中调整。

如果之后想换 accent color，优先看 `src/styles/main.css` 里的 semantic color mappings 注释。
