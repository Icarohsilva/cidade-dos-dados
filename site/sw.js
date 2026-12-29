// Jogo sem internet. Com internet, a página e o código vêm sempre da rede (versão nova chega na hora); sem ela, vem a última cópia.
// Bibliotecas e vozes: vêm da cópia, e a cópia se atualiza por trás. Não precisa mudar este arquivo a cada publicação.
const COPIA='cidade-1',RAIZ=new URL('./',self.location).href;
const chave=u=>{const x=new URL(u);x.search='';x.hash='';return x.href};
const guarda=async(u,r)=>{if(r.ok&&r.status===200)await(await caches.open(COPIA)).put(chave(u),r.clone());return r};
const copia=u=>caches.open(COPIA).then(c=>c.match(chave(u)));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch(RAIZ,{cache:'no-cache'}),h=await r.clone().text();await guarda(RAIZ,r);
 const js=[...h.matchAll(/(?:src|href)="((?:js|css|lib|voz|icones)\/[^"]+|icone\.svg|app\.webmanifest)"/g)].map(m=>m[1]);
 const plano=js.find(x=>x.startsWith('js/plano.js')),fases=plano?[...(await(await fetch(plano)).text()).matchAll(/['"](js\/fase-[^'"]+\.js)['"]/g)].map(m=>m[1]):[];
 await Promise.all([...new Set([...js,...fases,'lib/baloo2.woff2','lib/sql-asm.js'])].map(async x=>{const u=new URL(x,RAIZ).href;await guarda(u,await fetch(u))}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('cidade-')&&k!==COPIA)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=q.url;if(q.method!=='GET'||!u.startsWith(RAIZ))return;
 if(/\/(lib|voz)\/[^/]+\.(js|mp3|woff2)(\?|$)/.test(u)&&!u.includes('voz/lista.js')){const rede=()=>fetch(u,{cache:'no-cache'}).then(r=>guarda(u,r));
  return e.respondWith(copia(u).then(c=>{if(c){e.waitUntil(rede().catch(()=>{}));return c}return rede()}))}
 e.respondWith((async()=>{const c=await copia(u),rede=fetch(q).then(r=>guarda(u,r));if(!c)return rede;
  // rede muito lenta: usa a cópia depois de 5 segundos
  return Promise.race([rede.catch(()=>c),new Promise(k=>setTimeout(()=>k(c),5000))])})())});
// jogo instalado: baixa as vozes aos poucos, para falar sem internet
self.addEventListener('message',e=>{const l=e.data?.vozes;if(!Array.isArray(l))return;e.waitUntil((async()=>{for(let i=0;i<l.length;i+=6)await Promise.all(l.slice(i,i+6).map(async k=>{if(!/^[a-z0-9]+$/.test(k))return;const u=new URL('voz/'+k+'.mp3',RAIZ).href;if(!await copia(u))await fetch(u).then(r=>guarda(u,r)).catch(()=>{})}))})())});
