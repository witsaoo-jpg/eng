#!/bin/bash
# ติดตั้งตัวเก็บข้อมูลและตัวตอบคำถามของ AION Health บน Mac mini
# ใช้:  bash install.sh               ติดตั้งหรืออัปเดต
#       bash install.sh try           ลองถามในเครื่อง ดูคำตอบและเวลา
#       bash install.sh code          ดูรหัสเข้าใช้
#       bash install.sh remove        ถอนออก
set -euo pipefail
NAME=com.oyadata.aionhealth; DIR="$HOME/aionhealth-server"; PL="$HOME/Library/LaunchAgents/$NAME.plist"; HERE="$(cd "$(dirname "$0")" && pwd)"; ME="gui/$(id -u)"
MODEL="${MODEL:-}"; OL=http://127.0.0.1:11434; C="$DIR/config.json"
stop(){ launchctl bootout "$ME/$NAME" 2>/dev/null || true; }
NODE="$(command -v node || true)"; for p in /opt/homebrew/bin/node /usr/local/bin/node; do [ -z "$NODE" ] && [ -x "$p" ] && NODE="$p"; done
OLL="$(command -v ollama || true)"; for p in /opt/homebrew/bin/ollama /usr/local/bin/ollama /Applications/Ollama.app/Contents/Resources/ollama; do [ -z "$OLL" ] && [ -x "$p" ] && OLL="$p"; done
if [ "${1:-}" = remove ]; then stop; rm -f "$PL" "$DIR/aionhealth-server.mjs" "$DIR/server.log"
  echo "ถอนโปรแกรมออกแล้ว ข้อมูลสุขภาพยังอยู่ที่ $DIR/data ถ้าไม่ใช้แล้วให้ลบโฟลเดอร์ $DIR เอง"; exit 0; fi
[ -n "$NODE" ] || { echo "ยังไม่มี Node.js ติดตั้งจาก https://nodejs.org (รุ่น LTS) แล้วรันไฟล์นี้อีกครั้ง"; exit 1; }
get(){ "$NODE" -p 'JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"))[process.argv[2]]??""' "$C" "$1"; }
if [ "${1:-}" = code ]; then echo "รหัสเข้าใช้: $(get code)"; exit 0; fi
if [ "${1:-}" = try ]; then
  "$NODE" -e 'const k=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")),t=Date.now();fetch(`http://127.0.0.1:${k.port}/ask`,{method:"POST",headers:{"x-aionhealth-code":k.code},body:JSON.stringify({q:"วันนี้ควรวิ่งไหม",facts:"ข้อมูลทดสอบ: เมื่อคืนนอน 7:30 ชั่วโมง ชีพจรขณะหลับ 57 ช่วงปกติ 55-63 วิ่งล่าสุดเมื่อ 3 วันก่อน 5 กม."})}).then(r=>r.json()).then(j=>{console.log(j.answer||"ตอบไม่ได้: "+j.error);console.log(`ใช้เวลา ${((Date.now()-t)/1000).toFixed(1)} วินาที`);process.exit(j.answer?0:1)}).catch(()=>{console.log("เซิร์ฟเวอร์ไม่ตอบ รัน bash install.sh ก่อน");process.exit(1)})' "$C"; exit 0; fi
V="$("$NODE" -p 'process.versions.node.split(".")[0]')"; [ "$V" -ge 20 ] || { echo "Node.js เก่าเกินไป (รุ่น $V) ต้องเป็นรุ่น 20 ขึ้นไป"; exit 1; }
[ -n "$OLL" ] || { echo "ยังไม่มี Ollama ติดตั้งจาก https://ollama.com/download เปิดแอปหนึ่งครั้ง แล้วรันไฟล์นี้อีกครั้ง"; exit 1; }
curl -fsS -m 5 "$OL/api/version" >/dev/null 2>&1 || { echo "Ollama ยังไม่เปิด เปิดแอป Ollama แล้วรันไฟล์นี้อีกครั้ง"; exit 1; }
[ -n "$MODEL" ] || { [ -r "$C" ] && MODEL="$(get model)"; }; MODEL="${MODEL:-qwen3-vl:4b-instruct}"
if ! "$OLL" show "$MODEL" >/dev/null 2>&1; then
  echo "ต้องโหลดโมเดล $MODEL (รุ่น 4b ราว 3.3 GB, 8b ราว 6.2 GB) ดิสก์ในเครื่องเหลือ $(df -h "$HOME" | awk 'NR==2{print $4}')"
  echo "ถ้าอยากเก็บในไดรฟ์ภายนอก ตอบ n แล้วเปลี่ยนที่เก็บโมเดลในการตั้งค่าของแอป Ollama ก่อน"
  printf "โหลดเลยไหม (y/N) "; read -r A </dev/tty || A=n; case "$A" in y|Y) "$OLL" pull "$MODEL";; *) echo "ยังไม่ได้ติดตั้ง"; exit 0;; esac
fi
PORT="${PORT:-}"; [ -n "$PORT" ] || { [ -r "$C" ] && PORT="$(get port)"; }; PORT="${PORT:-8797}"
stop; sleep 1
if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then echo "พอร์ต $PORT มีโปรแกรมอื่นใช้อยู่ ลองใหม่ด้วย: PORT=8798 bash install.sh"; exit 1; fi
mkdir -p "$DIR/data" "$HOME/Library/LaunchAgents"; chmod 700 "$DIR" "$DIR/data"; cp "$HERE/aionhealth-server.mjs" "$DIR/"; REAL="$(cd "$DIR" && pwd -P)"
# สร้างรหัสครั้งแรกครั้งเดียว อัปเดตแล้วรหัสเดิมยังใช้ได้
( umask 077; "$NODE" -e 'const fs=require("fs"),c=require("crypto"),[f,m,p]=process.argv.slice(1);let o={};try{o=JSON.parse(fs.readFileSync(f,"utf8"))}catch{}const A="abcdefghjkmnpqrstuvwxyz23456789";o.code||=Array.from({length:12},()=>A[c.randomInt(A.length)]).join("");o.model=m;o.port=+p;fs.writeFileSync(f,JSON.stringify(o,null,1),{mode:0o600})' "$C" "$MODEL" "$PORT" )
# ถ้า Node รองรับ จำกัดให้อ่านและเขียนได้เฉพาะโฟลเดอร์ของตัวเอง แตะไฟล์งานอื่นไม่ได้ (Node 25 ขึ้นไปต้องอนุญาตเครือข่ายด้วย)
PERM=""; if "$NODE" --permission --allow-net --allow-fs-read="$REAL" --allow-fs-write="$REAL/data" -e 0 >/dev/null 2>&1; then PERM="<string>--permission</string><string>--allow-net</string><string>--allow-fs-read=$REAL/</string><string>--allow-fs-write=$REAL/data/</string>"
elif "$NODE" --permission --allow-fs-read="$REAL" --allow-fs-write="$REAL/data" -e 0 >/dev/null 2>&1; then PERM="<string>--permission</string><string>--allow-fs-read=$REAL/</string><string>--allow-fs-write=$REAL/data/</string>"; fi
cat > "$PL" <<P
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>$NAME</string>
<key>ProgramArguments</key><array><string>$NODE</string><string>--max-old-space-size=128</string>$PERM<string>$REAL/aionhealth-server.mjs</string></array>
<key>WorkingDirectory</key><string>$REAL</string>
<key>RunAtLoad</key><true/><key>KeepAlive</key><true/><key>ThrottleInterval</key><integer>10</integer><key>ProcessType</key><string>Background</string>
<key>StandardOutPath</key><string>$REAL/server.log</string><key>StandardErrorPath</key><string>$REAL/server.log</string>
</dict></plist>
P
: > "$REAL/server.log"; launchctl bootstrap "$ME" "$PL"; ok=""; for _ in 1 2 3 4 5 6 7 8; do sleep 1; if curl -fsS "http://127.0.0.1:$PORT/health" 2>/dev/null; then ok=1; echo; break; fi; done
[ -n "$ok" ] || { echo "เซิร์ฟเวอร์ยังไม่ตอบ ดูสาเหตุที่ $REAL/server.log"; tail -5 "$REAL/server.log"; exit 1; }
echo; echo "รหัสเข้าใช้ (ใส่ในแอป AION Health > ตั้งค่า > Mac mini): $(get code)"
echo "ลองถามในเครื่องก่อนได้ด้วย: bash install.sh try"
H=aionhealth.oyadata.com; CF="$(command -v cloudflared || true)"; for p in /opt/homebrew/bin/cloudflared /usr/local/bin/cloudflared; do [ -z "$CF" ] && [ -x "$p" ] && CF="$p"; done
echo; echo "เซิร์ฟเวอร์ทำงานแล้วในเครื่องนี้ที่พอร์ต $PORT"
if curl -fsS -m 8 "https://$H/health" >/dev/null 2>&1; then echo "https://$H พร้อมแล้ว ใส่รหัสในแอปได้เลย"; exit 0; fi
# หาไฟล์ตั้งค่าของ tunnel ที่มีอยู่ในเครื่อง ถ้าเจอจะถามก่อนแก้
CFG=""; for f in "$HOME/.cloudflared/config.yml" "$HOME/.cloudflared/config.yaml" /opt/homebrew/etc/cloudflared/config.yml /usr/local/etc/cloudflared/config.yml /etc/cloudflared/config.yml; do [ -z "$CFG" ] && [ -r "$f" ] && grep -q '^ingress:' "$f" && CFG="$f"; done
guide(){ cat <<T

เหลือ 1 ขั้น: เปิดชื่อ $H ในหน้าเว็บ Cloudflare
  Zero Trust > Networks > Tunnels > เลือก tunnel เดิม > Public Hostname > Add
  Subdomain: aionhealth   Domain: oyadata.com   Type: HTTP   URL: localhost:$PORT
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
  BK="$CFG.aionhealth-backup-$(date +%Y%m%d%H%M%S)"; cp -p "$CFG" "$BK"
  "$NODE" -e 'const fs=require("fs"),[f,h,p]=process.argv.slice(1),L=fs.readFileSync(f,"utf8").split("\n"),i=L.findIndex(l=>/^ingress:/.test(l));const k=L.findIndex((l,j)=>j>i&&/^\s*-\s/.test(l));if(i<0||k<0)process.exit(2);const s=L[k].match(/^\s*/)[0];L.splice(k,0,`${s}- hostname: ${h}`,`${s}  service: http://localhost:${p}`);fs.writeFileSync(f,L.join("\n"))' "$CFG" "$H" "$PORT" || { cp -p "$BK" "$CFG"; guide; exit 1; }
  if ! "$CF" tunnel --config "$CFG" ingress validate >/dev/null 2>&1; then cp -p "$BK" "$CFG"; echo "ตรวจไฟล์แล้วไม่ผ่าน คืนไฟล์เดิมให้แล้ว"; guide; exit 1; fi
  echo "แก้แล้ว สำรองไว้ที่ $BK"
fi
"$CF" tunnel --config "$CFG" route dns "$TUN" "$H" || echo "ผูกชื่อโดเมนไม่สำเร็จ ให้ดูข้อความด้านบน"
R=""; for L in $(launchctl list | awk '/cloudflared/{print $3}'); do launchctl kickstart -k "$ME/$L" && R=1; done
[ -n "$R" ] || echo "เปิด cloudflared ใหม่ด้วยตัวเองหนึ่งครั้ง (ถ้าติดตั้งเป็นบริการของระบบ: sudo launchctl kickstart -k system/com.cloudflare.cloudflared)"
for _ in 1 2 3 4 5 6 7 8 9 10; do sleep 3; if curl -fsS -m 6 "https://$H/health" 2>/dev/null; then echo; echo "พร้อมแล้ว ใส่รหัสในแอปได้เลย"; exit 0; fi; done
echo "ชื่อ $H ยังไม่ตอบ อาจต้องรอ DNS สักครู่ ลอง: curl https://$H/health"
