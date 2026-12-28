#!/bin/sh
set -eu
cd "$(dirname "$0")"

source=Newbie012/review-engine
version=$(grep -hi "$source/" .github/workflows/*.yml | sed 's/.*@//' | sort -u)

if ! echo "$version" | tr '\n' ' ' | grep -qxE '[0-9a-f]{40} '; then
  echo "The workflows have to use one version of $source, as a full commit." >&2
  exit 1
fi

rm -rf engine
curl -fsSL "https://codeload.github.com/$source/tar.gz/$version" -o engine.tar.gz
tar -xzf engine.tar.gz --strip-components=1 "review-engine-$version/engine"
rm engine.tar.gz
pnpm -C engine install --frozen-lockfile
