#!/usr/bin/env bash
# Build the site and publish dist/ to the gh-pages branch (GitHub Pages).
set -euo pipefail
cd "$(dirname "$0")"

node build.mjs
echo "hejwesele.mazury.pl" > dist/CNAME

cd dist
rm -rf .git
git init -b gh-pages -q
git add -A
git commit -q -m "Deploy $(date +%Y-%m-%d_%H:%M)"
git push -f https://github.com/teambear-piotrzaworski/wedding-website.git gh-pages:gh-pages
rm -rf .git
echo "Deployed."
