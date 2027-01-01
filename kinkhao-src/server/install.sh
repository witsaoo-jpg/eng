#!/bin/bash
# ติดตั้งตัวอ่านรูปอาหารของ "กินข้าวยัง" บน Mac mini
# ใช้:  bash install.sh nvidia        ติดตั้งโดยใช้ NVIDIA API (จะถามคีย์ ตัวคีย์ไม่แสดงบนจอ)
#       bash install.sh local         ติดตั้งโดยใช้โมเดลในเครื่องผ่าน Ollama
#       bash install.sh               อัปเดต ใช้ AI แบบเดิมที่ตั้งไว้
#       bash install.sh try รูป.jpg    ลองอ่านรูปในเครื่อง ดูความแม่นและเวลา
#       bash install.sh code          ดูรหัสเข้าใช้
#       bash install.sh remove        ถอนออก
set -euo pipefail
NAME=com.oyadata.kinkhao; DIR="$HOME/kinkhao-server"; PL="$HOME/Library/LaunchAgents/$NAME.plist"; HERE="$(cd "$(dirname "$0")" && pwd)"; ME="gui/$(id -u)"
MODEL="${MODEL:-}"; OL=http://127.0.0.1:11434; C="$DIR/config.json"
stop(){ launchctl bootout "$ME/$NAME" 2>/dev/null || true; }
NODE="$(command -v node || true)"; for p in /opt/homebrew/bin/node /usr/local/bin/node; do [ -z "$NODE" ] && [ -x "$p" ] && NODE="$p"; done
OLL="$(command -v ollama || true)"; for p in /opt/homebrew/bin/ollama /usr/local/bin/ollama /Applications/Ollama.app/Contents/Resources/ollama; do [ -z "$OLL" ] && [ -x "$p" ] && OLL="$p"; done
if [ "${1:-}" = remove ]; then stop; rm -f "$PL" "$DIR/kinkhao-server.mjs" "$DIR/kinkhao-foods.js" "$C" "$DIR/server.log"; rmdir "$DIR" 2>/dev/null || true
  echo "ถอนออกแล้ว คีย์ NVIDIA ในโปรแกรมนี้ถูกลบด้วย ถ้าเคยโหลดโมเดลไว้ ลบได้ด้วย: ollama rm qwen3-vl:4b-instruct"; exit 0; fi
[ -n "$NODE" ] || { echo "ยังไม่มี Node.js ติดตั้งจาก https://nodejs.org (รุ่น LTS) แล้วรันไฟล์นี้อีกครั้ง"; exit 1; }
get(){ "$NODE" -p 'JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"))[process.argv[2]]??""' "$C" "$1"; }
if [ "${1:-}" = code ]; then echo "รหัสเข้าใช้: $(get code)"; exit 0; fi
if [ "${1:-}" = try ]; then
  [ -r "${2:-}" ] || { echo "ใส่ชื่อไฟล์รูปด้วย เช่น: bash install.sh try ~/Desktop/food.jpg"; exit 1; }
  T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT; sips -s format jpeg -Z 768 "$2" --out "$T/a.jpg" >/dev/null
  "$NODE" -e 'const fs=require("fs"),[f,c]=process.argv.slice(1),k=JSON.parse(fs.readFileSync(c,"utf8"));fetch(`http://127.0.0.1:${k.port}/scan`,{method:"POST",headers:{"x-kinkhao-code":k.code},body:JSON.stringify({image:fs.readFileSync(f).toString("base64")})}).then(r=>r.json()).then(j=>{if(j.error){console.log("อ่านไม่ได้:",j.error);process.exit(1)}j.items.forEach((i,n)=>console.log(`${n+1}. ${i.guesses.join("  หรือ  ")}`));if(!j.items.length)console.log("ไม่พบอาหารในรูป");console.log(`ใช้เวลา ${(j.ms/1000).toFixed(1)} วินาที`)}).catch(()=>{console.log("เซิร์ฟเวอร์ไม่ตอบ รัน bash install.sh ก่อน");process.exit(1)})' "$T/a.jpg" "$C"; exit 0; fi
V="$("$NODE" -p 'process.versions.node.split(".")[0]')"; [ "$V" -ge 20 ] || { echo "Node.js เก่าเกินไป (รุ่น $V) ต้องเป็นรุ่น 20 ขึ้นไป"; exit 1; }
AI="${1:-}"; [ -n "$AI" ] || { [ -r "$C" ] && AI="$(get provider)"; }; AI="${AI:-local}"
case "$AI" in nvidia|local) ;; *) echo "ไม่รู้จักคำสั่ง $AI ใช้ได้: nvidia, local, try, code, remove"; exit 1;; esac
NVKEY=""; NVURL="${NV_URL:-https://integrate.api.nvidia.com/v1}"
if [ "$AI" = nvidia ]; then
  OLDKEY=""; if [ -r "$C" ]; then OLDKEY="$(get nvKey)"; fi
  if [ "${1:-}" = nvidia ] || [ -z "$OLDKEY" ]; then
    echo "รับคีย์ได้ที่ https://build.nvidia.com (ขึ้นต้นด้วย nvapi-)"
    [ -z "$OLDKEY" ] || echo "มีคีย์เดิมอยู่แล้ว กด Enter เพื่อใช้คีย์เดิม"
    printf "วางคีย์ NVIDIA แล้วกด Enter (จะไม่เห็นตัวอักษร): "; read -rs NVKEY </dev/tty || NVKEY=""; echo
    NVKEY="$(printf %s "$NVKEY" | tr -d '[:space:]')"
  fi
  NVKEY="${NVKEY:-$OLDKEY}"
  case "$NVKEY" in nvapi-*) ;; *) echo "คีย์ต้องขึ้นต้นด้วย nvapi- ยังไม่ได้เปลี่ยนอะไร"; exit 1;; esac
  NVM="${NVMODEL:-}"; [ -n "$NVM" ] || { [ -r "$C" ] && NVM="$(get nvModel)"; }; NVM="${NVM:-qwen/qwen4-35b-a3b}"
  # ส่งคีย์ผ่านตัวแปรแวดล้อม ไม่ให้โผล่ในรายการโปรแกรม
  ST="$(K="$NVKEY" "$NODE" -e 'const[u,m]=process.argv.slice(1);fetch(u+"/chat/completions",{method:"POST",signal:AbortSignal.timeout(60000),headers:{"content-type":"application/json",authorization:"Bearer "+process.env.K},body:JSON.stringify({model:m,max_tokens:5,messages:[{role:"user",content:"hi"}]})}).then(r=>{console.log(r.status);process.exit()}).catch(()=>console.log("net"))' "$NVURL" "$NVM")"
  case "$ST" in 200) echo "คีย์ใช้ได้ รุ่น $NVM";; 401|403) echo "NVIDIA ไม่รับคีย์นี้ ยังไม่ได้เปลี่ยนอะไร"; exit 1;; *) echo "ทดสอบรุ่น $NVM ไม่ผ่าน (ผล: $ST) จะติดตั้งต่อ ลองเปลี่ยนรุ่นได้ด้วย: NVMODEL=ชื่อรุ่น bash install.sh";; esac
  [ -r "$C" ] && MODEL="${MODEL:-$(get model)}"; MODEL="${MODEL:-qwen3-vl:4b-instruct}"
else
  NVM=""
[ -n "$OLL" ] || { echo "ยังไม่มี Ollama ติดตั้งจาก https://ollama.com/download เปิดแอปหนึ่งครั้ง แล้วรันไฟล์นี้อีกครั้ง"; exit 1; }
curl -fsS -m 5 "$OL/api/version" >/dev/null 2>&1 || { echo "Ollama ยังไม่เปิด เปิดแอป Ollama แล้วรันไฟล์นี้อีกครั้ง"; exit 1; }
[ -n "$MODEL" ] || { [ -r "$C" ] && MODEL="$(get model)"; }; MODEL="${MODEL:-qwen3-vl:4b-instruct}"
if ! "$OLL" show "$MODEL" >/dev/null 2>&1; then
  echo "ต้องโหลดโมเดล $MODEL (รุ่น 4b ราว 3.3 GB, 8b ราว 6.2 GB) ดิสก์ในเครื่องเหลือ $(df -h "$HOME" | awk 'NR==2{print $4}')"
  echo "ถ้าอยากเก็บในไดรฟ์ภายนอก ตอบ n แล้วเปลี่ยนที่เก็บโมเดลในการตั้งค่าของแอป Ollama ก่อน"
  printf "โหลดเลยไหม (y/N) "; read -r A </dev/tty || A=n; case "$A" in y|Y) "$OLL" pull "$MODEL";; *) echo "ยังไม่ได้ติดตั้ง"; exit 0;; esac
fi
fi
PORT="${PORT:-}"; [ -n "$PORT" ] || { [ -r "$C" ] && PORT="$(get port)"; }; PORT="${PORT:-8795}"
stop; sleep 1
if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then echo "พอร์ต $PORT มีโปรแกรมอื่นใช้อยู่ ลองใหม่ด้วย: PORT=8796 bash install.sh"; exit 1; fi
FOODS="$HERE/kinkhao-foods.js"; [ -r "$FOODS" ] || FOODS="$HERE/../../kinkhao-foods.js"
[ -r "$FOODS" ] || { echo "ไม่พบ kinkhao-foods.js วางไว้โฟลเดอร์เดียวกับไฟล์นี้"; exit 1; }
mkdir -p "$DIR" "$HOME/Library/LaunchAgents"; chmod 700 "$DIR"; cp "$HERE/kinkhao-server.mjs" "$FOODS" "$DIR/"; REAL="$(cd "$DIR" && pwd -P)"
# สร้างรหัสครั้งแรกครั้งเดียว อัปเดตแล้วรหัสเดิมยังใช้ได้
( umask 077; P="$AI" K="$NVKEY" M="$NVM" "$NODE" -e 'const fs=require("fs"),c=require("crypto"),[f,m,p]=process.argv.slice(1);let o={};try{o=JSON.parse(fs.readFileSync(f,"utf8"))}catch{}const A="abcdefghjkmnpqrstuvwxyz23456789";o.code||=Array.from({length:12},()=>A[c.randomInt(A.length)]).join("");o.model=m;o.port=+p;o.provider=process.env.P;if(process.env.P==="nvidia"){o.nvKey=process.env.K;o.nvModel=process.env.M;if(process.env.NV_URL)o.nvUrl=process.env.NV_URL}fs.writeFileSync(f,JSON.stringify(o,null,1),{mode:0o600})' "$C" "$MODEL" "$PORT" )
# ถ้า Node รองรับ จำกัดให้อ่านได้เฉพาะโฟลเดอร์ของตัวเอง แตะไฟล์งานอื่นไม่ได้ (Node 25 ขึ้นไปต้องอนุญาตเครือข่ายด้วย)
PERM=""; if "$NODE" --permission --allow-net --allow-fs-read="$REAL" -e 0 >/dev/null 2>&1; then PERM="<string>--permission</string><string>--allow-net</string><string>--allow-fs-read=$REAL/</string>"
elif "$NODE" --permission --allow-fs-read="$REAL" -e 0 >/dev/null 2>&1; then PERM="<string>--permission</string><string>--allow-fs-read=$REAL/</string>"; fi
cat > "$PL" <<P
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>$NAME</string>
<key>ProgramArguments</key><array><string>$NODE</string><string>--max-old-space-size=128</string>$PERM<string>$REAL/kinkhao-server.mjs</string></array>
<key>WorkingDirectory</key><string>$REAL</string>
<key>RunAtLoad</key><true/><key>KeepAlive</key><true/><key>ThrottleInterval</key><integer>10</integer><key>ProcessType</key><string>Background</string>
<key>StandardOutPath</key><string>$REAL/server.log</string><key>StandardErrorPath</key><string>$REAL/server.log</string>
</dict></plist>
P
: > "$REAL/server.log"; launchctl bootstrap "$ME" "$PL"; ok=""; for _ in 1 2 3 4 5 6 7 8; do sleep 1; if curl -fsS "http://127.0.0.1:$PORT/health" 2>/dev/null; then ok=1; echo; break; fi; done
[ -n "$ok" ] || { echo "เซิร์ฟเวอร์ยังไม่ตอบ ดูสาเหตุที่ $REAL/server.log"; tail -5 "$REAL/server.log"; exit 1; }
echo; echo "รหัสเข้าใช้ (ใส่ในแอป กินข้าวยัง > ตั้งค่า AI): $(get code)"
echo "ลองกับรูปในเครื่องก่อนได้ด้วย: bash install.sh try ~/Desktop/food.jpg"
H=kinkhao.oyadata.com; CF="$(command -v cloudflared || true)"; for p in /opt/homebrew/bin/cloudflared /usr/local/bin/cloudflared; do [ -z "$CF" ] && [ -x "$p" ] && CF="$p"; done
echo; echo "เซิร์ฟเวอร์ทำงานแล้วในเครื่องนี้ที่พอร์ต $PORT"
if curl -fsS -m 8 "https://$H/health" >/dev/null 2>&1; then echo "https://$H พร้อมแล้ว ใส่รหัสในแอปได้เลย"; exit 0; fi
# หาไฟล์ตั้งค่าของ tunnel ที่มีอยู่ในเครื่อง ถ้าเจอจะถามก่อนแก้
CFG=""; for f in "$HOME/.cloudflared/config.yml" "$HOME/.cloudflared/config.yaml" /opt/homebrew/etc/cloudflared/config.yml /usr/local/etc/cloudflared/config.yml /etc/cloudflared/config.yml; do [ -z "$CFG" ] && [ -r "$f" ] && grep -q '^ingress:' "$f" && CFG="$f"; done
guide(){ cat <<T

เหลือ 1 ขั้น: เปิดชื่อ $H ในหน้าเว็บ Cloudflare
  Zero Trust > Networks > Tunnels > เลือก tunnel เดิม > Public Hostname > Add
  Subdomain: kinkhao   Domain: oyadata.com   Type: HTTP   URL: localhost:$PORT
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
  BK="$CFG.kinkhao-backup-$(date +%Y%m%d%H%M%S)"; cp -p "$CFG" "$BK"
  "$NODE" -e 'const fs=require("fs"),[f,h,p]=process.argv.slice(1),L=fs.readFileSync(f,"utf8").split("\n"),i=L.findIndex(l=>/^ingress:/.test(l));const k=L.findIndex((l,j)=>j>i&&/^\s*-\s/.test(l));if(i<0||k<0)process.exit(2);const s=L[k].match(/^\s*/)[0];L.splice(k,0,`${s}- hostname: ${h}`,`${s}  service: http://localhost:${p}`);fs.writeFileSync(f,L.join("\n"))' "$CFG" "$H" "$PORT" || { cp -p "$BK" "$CFG"; guide; exit 1; }
  if ! "$CF" tunnel --config "$CFG" ingress validate >/dev/null 2>&1; then cp -p "$BK" "$CFG"; echo "ตรวจไฟล์แล้วไม่ผ่าน คืนไฟล์เดิมให้แล้ว"; guide; exit 1; fi
  echo "แก้แล้ว สำรองไว้ที่ $BK"
fi
"$CF" tunnel --config "$CFG" route dns "$TUN" "$H" || echo "ผูกชื่อโดเมนไม่สำเร็จ ให้ดูข้อความด้านบน"
R=""; for L in $(launchctl list | awk '/cloudflared/{print $3}'); do launchctl kickstart -k "$ME/$L" && R=1; done
[ -n "$R" ] || echo "เปิด cloudflared ใหม่ด้วยตัวเองหนึ่งครั้ง (ถ้าติดตั้งเป็นบริการของระบบ: sudo launchctl kickstart -k system/com.cloudflare.cloudflared)"
for _ in 1 2 3 4 5 6 7 8 9 10; do sleep 3; if curl -fsS -m 6 "https://$H/health" 2>/dev/null; then echo; echo "พร้อมแล้ว ใส่รหัสในแอปได้เลย"; exit 0; fi; done
echo "ชื่อ $H ยังไม่ตอบ อาจต้องรอ DNS สักครู่ ลอง: curl https://$H/health"
