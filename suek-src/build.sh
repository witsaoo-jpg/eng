#!/bin/bash
set -e
cd "$(dirname "$0")"
V=$(cat src/map.js src/sim.js src/modes.js src/net.js | sha256sum | cut -c1-8)
npx esbuild src/server.js --bundle --platform=node --format=esm --target=node20 --outfile=server/suek-server.mjs --log-level=error --define:__VER__="\"$V\"" --banner:js="import{createRequire as __cr}from'node:module';const require=__cr(import.meta.url);"
npx esbuild src/main.js --bundle --minify --format=esm --target=es2020 --outfile=suek.js --log-level=error --define:__VER__="\"$V\""
ls -la suek.js server/suek-server.mjs
