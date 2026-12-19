#!/bin/bash
cd "$(dirname "$0")"
[ -f out/index.html ] || { npm install && npm run build; }
open http://localhost:3000
npx --yes serve out -l 3000 || python3 -m http.server 3000 --directory out
