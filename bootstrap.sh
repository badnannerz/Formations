#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git -C "$tmp" init -q
git -C "$tmp" remote add origin https://github.com/badnannerz/Rooted.git
git -C "$tmp" fetch --depth=1 origin 2806547cb923a5bf852f67fcad4eb6461ee3f9e0
git -C "$tmp" checkout --detach FETCH_HEAD
(cd "$tmp" && python3 build366.py dist rooted.zip)
python3 "$root/build.py" "$tmp/rooted.zip" "$root/web"
echo "fe0b81cfae68c26c73637857c4369a75fd7d7aab4d96459489209caab5b41b2b  $root/web/index.html" | sha256sum -c -
