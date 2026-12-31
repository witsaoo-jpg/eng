// ต่อกับเซิร์ฟเวอร์ห้องเล่น
export class Net{constructor(url,h){this.h=h;this.url=url;this.q=[];this.ok=0}
 open(){return new Promise((res,rej)=>{let w;try{w=new WebSocket(this.url)}catch(e){rej(e);return}this.w=w;const to=setTimeout(()=>{rej(new Error('to'));try{w.close()}catch(_){}} ,7000);w.onopen=()=>{clearTimeout(to);this.ok=1;res(this)};w.onerror=()=>{clearTimeout(to);rej(new Error('er'))};w.onclose=()=>{const a=this.ok;this.ok=0;if(a&&!this.bye)this.h.drop&&this.h.drop()};w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}const f=this.h[m.m];if(f)f(m)}})}
 send(o){if(this.ok&&this.w.readyState===1)this.w.send(JSON.stringify(o))}
 close(){this.bye=1;try{this.w.close()}catch(_){}}}
