# Deployment Notes

## 发布到 huiiiisuuu.me

当前线上站点由 Caddy 托管。用已配置好 SSH 的 Mac 在仓库根目录执行以下命令即可更新。

```bash
bash deploy/publish.sh
```

脚本会把当前工作区（包括尚未提交的修改）构建为 `https://huiiiisuuu.me` 的静态文件，通过 SSH 上传到 `/srv/huiiiisuuu.me/releases/` 下的新目录，解包成功后切换 `current` 软链接。动态查询接口 `/api/markdown` 不适用于静态站点，发布时已排除。日常更新无需重启 Caddy。

- 主域名使用一条 `@` A 记录。其他小站可各自配置子域名和独立站点目录。
- 服务器的 `/etc/caddy/Caddyfile` 导入 `sites-enabled/*.caddy`。博客对应的配置保存在 `deploy/huiiiisuuu.me.caddy`，由 Caddy 自动申请和续期 HTTPS 证书。
- 回滚时，先通过 `ssh huiiiisuuu.me` 登录，进入 `/srv/huiiiisuuu.me`，用 `ls -lt releases/` 和 `readlink current` 核对版本。对选好的版本执行 `ln -s releases/<版本目录> rollback && mv -Tf rollback current`。旧版本会保留在服务器上。

## Docker Compose 备选部署

项目也支持通过 Node/pnpm 多阶段构建生成 `dist/`，由 Nginx 容器提供静态文件。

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

当前部署不引入数据库、后端、搜索、统计或自托管评论系统。
