# Deployment Notes

当前项目是静态 Astro 站点。Docker Compose 部署方式是：Node/pnpm 多阶段构建生成 `dist/`，最终 Nginx 容器只服务静态文件。

## 本地静态构建

```bash
pnpm build
```

Astro 会输出静态文件到 `dist/`。部署时可以只把 `dist/` 作为静态站点发布。

正式部署前需要把站点域名传给构建过程，否则 sitemap、robots、RSS 和 canonical URL 会使用本地开发地址：

```bash
PUBLIC_SITE_URL="https://你的真实域名" pnpm build
```

## 服务器首次部署

```bash
git clone git@github.com:Sujiuzii/suhui-blog.git
cd suhui-blog
cp .env.example .env
```

编辑 `.env`：

```env
PUBLIC_SITE_URL=https://你的真实域名
BLOG_HTTP_BIND=127.0.0.1
BLOG_HTTP_PORT=8080
```

启动：

```bash
docker compose up -d --build
```

检查：

```bash
docker compose ps
docker compose logs -f blog
curl -I http://127.0.0.1:8080/
```

## 更新部署

```bash
git pull
docker compose up -d --build
docker compose ps
```

`PUBLIC_SITE_URL` 是构建参数。修改域名后必须重新 `docker compose up -d --build`，否则 canonical、RSS、sitemap、OG URL 仍会保留旧值。

## 反向代理

默认 Compose 配置只把容器暴露到服务器本机：

```text
127.0.0.1:8080 -> container:80
```

推荐在服务器上用 Caddy、Traefik 或 Nginx Proxy Manager 负责域名、HTTPS 和证书，然后把上游指向：

```text
http://127.0.0.1:8080
```

如果暂时不接反向代理、需要直接暴露端口，可以在 `.env` 中改成：

```env
BLOG_HTTP_BIND=0.0.0.0
BLOG_HTTP_PORT=80
```

这种方式需要服务器防火墙和 HTTPS 方案另行处理。

## 文件说明

- `Dockerfile`：多阶段构建；第一阶段用 Node/pnpm 构建 Astro，第二阶段用 Nginx serve `dist/`。
- `compose.yaml`：本机绑定端口、重启策略和健康检查。
- `.env.example`：服务器 `.env` 模板。
- `deploy/nginx/default.conf`：静态站点 Nginx 配置、缓存头、gzip 和 404。
- `.dockerignore`：避免把 `node_modules/`、`dist/`、`.git/` 等本地文件打入镜像上下文。

## 部署前待确认

- 域名
- HTTPS 方案
- 反向代理方式
- 是否要把 `BLOG_HTTP_BIND` 保持为 `127.0.0.1`
- giscus 评论仓库是否允许目标域名访问
- RSS、搜索、评论、统计等功能边界

当前部署不引入数据库、后端、搜索、统计或自托管评论系统。
