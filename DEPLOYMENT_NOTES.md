# Deployment Notes

当前阶段只做本地开发和静态构建，不做线上部署。

## 当前构建方式

```bash
pnpm build
```

Astro 会输出静态文件到 `dist/`。部署时可以只把 `dist/` 作为静态站点发布。

正式部署前需要把站点域名传给构建过程，否则 sitemap、robots、RSS 和 canonical URL 会使用本地开发地址：

```bash
PUBLIC_SITE_URL="https://你的真实域名" pnpm build
```

## 未来可选方案

1. 多阶段 Dockerfile：Node/pnpm 阶段构建，Nginx 或 Caddy 阶段 serve `dist/`。
2. Docker Compose：接入已有反向代理，例如 Caddy、Traefik 或 Nginx Proxy Manager。
3. 服务器只挂载静态文件：本地或 CI 构建后同步 `dist/` 到服务器静态目录。

## 部署前待确认

- 域名
- HTTPS 方案
- 反向代理方式
- RSS、搜索、评论、统计等功能边界

本轮不引入数据库，也不创建复杂 Dockerfile。
