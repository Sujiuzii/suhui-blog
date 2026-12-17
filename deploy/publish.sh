#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

export PUBLIC_SITE_URL=https://huiiiisuuu.me
pnpm build
grep -Fq "$PUBLIC_SITE_URL/sitemap-index.xml" dist/robots.txt
test -s dist/index.html
test -s dist/404.html

# The query-based Markdown endpoint cannot serve requests in a static build.
COPYFILE_DISABLE=1 tar --no-xattrs -C dist --exclude='./api/markdown' --exclude='.DS_Store' -cf - . |
  ssh -T -o StrictHostKeyChecking=yes -o UpdateHostKeys=no huiiiisuuu.me '
    set -eu
    umask 022
    base=/srv/huiiiisuuu.me
    mkdir -p "$base/releases"
    release=$(mktemp -d "$base/releases/$(date -u +%Y%m%dT%H%M%SZ).XXXXXX")
    tar -xf - --no-same-owner -C "$release"
    test -s "$release/index.html"
    test -s "$release/404.html"
    chmod -R a+rX "$release"
    ln -s "$release" "$release.next"
    mv -Tf "$release.next" "$base/current"
    echo "Published $release"
  '
