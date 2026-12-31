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
H=suek.oyadata.com; CF="$(command -v cloudflared || true)"; for p in /opt/homebrew/bin/cloudflared /usr/local/bin/cloudflared; do [ -z "$CF" ] && [ -x "$p" ] && CF="$p"; done
echo; echo "เซิร์ฟเวอร์ทำงานแล้วในเครื่องนี้ที่พอร์ต $PORT"
if curl -fsS -m 8 "https://$H/health" >/dev/null 2>&1; then echo "https://$H พร้อมแล้ว เล่นกับเพื่อนได้เลย"; exit 0; fi
# หาไฟล์ตั้งค่าของ tunnel ที่มีอยู่ในเครื่อง ถ้าเจอจะถามก่อนแก้
CFG=""; for f in "$HOME/.cloudflared/config.yml" "$HOME/.cloudflared/config.yaml" /opt/homebrew/etc/cloudflared/config.yml /usr/local/etc/cloudflared/config.yml /etc/cloudflared/config.yml; do [ -z "$CFG" ] && [ -r "$f" ] && grep -q '^ingress:' "$f" && CFG="$f"; done
guide(){ cat <<T

เหลือ 1 ขั้น: เปิดชื่อ $H ในหน้าเว็บ Cloudflare
  Zero Trust > Networks > Tunnels > เลือก tunnel เดิม > Public Hostname > Add
  Subdomain: suek   Domain: oyadata.com   Type: HTTP   URL: localhost:$PORT
  ชื่อนี้ไม่ต้องตั้งหน้าล็อกอิน Access
แล้วทดสอบด้วย: curl https://$H/health
T
}
if [ -z "$CFG" ] || [ -z "$CF" ]; then guide; exit 0; fi
TUN="$(sed -n 's/^tunnel:[[:space:]]*//p' "$CFG" | tr -d "\"' " | head -1)"
echo; echo "พบ Cloudflare Tunnel เดิม: $CFG"
echo "จะเพิ่มชื่อ $H ชี้ไป http://localhost:$PORT โดยสำรองไฟล์เดิมไว้ ชื่ออื่นคงเดิม"
echo "ต้องเปิด cloudflared ใหม่ เว็บอื่นใน tunnel นี้จะสะดุดไม่กี่วินาที"
printf "ให้ทำเลยไหม (y/N) "; read -r A </dev/tty || A=n; case "$A" in y|Y) ;; *) guide; exit 0;; esac
[ -w "$CFG" ] || { echo "แก้ไฟล์นี้ไม่ได้เพราะไม่มีสิทธิ์"; guide; exit 1; }
if ! grep -q "hostname:[[:space:]]*$H" "$CFG"; then
  BK="$CFG.suek-backup-$(date +%Y%m%d%H%M%S)"; cp -p "$CFG" "$BK"
  "$NODE" -e 'const fs=require("fs"),[f,h,p]=process.argv.slice(1),L=fs.readFileSync(f,"utf8").split("\n"),i=L.findIndex(l=>/^ingress:/.test(l));const k=L.findIndex((l,j)=>j>i&&/^\s*-\s/.test(l));if(i<0||k<0)process.exit(2);const s=L[k].match(/^\s*/)[0];L.splice(k,0,`${s}- hostname: ${h}`,`${s}  service: http://localhost:${p}`);fs.writeFileSync(f,L.join("\n"))' "$CFG" "$H" "$PORT" || { cp -p "$BK" "$CFG"; guide; exit 1; }
  if ! "$CF" tunnel --config "$CFG" ingress validate >/dev/null 2>&1; then cp -p "$BK" "$CFG"; echo "ตรวจไฟล์แล้วไม่ผ่าน คืนไฟล์เดิมให้แล้ว"; guide; exit 1; fi
  echo "แก้แล้ว สำรองไว้ที่ $BK"
fi
"$CF" tunnel --config "$CFG" route dns "$TUN" "$H" || echo "ผูกชื่อโดเมนไม่สำเร็จ ให้ดูข้อความด้านบน"
R=""; for L in $(launchctl list | awk '/cloudflared/{print $3}'); do launchctl kickstart -k "$ME/$L" && R=1; done
[ -n "$R" ] || echo "เปิด cloudflared ใหม่ด้วยตัวเองหนึ่งครั้ง (ถ้าติดตั้งเป็นบริการของระบบ: sudo launchctl kickstart -k system/com.cloudflare.cloudflared)"
for _ in 1 2 3 4 5 6 7 8 9 10; do sleep 3; if curl -fsS -m 6 "https://$H/health" 2>/dev/null; then echo; echo "พร้อมแล้ว เล่นกับเพื่อนได้เลย"; exit 0; fi; done
echo "ชื่อ $H ยังไม่ตอบ อาจต้องรอ DNS สักครู่ ลอง: curl https://$H/health"
