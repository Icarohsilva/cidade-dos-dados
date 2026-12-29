// MOTOR: mundo de blocos, personagem, física, câmera, voz, som e salvamento.
// Não tem conteúdo de matéria aqui. Uma fase nova usa estas funções e não precisa mexer neste arquivo.
window.M=(()=>{
const M={},T=window.THREE,$=i=>document.getElementById(i);
M.$=$;
const dedo=M.dedo=matchMedia('(pointer:coarse)').matches;
// no celular, a fala e as placas citam os botões da tela, e não o teclado
M.toqueTexto=t=>t.replace('Ande com W, A, S, D.','Ande com o controle da esquerda.').replace('Barra de espaço pula.','O botão Pular faz você pular. Arraste a tela para girar a câmera.').replace(/com a tecla E\b/g,'com o botão E').replace('Pise na letra e diga se tem certeza: 1, 2 ou 3.','Pise na letra, toque no botão E e diga se tem certeza.');
const PLACA_DEDO={'W A S D':'ANDE','ESPAÇO':'PULE'};
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- cena ---------- */
const cena=M.cena=new T.Scene();cena.fog=new T.Fog(0x9fdcf5,55,150);
const rend=M.rend=new T.WebGLRenderer({canvas:$('tela'),antialias:true,powerPreference:'high-performance'});
rend.shadowMap.enabled=true;rend.shadowMap.type=T.PCFSoftShadowMap;
let dens=Math.min(devicePixelRatio||1,1.6);rend.setPixelRatio(dens);
const cam=M.cam=new T.PerspectiveCamera(50,1,.1,400);
function tam(){rend.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.8?66:50;cam.updateProjectionMatrix()}
addEventListener('resize',tam);tam();
const hemi=M.hemi=new T.HemisphereLight(0xe6f7ff,0x7a9a5a,1.9);cena.add(hemi);
const sol=M.sol=new T.DirectionalLight(0xfff0cf,2.6);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);
Object.assign(sol.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:90});sol.shadow.bias=-.0006;sol.shadow.normalBias=.03;cena.add(sol,sol.target);
// céu
{const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 M.pintaCeu=l=>{const d=g.createLinearGradient(0,0,0,256);l.forEach((x,i)=>d.addColorStop([0,.45,.6,1][i],x));g.fillStyle=d;g.fillRect(0,0,4,256);t.needsUpdate=true};M.pintaCeu(['#2f86e0','#7cc8f5','#c9efff','#9fdcf5']);
 const s=M.ceu=new T.Mesh(new T.SphereGeometry(260,24,16),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false,depthWrite:false}));cena.add(s)}
/* ---------- blocos ---------- */
const caixa=new T.BoxGeometry(1,1,1);
let semente=7;const rnd=M.rnd=()=>(semente=(semente*16807)%2147483647)/2147483647;
function ruido(v=.16){const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d');
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){const l=Math.round(255*(1-v*rnd()));g.fillStyle=`rgb(${l},${l},${l})`;g.fillRect(x,y,1,1)}
 const t=new T.CanvasTexture(c);t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.colorSpace=T.SRGBColorSpace;return t}
const grao=ruido(.2);
const mats={};const mat=M.mat=(cor,o={})=>{const k=cor+JSON.stringify(o);return mats[k]||(mats[k]=new T.MeshLambertMaterial({color:cor,map:o.liso?null:grao,transparent:!!o.op,opacity:o.op||1,emissive:o.luz||0,emissiveIntensity:o.luz?(o.f||.7):0}))};
const bloco=M.bloco=(pai,w,h,d,cor,x=0,y=0,z=0,o={})=>{const m=new T.Mesh(caixa,mat(cor,o));m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=!o.op;m.receiveShadow=true;pai.add(m);return m};
const solidos=M.solidos=[];
M.solido=(x0,x1,y0,y1,z0,z1,on=true)=>{const s={x0,x1,y0,y1,z0,z1,on};solidos.push(s);return s};
const aux=new T.Object3D(),corA=new T.Color();
// ilha: tampo de blocos de 1 m com bordas de terra penduradas
M.ilha=(x0,x1,z0,z1,topo,cores=[0x6cc24a,0x5fb640,0x78cf55],terra=[0x9a6a3f,0x86592f,0x7a7f88])=>{
 const nx=Math.round(x1-x0),nz=Math.round(z1-z0),l=[];
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){l.push([x0+i+.5,topo-.5,z0+j+.5,cores[(rnd()*cores.length)|0]]);
  const b=Math.min(i,j,nx-1-i,nz-1-j);if(b<2){const p=2+((rnd()*3)|0)+b;for(let k=1;k<=p;k++)l.push([x0+i+.5,topo-.5-k,z0+j+.5,terra[k<3?((rnd()*2)|0):2]])}}
 const im=new T.InstancedMesh(caixa,mat(0xffffff),l.length);
 l.forEach((v,i)=>{aux.position.set(v[0],v[1],v[2]);aux.scale.setScalar(1);aux.updateMatrix();im.setMatrixAt(i,aux.matrix);im.setColorAt(i,corA.setHex(v[3]))});
 im.receiveShadow=true;im.castShadow=true;cena.add(im);
 const base=new T.Mesh(caixa,mat(0x6f5236));base.scale.set(nx-4,6,nz-4);base.position.set((x0+x1)/2,topo-4,(z0+z1)/2);cena.add(base);
 return M.solido(x0,x1,topo-8,topo,z0,z1)};
M.arvore=(x,y,z,e=1,cor=0x3f9d3a)=>{const g=new T.Group();bloco(g,.5,2,.5,0x8a5a33,0,1,0);bloco(g,2.2,1.2,2.2,cor,0,2.4,0);bloco(g,1.5,1,1.5,0x55b548,.1,3.4,0);bloco(g,.8,.6,.8,0x6cc95a,0,4.1,0);g.scale.setScalar(e);g.position.set(x,y,z);g.rotation.y=(rnd()*4|0)*Math.PI/2;cena.add(g);M.solido(x-.35,x+.35,y,y+2.5*e,z-.35,z+.35);return g};
M.flor=(x,y,z)=>{const g=new T.Group(),c=[0xff5d73,0xffd23f,0xffffff,0xb07cff][(rnd()*4)|0];bloco(g,.08,.4,.08,0x3f8d35,0,.2,0);bloco(g,.26,.2,.26,c,0,.48,0);g.position.set(x,y,z);cena.add(g)};
// água e nuvens
{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#2f9fe0';g.fillRect(0,0,64,64);for(let i=0;i<46;i++){g.fillStyle=['#3fb0ec','#2790d2','#62c4f5'][i%3];g.fillRect((rnd()*16|0)*4,(rnd()*16|0)*4,4+(rnd()*3|0)*4,4)}
 const t=M.agua=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(70,70);t.magFilter=T.NearestFilter;t.colorSpace=T.SRGBColorSpace;
 const m=new T.Mesh(new T.PlaneGeometry(700,700),M.mar=new T.MeshBasicMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.set(0,-13,-70);cena.add(m)}
const nuvens=[];for(let i=0;i<26;i++){const g=new T.Group(),n=3+(rnd()*3|0);for(let k=0;k<n;k++){const b=bloco(g,4+rnd()*5,1.4+rnd(),3+rnd()*3,0xffffff,k*3-n*1.5,rnd(),rnd()*3,{liso:1,luz:0xffffff,f:.35});b.castShadow=b.receiveShadow=false}
 const lado=rnd()<.5?-1:1;g.position.set(lado*(28+rnd()*60),27+rnd()*22,20-rnd()*200);cena.add(g);nuvens.push(g)}
/* ---------- textos no mundo ---------- */
M.textura=(linhas,{bg='#fff',cor='#1b1430',w=256,h=256,borda=0,fonte=.42,corBorda='#1b1430'}={})=>{if(dedo)linhas=linhas.map(l=>PLACA_DEDO[l]||l);const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}if(borda){g.strokeStyle=corBorda;g.lineWidth=borda;g.strokeRect(borda/2,borda/2,w-borda,h-borda)}
 const n=linhas.length;linhas.forEach((t,i)=>{let px=h*fonte*(i&&n>1?.8:1);const f=()=>g.font=`800 ${px}px "Baloo 2","Trebuchet MS",sans-serif`;f();while(g.measureText(t).width>w*.88&&px>10){px-=3;f()}
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=cor;g.fillText(t,w/2,h*((i+.5)/n*.84+.1))});
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
M.placa=(linhas,w,h,o={})=>{const k=256/Math.max(w,h)*2,m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:M.textura(linhas,{...o,w:Math.round(w*k),h:Math.round(h*k)}),transparent:true,side:T.DoubleSide,fog:false}));m.escreve=(l,n={})=>{m.material.map.dispose();m.material.map=M.textura(l,{...o,...n,w:Math.round(w*k),h:Math.round(h*k)})};return m};
/* cubo com rosto e rótulo: é uma LINHA da tabela */
M.cubo=(linhas,cor,css,t=1.35,rosto=true)=>{const g=new T.Group(),lado=mat(cor),fr=new T.MeshLambertMaterial({map:M.textura(linhas,{bg:css,cor:'#fff',borda:14,corBorda:'rgba(0,0,0,.28)',fonte:linhas.length>1?.38:.5})});
 const m=new T.Mesh(new T.BoxGeometry(t,t,t),[lado,lado,fr,lado,fr,fr]);m.position.y=t/2+(rosto?.2:0);m.castShadow=m.receiveShadow=true;g.add(m);
 if(rosto){for(const s of[-1,1]){bloco(g,.24,.24,.24,0x2a2140,s*t*.25,.1,0,{liso:1});const o=bloco(g,.3,.34,.12,0xffffff,s*t*.24,t+.32,t*.42,{liso:1});bloco(g,.14,.18,.06,0x1b1430,s*t*.24,t+.32,t*.42+.08,{liso:1})}}
 g.corpo=m;return g};
/* ---------- partículas ---------- */
const parts=[];M.estouro=(p,cor,n=16,f=6)=>{for(let i=0;i<n;i++){const s=.12+Math.random()*.2,m=new T.Mesh(caixa,mat(Array.isArray(cor)?cor[i%cor.length]:cor,{liso:1,luz:Array.isArray(cor)?cor[i%cor.length]:cor,f:.35}));m.scale.setScalar(s);m.position.copy(p);cena.add(m);parts.push({m,v:new T.Vector3((Math.random()-.5)*f,Math.random()*f+2,(Math.random()-.5)*f),t:.7+Math.random()*.6,s})}};
M.confete=(p,n=70)=>M.estouro(p,[0xffd23f,0xff5d73,0x38c6ff,0x7ce05a,0xb07cff],n,13);
/* ---------- animações por tempo ---------- */
const anims=[];M.anima=(dur,fn,fim)=>{anims.push({t:0,dur,fn,fim})};
M.mola=t=>1+Math.pow(2,-10*t)*Math.sin((t*10-.75)*2.0944)*-1;M.suave=t=>t*t*(3-2*t);
M.depois=(s,f)=>M.anima(s,()=>{},f);
/* ---------- som ---------- */
let ac=null,mudo=false;M.som=(tipo)=>{if(mudo)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
 const n=(f,t0,d,v=.09,w='square',f2)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+t0;o.type=w;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)};
 ({pulo:()=>n(300,0,.16,.05,'square',620),pega:()=>{n(520,0,.07);n(780,.06,.1)},certo:()=>{n(660,0,.09);n(880,.08,.09);n(1320,.16,.2)},errado:()=>n(210,0,.26,.09,'triangle',120),bloco:()=>{n(180,0,.09,.12,'square',90);n(540,.05,.12,.05)},alavanca:()=>{n(140,0,.08,.12);n(420,.1,.2,.07,'sawtooth',840)},fase:()=>[523,659,784,1047,1319].forEach((f,i)=>n(f,i*.11,.24,.08)),dano:()=>{n(160,0,.3,.14,'sawtooth',50);n(900,.02,.1,.05)},agua:()=>n(420,0,.4,.06,'sine',90),tic:()=>n(700,0,.04,.04)}[tipo]||(()=>{}))()}catch(e){}};
/* ---------- voz ---------- */
let tts=null,vozOn=true,fila=[],falando=0,ultima='';
(async()=>{try{tts=await window.claude?.use?.('tts')}catch(e){}})();
// Nota de cada voz pt-BR do navegador: feminina primeiro, e entre elas a mais natural. ruins = vozes que falharam nesta sessão.
const ruins=new Set(),nota=v=>{const n=v.name;return(/natural|neural|online/i.test(n)?100:/google/i.test(n)?60:/enhanced|premium|aprimorad/i.test(n)?50:0)+(/francisca|thalita|google|luciana|maria|let[ií]cia|leila|brenda|elza|manuela|yara|giovanna|fernanda|vit[oó]ria|camila|female|feminin/i.test(n)?200:0)-(/daniel|ant[oô]nio|felipe|donato|fabio|humberto|julio|nicolau|valerio|ricardo|\bmale\b|masculin/i.test(n)?200:0)-(/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley/i.test(n)?100:0)};
M.escolheVoz=l=>l.filter(v=>/^pt[-_]BR/i.test(v.lang)&&!ruins.has(v.name)).sort((a,b)=>nota(b)-nota(a))[0]||null;
try{speechSynthesis.getVoices()}catch(e){}
let falas=[];function navegador(s,acaba,eu){speechSynthesis.cancel();const v=M.escolheVoz(speechSynthesis.getVoices()),ps=s.split(/(?<=[.!?;:])\s+/).filter(p=>p.trim());if(!ps.length)ps.push(s);
 falas=ps.map((p,i)=>{const u=new SpeechSynthesisUtterance(p);u.lang='pt-BR';u.rate=1.05*(M.vel?.()||1);if(v)u.voice=v;if(i===ps.length-1)u.onend=acaba;
  u.onerror=e=>{if(eu!==vez||!v||ruins.has(v.name)||!/network|synthesis|unavailable/.test(e.error))return;ruins.add(v.name);navegador(ps.slice(i).join(' '),acaba,eu)};return u});falas.forEach(u=>speechSynthesis.speak(u))}
// Voz gravada: cada frase é um mp3 em site/voz, e VOZES (voz/lista.js) diz quais existem. Falta alguma? A fala inteira vai para a voz do navegador.
const chave=M.chaveVoz=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
const temVoz=s=>!!window.VOZES?.has(chave(s));
M.frases=t=>t.split(/(?<=[.!?;:])\s+/).map(x=>x.trim()).filter(Boolean);
/* frase inteira primeiro; se não existe, tenta em pedaços, nas vírgulas */
M.partes=t=>M.frases(t).flatMap(f=>temVoz(f)?[f]:f.split(/(?<=,)\s+/));
const sons=new Map(),busca=s=>{const k=chave(s);if(!sons.has(k)){const p=fetch('voz/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b));p.catch(()=>sons.delete(k));sons.set(k,p)}return sons.get(k)};
let tocando=[];const paraVoz=()=>{tocando.forEach(x=>{x.onended=null;try{x.stop()}catch(e){}});tocando=[]};
/* velocidade diferente de 1: toca pelo elemento de áudio, que acelera sem afinar a voz */
function ritmada(ps,acaba,eu,v){return new Promise((ok,no)=>{let i=0;const x={stop(){a.pause()}},a=new Audio();a.preservesPitch=true;tocando=[x];a.onerror=no;a.onended=()=>{if(eu===vez)toca()};const toca=()=>{if(i>=ps.length){acaba();return ok()}a.src='voz/'+chave(ps[i++])+'.mp3';a.playbackRate=v;a.play().catch(e=>{if(eu===vez)no(e)})};toca()})}
async function gravada(ps,acaba,eu){const v=M.vel?.()||1;if(v!==1)return ritmada(ps,acaba,eu,v);ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const bs=await Promise.all(ps.map(busca));if(eu!==vez)return;let t=ac.currentTime+.03;
 tocando=bs.map((b,i)=>{const x=ac.createBufferSource();x.buffer=b;x.connect(ac.destination);x.start(t);t+=b.duration+(/,$/.test(ps[i])?.05:/:$/.test(ps[i])?.14:.26);return x});tocando[tocando.length-1].onended=acaba}
const semSigla=t=>t.replace(/<>/g,' diferente de ').replace(/>=/g,' maior ou igual a ').replace(/<=/g,' menor ou igual a ').replace(/=/g,' igual a ').replace(/</g,' menor que ').replace(/>/g,' maior que ').replace(/['"*()]/g,' ').replace(/\bBH\b/g,'Belo Horizonte').replace(/\bSP\b/g,'São Paulo').replace(/\bRJ\b/g,'Rio de Janeiro').replace(/\bMG\b/g,'Minas Gerais').replace(/\bNULL\b/g,'nulo').replace(/\b(WHERE|INNER|LEFT|JOIN|GROUP|ORDER|BY|COUNT|DISTINCT|HAVING|SELECT|FROM|AND|OR|NÃO|TODOS|INCORRETA)\b/g,x=>x.toLowerCase()).replace(/_/g,' ').replace(/\s+/g,' ').trim();
let vez=0;function diz(t,fim){const eu=++vez,acaba=()=>{if(eu===vez)fim?.()};paraVoz();try{speechSynthesis.cancel()}catch(e){}if(!vozOn)return false;const s=semSigla(t);
 if(tts){tts.speak(s,{language:'pt-BR',voice:'rounded',rate:1.12*(M.vel?.()||1)}).then(acaba,e=>{if(e?.code==='not_granted')tts=null});return true}
 const reserva=()=>{if(eu===vez)try{navegador(s,acaba,eu)}catch(e){}},ps=M.partes(t);M.ouviu?.(t,ps.filter(p=>!temVoz(p)));
 if(ps.length&&ps.every(temVoz))gravada(ps,acaba,eu).catch(reserva);else reserva();return true}
M.calaVoz=()=>{vez++;paraVoz();try{tts?.stop?.()}catch(e){}try{speechSynthesis.cancel()}catch(e){}};
M.fala=(...l)=>{fila=dedo?l.map(M.toqueTexto):l.slice();prox();if(ac&&vozOn)fila.forEach(t=>M.partes(t).filter(temVoz).forEach(p=>busca(p).catch(()=>{})))};
function prox(){const t=fila.shift();if(t==null)return;ultima=t;$('fala').textContent=t;$('bip').hidden=false;falando=1.6+t.length*.062;const n=t;if(diz(t,()=>{if(ultima===n)falando=Math.min(falando,.45)}))falando=3.5+t.length*.1}
M.calaFila=()=>{fila=[];falando=0;$('bip').hidden=true;M.calaVoz()};
M.repete=()=>{if(M.lerPergunta)return M.lerPergunta();if(ultima){diz(ultima);$('bip').hidden=false;falando=3+ultima.length*.05}};M.diz=diz;
M.alternaSom=()=>{mudo=!mudo;return!mudo};M.alternaVoz=()=>{vozOn=!vozOn;if(!vozOn)M.calaVoz();return vozOn};
/* ---------- personagem ---------- */
const P=M.P={pos:new T.Vector3(0,0,4),v:new T.Vector3(),chao:false,coy:0,buf:0,dir:Math.PI,carga:null,cp:new T.Vector3(0,0,4),trava:0,anda:0,g:new T.Group()};
{const g=P.g,c=P.c=new T.Group();g.add(c);
 bloco(c,.72,.72,.42,0xff7a2f,0,1.05,0);bloco(c,.74,.12,.44,0xffe45c,0,1.0,0,{liso:1});bloco(c,.5,.55,.24,0x3659c9,0,1.08,-.32);
 const h=P.h=new T.Group();h.position.y=1.42;c.add(h);bloco(h,.62,.56,.56,0xf2b98a,0,.28,0,{liso:1});P.hat=new T.Group();h.add(P.hat);
 for(const s of[-1,1])bloco(h,.1,.15,.04,0x1b1430,s*.15,.28,.29,{liso:1});bloco(h,.2,.05,.04,0x9a4a3a,0,.12,.29,{liso:1});
 const membro=(x,y,w,hh,cor,cor2)=>{const m=new T.Group();m.position.set(x,y,0);bloco(m,w,hh*.72,w,cor,0,-hh*.36,0);bloco(m,w*1.04,hh*.28,w*1.15,cor2,0,-hh*.86,.03);c.add(m);return m};
 P.be=membro(-.48,1.36,.22,.7,0xff7a2f,0xf2b98a);P.bd=membro(.48,1.36,.22,.7,0xff7a2f,0xf2b98a);P.pe=membro(-.19,.7,.28,.7,0x2b3a67,0x3a2618);P.pd=membro(.19,.7,.28,.7,0x2b3a67,0x3a2618);cena.add(g)}
// Bip, o drone que fala
const bip=M.bip=new T.Group();{bloco(bip,.6,.48,.5,0xf4f7ff,0,0,0,{liso:1});bloco(bip,.46,.28,.06,0x1b1430,0,0,.26,{liso:1});for(const s of[-1,1])bloco(bip,.09,.12,.03,0x5cf2ff,s*.1,.01,.3,{liso:1,luz:0x5cf2ff});bip.h=bloco(bip,1.1,.05,.14,0x38c6ff,0,.36,0,{liso:1});bloco(bip,.08,.14,.08,0x8b93a8,0,.28,0);cena.add(bip)}
/* ---------- controles ---------- */
const tec=M.tec={};let yaw=0;M.modo='menu';
const mapa={KeyW:'f',ArrowUp:'f',KeyS:'t',ArrowDown:'t',KeyA:'e',ArrowLeft:'e',KeyD:'d',ArrowRight:'d'};
addEventListener('keydown',e=>{if(M.bancada||M.aberto||M.prof||e.target?.closest?.('textarea,input'))return;if(e.code==='KeyB'&&!e.repeat)M.teclaB?.();if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();if(mapa[e.code])tec[mapa[e.code]]=1;if(e.repeat)return;
 if(e.code==='Space')P.buf=.14;if(e.code==='KeyE'||e.code==='Enter'){if(M.modo!=='menu'&&!(e.code==='Enter'&&document.activeElement?.tagName==='BUTTON')){e.preventDefault();M.acao()}}if(e.code==='KeyR')M.repete()});
addEventListener('keyup',e=>{if(mapa[e.code])tec[mapa[e.code]]=0});addEventListener('blur',()=>{for(const k in tec)tec[k]=0});
/* câmera: arrastar com o mouse ou com o dedo dá a volta completa. Na arena, só um pouco para cada lado */
let inc=0,quem=null,ax=0,ay=0;const tela=$('tela');M.gira=(dx,dy=0)=>{yaw-=dx;if(cf.ymin!=null)yaw=Math.max(-.9,Math.min(.9,yaw));inc=Math.max(-.38,Math.min(.6,inc+dy))};M.centra=()=>{yaw=Math.atan2(Math.sin(yaw),Math.cos(yaw));volta=1};let volta=0;M.giro=()=>yaw;
tela.addEventListener('pointerdown',e=>{if(quem!=null)return;quem=e.pointerId;ax=e.clientX;ay=e.clientY;volta=0;try{tela.setPointerCapture(quem)}catch(x){}});
tela.addEventListener('pointermove',e=>{if(e.pointerId!==quem)return;const f=e.pointerType==='mouse'?.005:.0075;M.gira((e.clientX-ax)*f,(e.clientY-ay)*f*.6);ax=e.clientX;ay=e.clientY});for(const n of['pointerup','pointercancel','lostpointercapture'])tela.addEventListener(n,e=>{if(e.pointerId===quem)quem=null});
const joy=$('joy'),bola=$('bola');M.jx=0;M.jz=0;const jm=e=>{const r=joy.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const n=Math.max(1,Math.hypot(x,y));M.jx=x/n;M.jz=y/n;bola.style.transform=`translate(${M.jx*34}px,${M.jz*34}px)`};
joy.addEventListener('pointerdown',e=>{joy.setPointerCapture(e.pointerId);jm(e)});joy.addEventListener('pointermove',e=>{if(joy.hasPointerCapture(e.pointerId))jm(e)});for(const n of['pointerup','pointercancel'])joy.addEventListener(n,()=>{M.jx=M.jz=0;bola.style.transform=''});
$('bpulo').addEventListener('pointerdown',e=>{e.preventDefault();P.buf=.14});$('bacao').addEventListener('pointerdown',e=>{e.preventDefault();M.acao()});
/* ---------- física ---------- */
const R=.34,H=1.75;const toca=(s,p)=>s.on&&p.x+R>s.x0&&p.x-R<s.x1&&p.z+R>s.z0&&p.z-R<s.z1&&p.y+H>s.y0+.001&&p.y<s.y1-.001;
function passo(dt){const p=P.pos,v=P.v;let ix=(tec.d?1:0)-(tec.e?1:0)+M.jx,iz=(tec.t?1:0)-(tec.f?1:0)+M.jz;if(P.trava>0||M.modo!=='jogo')ix=iz=0;
 const n=Math.hypot(ix,iz);if(n>1){ix/=n;iz/=n}const c=Math.cos(yaw),s=Math.sin(yaw),mx=ix*c+iz*s,mz=iz*c-ix*s,vel=7.4,k=1-Math.exp(-dt*(P.chao?16:7));
 v.x+=(mx*vel-v.x)*k;v.z+=(mz*vel-v.z)*k;v.y-=25*dt;if(v.y<-26)v.y=-26;
 P.coy=P.chao?.11:P.coy-dt;P.buf-=dt;if(P.buf>0&&P.coy>0&&!(P.trava>0)&&M.modo==='jogo'){v.y=9.9;P.buf=0;P.coy=0;P.chao=false;P.estica=1;M.som('pulo')}
 p.x+=v.x*dt;for(const o of solidos)if(toca(o,p)){p.x=v.x>0?o.x0-R-.001:o.x1+R+.001;v.x=0}
 p.z+=v.z*dt;for(const o of solidos)if(toca(o,p)){p.z=v.z>0?o.z0-R-.001:o.z1+R+.001;v.z=0}
 const era=P.chao,vy=v.y;P.chao=false;p.y+=v.y*dt;for(const o of solidos)if(toca(o,p)){if(v.y<=0){p.y=o.y1;P.chao=true}else p.y=o.y0-H-.002;v.y=0}
 if(!era&&P.chao&&vy<-6){P.estica=-1;M.estouro(new T.Vector3(p.x,p.y+.1,p.z),0xffffff,5,2)}
 if(n>.1&&!(P.trava>0)){const a=Math.atan2(mx,mz);let d=a-P.dir;d=Math.atan2(Math.sin(d),Math.cos(d));P.dir+=d*Math.min(1,dt*13)}
 P.andando=n>.1&&!(P.trava>0);if(p.y<-11){M.som('agua');M.estouro(new T.Vector3(p.x,-11,p.z),0x62c4f5,24,9);M.caiu?.();p.copy(P.cp);p.y+=2.5;v.set(0,0,0)}}
M.empurra=(de,f=9)=>{const d=P.pos.clone().sub(de);d.y=0;d.normalize();P.v.x=d.x*f;P.v.z=d.z*f;P.v.y=5;P.trava=.28;M.treme(.35)};
let trem=0;M.treme=f=>{if(!calmo)trem=f};
/* ---------- câmera ---------- */
const cf=M.cf={h:7.2,d:11.5,frente:3.2,alvoY:1.2},cp=new T.Vector3(0,9,18),ca=new T.Vector3();M.cine=null;
// parede entre a câmera e o personagem: a câmera chega mais perto e sobe, em vez de ficar presa atrás dela
function livre(o,d){let m=1;for(const s of solidos){if(!s.on||s.x1-s.x0<1&&s.z1-s.z0<1)continue;let a=0,b=1;for(const[k,l,h]of[['x',s.x0-.3,s.x1+.3],['y',s.y0,Math.min(s.y1,s.y0+5.2)],['z',s.z0-.3,s.z1+.3]]){if(Math.abs(d[k])<1e-6){if(o[k]<l||o[k]>h){a=2;break}continue}let p=(l-o[k])/d[k],q=(h-o[k])/d[k];if(p>q)[p,q]=[q,p];a=Math.max(a,p);b=Math.min(b,q)}if(a<=b&&a>0&&a<m)m=a}return m<1?Math.max(.02,m-.05):1}
const olho=new T.Vector3(),raio=new T.Vector3();
function camera(dt){let al,po;if(volta){yaw*=Math.exp(-dt*9);inc*=Math.exp(-dt*9);if(Math.abs(yaw)+Math.abs(inc)<.01)yaw=inc=volta=0}if(M.cine){po=M.cine.p;al=M.cine.a}else{const s=Math.sin(yaw),c=Math.cos(yaw),p=P.pos,r=Math.hypot(cf.h,cf.d),e=Math.atan2(cf.h,cf.d)+inc,h=r*Math.sin(e),d=r*Math.cos(e);po=new T.Vector3(p.x*(cf.x??1)+s*d,Math.max(p.y,cf.ymin??-5)+h,p.z+c*d);al=new T.Vector3(p.x*(cf.x??1)-s*cf.frente,Math.max(p.y,cf.ymin??-5)+cf.alvoY,p.z-c*cf.frente);
  if(cf.ymin==null){olho.set(p.x,p.y+1.6,p.z);const m=livre(olho,raio.copy(po).sub(olho));if(m<1){po.copy(olho).addScaledVector(raio,m);po.y+=(1-m)*5.2}}}
 const k=1-Math.exp(-dt*(M.cine?2.4:6.5));cp.lerp(po,k);ca.lerp(al,k);cam.position.copy(cp);if(trem>0){trem-=dt;cam.position.x+=(Math.random()-.5)*trem;cam.position.y+=(Math.random()-.5)*trem}cam.lookAt(ca)}
M.nitidez=v=>{dens=v;rend.setPixelRatio(v);tam();lento=-1e9};
M.camJa=()=>{const p=P.pos;cp.set(p.x,p.y+cf.h,p.z+cf.d);ca.set(p.x,p.y+cf.alvoY,p.z-cf.frente);yaw=inc=0};
/* ---------- salvar: navegador, e banco do artifact quando existir ---------- */
// com login (conta.js), cada conta tem a própria chave neste aparelho; sem login, vale a chave de sempre
M.CHAVE='cidade-dos-dados-v1';M.conta=null;try{const c=JSON.parse(localStorage.getItem('cidade-conta'));if(/^[0-9a-f-]{36}$/.test(c?.id))M.conta=c}catch(e){}
const CH=M.CHAVE+(M.conta?':'+M.conta.id:'');let db=null;M.save={v:1,fase:0,q:{},ts:0};M.onSave=()=>{};
try{const s=JSON.parse(localStorage.getItem(CH));if(s?.v===1)M.save=s}catch(e){}
M.salva=()=>{M.save.ts=Date.now();try{localStorage.setItem(CH,JSON.stringify(M.save))}catch(e){}if(db)db.doc('progresso/jogo').set(JSON.parse(JSON.stringify(M.save))).catch(()=>{});M.onSave()};
// junta o que está na nuvem com o que está neste navegador, sem nunca perder progresso ("z" = data do último "começar do zero")
/* progresso por fase: M.prog() lê a fase atual, M.prog(id,n) grava. A primeira fase guarda em save.fase; as outras em save.f[id] */
M.prog=(id=window.FASE?.id,n)=>{const s=M.save;if(n!=null){if(id==='e1-sql')s.fase=n;else(s.f=s.f||{})[id]=n;M.salva()}return id==='e1-sql'?s.fase:(s.f?.[id]||0)};
/* diário: s = segundos no jogo, f = minutos fora dele, tot/ok = questões, m = missões feitas */
M.hojeDado=()=>{const d=M.save.d=M.save.d||{},k=M.dia();return d[k]=d[k]||{s:0,f:0,tot:0,ok:0,m:{}}};M.contaDia=ok=>{const d=M.hojeDado();d.tot++;if(ok)d.ok++};
let mexeu=Date.now(),acum=0;for(const e of['keydown','pointerdown','pointermove'])addEventListener(e,()=>mexeu=Date.now(),{passive:true});
setInterval(()=>{if(document.visibilityState!=='visible'||Date.now()-mexeu>75e3||!M.dia||M.semRelogio?.())return;M.hojeDado().s+=5;acum+=5;if(acum>=60){acum=0;M.salva()}},5000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&acum){acum=0;M.salva()}});
M.junta=x=>{const s=M.save;if(!x||x.v!==1)return;x=JSON.parse(JSON.stringify(x));if((x.z||0)>(s.z||0)){M.save=x;return}if((x.ts||0)<=(s.z||0))return;s.fase=Math.max(s.fase,x.fase||0);for(const k in x.q||{})if(!s.q[k]||(x.q[k].tot||0)>(s.q[k].tot||0))s.q[k]=x.q[k];for(const c of['f','tr','d','un','dm','pv'])if(x[c]){s[c]=s[c]||{};for(const k in x[c]){const a=s[c][k],b=x[c][k],p=v=>v==null?-1:typeof v==='object'?(v.s||0)/60+(v.f||0)+(v.tot||0):+v;if(p(b)>p(a))s[c][k]=c==='d'&&a?{...b,m:{...a.m,...b.m}}:b}}if(x.lei&&(x.lei.n||1)>(s.lei?.n||0))s.lei=x.lei;for(const c of['hat','cfg'])if(s[c]==null&&x[c]!=null)s[c]=x[c]};
(async()=>{try{const d=await window.claude?.use?.('db');if(!d)return;const s=await d.doc('progresso/jogo').get();if(s.exists)M.junta(s.data());db=d;if(s.exists||M.save.ts)M.salva()}catch(e){}})();
/* ---------- laço ---------- */
M.quadro=()=>{};M.acao=()=>{};let ant=0,tt=0,lento=0;
M.avanca=dt=>{tt+=dt;M.tempo=tt;if(P.trava>0)P.trava-=dt;if(M.modo==='jogo'||M.modo==='cena'){const n=dt>.02?2:1;for(let i=0;i<n;i++)passo(dt/n)}
 for(let i=anims.length-1;i>=0;i--){const a=anims[i];a.t+=dt;const k=Math.min(1,a.t/a.dur);a.fn(k);if(k>=1){anims.splice(anims.indexOf(a),1);a.fim?.()}}
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.t-=dt;q.v.y-=16*dt;q.m.position.addScaledVector(q.v,dt);q.m.rotation.x+=dt*6;q.m.scale.setScalar(Math.max(.001,q.s*Math.min(1,q.t*2)));if(q.t<=0){cena.remove(q.m);parts.splice(i,1)}}
 P.g.position.copy(P.pos);P.g.rotation.y=P.dir;P.anda+=dt*(P.andando?13:0);const o=P.andando&&P.chao?Math.sin(P.anda)*.85:0;P.pe.rotation.x=P.chao?o:.5;P.pd.rotation.x=P.chao?-o:-.4;
 if(P.carga){P.be.rotation.x=P.bd.rotation.x=-2.9}else{P.be.rotation.x=P.chao?-o:-2.2;P.bd.rotation.x=P.chao?o:-2.2}
 P.estica=(P.estica||0)*Math.exp(-dt*9);P.c.scale.set(1-P.estica*.14,1+P.estica*.2,1-P.estica*.14);P.c.position.y=P.andando&&P.chao?Math.abs(Math.sin(P.anda))*.07:Math.sin(tt*2.4)*.015;
 if(P.carga)P.carga.position.set(P.pos.x,P.pos.y+2.15+Math.abs(Math.sin(P.anda))*.06,P.pos.z);
 const bx=P.pos.x+Math.cos(P.dir)*-1.5,bz=P.pos.z+Math.sin(P.dir)*1.5+.4;bip.position.lerp(new T.Vector3(bx,P.pos.y+2.35+Math.sin(tt*2.2)*.16,bz),1-Math.exp(-dt*4));bip.h.rotation.y=tt*30;bip.lookAt(cam.position.x,bip.position.y,cam.position.z);
 if(falando>0){falando-=dt;if(falando<=0){if(fila.length)prox();else $('bip').hidden=true}}
 M.agua.offset.set(tt*.006,tt*.004);nuvens.forEach((n,i)=>{n.position.x+=dt*(.25+i%3*.12);if(n.position.x>95)n.position.x=-95});
 M.climaQuadro?.(dt,tt);sol.position.set(P.pos.x+16,P.pos.y+30,P.pos.z+15);sol.target.position.set(P.pos.x,P.pos.y,P.pos.z-4);M.ceu.position.copy(cam.position);M.quadro(dt,tt);camera(dt)};
function laco(t){requestAnimationFrame(laco);const dt=Math.min(.045,(t-ant)/1000||.016);ant=t;if(!M.pausa){M.avanca(dt)}rend.render(cena,cam);if(dt>.036){if(++lento>50&&dens>.75){dens=Math.max(.75,dens*.8);rend.setPixelRatio(dens);tam();if(dens<.9)rend.shadowMap.autoUpdate=true;lento=0}}else lento=Math.max(0,lento-1)}
M.liga=()=>requestAnimationFrame(laco);
M.dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
return M})();
