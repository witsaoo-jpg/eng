#!/bin/bash
# ติดตั้งเซิร์ฟเวอร์ "ศึกกรุงเก่า" บน Mac mini ให้เปิดเองทุกครั้งที่เครื่องเปิด
# ใช้:  bash install.sh         ติดตั้งหรืออัปเดต
#       bash install.sh remove  ถอนออก
set -euo pipefail
NAME=com.oyadata.suek; DIR="$HOME/suek-server"; PL="$HOME/Library/LaunchAgents/$NAME.plist"; PORT="${PORT:-8790}"; HERE="$(cd "$(dirname "$0")" && pwd)"; ME="gui/$(id -u)"
stop(){ launchctl bootout "$ME/$NAME" 2>/dev/null || true; }
if [ "${1:-}" = remove ]; then stop; rm -f "$PL" "$DIR/suek-server.mjs" "$DIR/server.log"; rmdir "$DIR" 2>/dev/null || true; echo "ถอนเซิร์ฟเวอร์ศึกกรุงเก่าออกแล้ว"; exit 0; fi
NODE="$(command -v node || true)"; for p in /opt/homebrew/bin/node /usr/local/bin/node; do [ -z "$NODE" ] && [ -x "$p" ] && NODE="$p"; done
[ -n "$NODE" ] || { echo "ยังไม่มี Node.js ติดตั้งจาก https://nodejs.org (รุ่น LTS) แล้วรันไฟล์นี้อีกครั้ง"; exit 1; }
V="$("$NODE" -p 'process.versions.node.split(".")[0]')"; [ "$V" -ge 20 ] || { echo "Node.js เก่าเกินไป (รุ่น $V) ต้องเป็นรุ่น 20 ขึ้นไป"; exit 1; }
stop; sleep 1
if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then echo "พอร์ต $PORT มีโปรแกรมอื่นใช้อยู่ ลองใหม่ด้วย: PORT=8791 bash install.sh"; exit 1; fi
mkdir -p "$DIR" "$HOME/Library/LaunchAgents"; cp "$HERE/suek-server.mjs" "$DIR/"; REAL="$(cd "$DIR" && pwd -P)"
# ถ้า Node รองรับ จำกัดให้โปรแกรมอ่านได้เฉพาะโฟลเดอร์ของตัวเอง แตะไฟล์งานอื่นในเครื่องไม่ได้
PERM=""; if "$NODE" --permission --allow-fs-read="$REAL" -e 0 >/dev/null 2>&1; then PERM="<string>--permission</string><string>--allow-fs-read=$REAL/</string>"; fi
cat > "$PL" <<P
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>$NAME</string>
<key>ProgramArguments</key><array><string>$NODE</string><string>--max-old-space-size=256</string>$PERM<string>$REAL/suek-server.mjs</string></array>
<key>WorkingDirectory</key><string>$REAL</string>
<key>EnvironmentVariables</key><dict><key>PORT</key><string>$PORT</string><key>HOST</key><string>127.0.0.1</string><key>ORIGINS</key><string>https://witsaoo-jpg.github.io</string></dict>
<key>RunAtLoad</key><true/><key>KeepAlive</key><true/><key>ThrottleInterval</key><integer>10</integer><key>ProcessType</key><string>Interactive</string>
<key>StandardOutPath</key><string>$REAL/server.log</string><key>StandardErrorPath</key><string>$REAL/server.log</string>
</dict></plist>
P
: > "$REAL/server.log"; launchctl bootstrap "$ME" "$PL"; ok=""; for _ in 1 2 3 4 5 6 7 8; do sleep 1; if curl -fsS "http://127.0.0.1:$PORT/health" 2>/dev/null; then ok=1; echo; break; fi; done
[ -n "$ok" ] || { echo "เซิร์ฟเวอร์ยังไม่ตอบ ดูสาเหตุที่ $REAL/server.log"; tail -5 "$REAL/server.log"; exit 1; }
cat <<T

เซิร์ฟเวอร์ทำงานแล้วในเครื่องนี้ที่พอร์ต $PORT
เหลือ 1 ขั้น: เพิ่มชื่อ suek.oyadata.com ใน Cloudflare Tunnel ที่มีอยู่ ชี้ไปที่ http://localhost:$PORT
อ่านวิธีใน README.md ข้อ 2 แล้วทดสอบด้วย: curl https://suek.oyadata.com/health
T
