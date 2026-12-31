#!/bin/bash
set -e
cd "$(dirname "$0")"
npx esbuild src/main.js --bundle --minify --format=esm --target=es2020 --outfile=ballpuan.js --log-level=error
ls -la ballpuan.js
