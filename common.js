const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hex=h=>new Uint8Array((h.match(/../g)||[]).map(x=>parseInt(x,16))),b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const eur=n=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n),MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const fr=d=>d?new Date(d+'T12:00:00').toLocaleDateString('fr-FR'):'—',ymL=ym=>{const m=MOIS[+ym.slice(5,7)-1];return m[0].toUpperCase()+m.slice(1)+' '+ym.slice(0,4)+(ym.length>7?' (2)':'')};
async function aesKey(raw){return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])}
async function unseal(key,buf){const b=buf instanceof Uint8Array?buf:new Uint8Array(buf);return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12)))}
function unpack(p){const n=new DataView(p.buffer,p.byteOffset).getUint32(0),head=JSON.parse(new TextDecoder().decode(p.slice(4,4+n)));let o=4+n;head.parts.forEach(x=>{x.blob=new Blob([p.slice(o,o+x.len)],{type:x.type});o+=x.len});return head}
async function getBin(u){const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error('introuvable');return r.arrayBuffer()}
