// CELULAR E INSTALAÇÃO: ajustes de tela de toque, botão "Instalar" e modo sem internet. O visual fica em css/celular.css.
(()=>{
const $=i=>document.getElementById(i);
document.querySelector('#menu h1 br')?.before(' ');
/* ---------- instalar e jogar sem internet ---------- */
const app=matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||navigator.standalone===true,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
let pede=null;const bi=document.createElement('button');bi.id='instalar';bi.textContent='Instalar o jogo';bi.hidden=app||!ios;$('mbanco').after(bi);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pede=e;bi.hidden=app});addEventListener('appinstalled',()=>{pede=null;bi.hidden=true});
const dica=()=>{if($('dicapp'))return;const d=document.createElement('div');d.id='dicapp';d.setAttribute('role','dialog');d.innerHTML='No iPhone: toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.<br>O progresso não vai junto: antes, copie o seu código em Meu dia, Como estou.<button type="button">Entendi</button>';d.lastChild.onclick=()=>d.remove();document.body.append(d)};
bi.onclick=async()=>{if(!pede)return dica();pede.prompt();await pede.userChoice.catch(()=>{});pede=null;bi.hidden=true};
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>{if(app&&window.VOZES)setTimeout(()=>r.active?.postMessage({vozes:[...VOZES]}),8000)}).catch(()=>{});
if(app)navigator.storage?.persist?.().catch(()=>{});
if(!window.M||!M.dedo)return;
/* ---------- tela de toque ---------- */
$('brep').textContent='↻';$('bacao').setAttribute('aria-label','Agir');
const bc=document.createElement('button');bc.id='bcam';bc.type='button';bc.setAttribute('aria-label','Centralizar a câmera');bc.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.600-5.900M4 4v4.500h4.500"/><circle cx="12" cy="12" r="2"/></svg>';bc.onclick=()=>M.centra();
$('hud').insertBefore(bc,$('painel'));
/* no celular não existe tecla: some com (E), (B), (Esc) dos botões */
const limpa=b=>{const n=[...b.childNodes].find(x=>x.nodeType===3&&/\s\((E|B|R|N|Esc)\)$/.test(x.data));if(n)n.data=n.data.replace(/\s\((E|B|R|N|Esc)\)$/,'')};
new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes){const e=n.nodeType===1?n:n.parentElement;if(!e)continue;const b=e.closest?.('button');if(b)limpa(b);e.querySelectorAll?.('button').forEach(limpa)}}).observe(document.body,{childList:true,subtree:true});document.querySelectorAll('button').forEach(limpa);
/* resultado sempre logo abaixo do letreiro */
const hud=$('hud'),let_=$('letreiro'),poe=()=>hud.style.setProperty('--lt',let_.hidden||!let_.offsetHeight?'90px':let_.offsetTop+let_.offsetHeight+'px');new ResizeObserver(poe).observe(let_);addEventListener('resize',poe);
/* pergunta: sobe o mundo para o que o painel não cobre, e rola até a explicação */
const pn=$('painel'),mostra=()=>{const h=innerHeight,w=innerWidth,b=pn.hidden||w>h?0:pn.offsetTop+pn.offsetHeight,d=Math.max(0,Math.min(.2,(b/h-.45)*.45));if(d)M.cam.setViewOffset(w,h,0,-d*h,w,h);else M.cam.clearViewOffset()};
new ResizeObserver(mostra).observe(pn);addEventListener('resize',()=>setTimeout(mostra));
const rola=()=>{for(const i of['qexp','qconf']){const e=$(i);if(e&&!e.hidden&&!pn.hidden)return e.scrollIntoView({block:'end'})}pn.scrollTop=0};new MutationObserver(()=>requestAnimationFrame(rola)).observe(pn,{attributes:true,subtree:true,attributeFilter:['hidden']});
addEventListener('contextmenu',e=>{if(!e.target.closest('textarea,input,#prog'))e.preventDefault()});
})();
