#!/bin/bash
set -e
cd "$(dirname "$0")"
npx esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=khapchon.js --log-level=error
ls -la khapchon.js
