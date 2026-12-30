// PROFESSOR: escolhe o jeito de explicar, troca quando não funciona e confere com um desafio novo.
// Não é IA ao vivo: ele guarda, por assunto, qual jeito me fez acertar o desafio seguinte, e começa por esse.
(()=>{
const {$}=M,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},ORD=['demo','simples','dia','empresa','mao'];
const real=M.temaReal=t=>AULA_DE[t]?AULA_DE[t].slice().sort((a,b)=>(M.notaTema(a)??.5)-(M.notaTema(b)??.5))[0]:t;
M.temAula=t=>!!AULAS[real(t)];
const dados=t=>{const D=M.save.dm=M.save.dm||{};const x=D[t]=D[t]||M.dominioDe(t);return x.j=x.j||{}};
/* j[jeito]=[vezes, acertos no desafio, última vez, deu certo na última]. Jeito novo tem crédito de 1 em 2; se o último falhou, ele perde a vez */
const nota=(j,k,ult)=>{const[v,a]=j[k]||[0,0];return(a+1)/(v+2)-(k===ult&&!j[k][3]?1:0)-ORD.indexOf(k)*.01};
/* travou: 2 erros ou mais nas 5 últimas respostas do assunto. Aí não adianta outro exemplo: volta para o começo, com história */
M.travou=t=>!!window.ZERO?.[real(t)]&&(M.dominioDe(real(t)).h.slice(-5).match(/[EL]/g)||[]).length>=2;
M.escolheJeito=(t,usados=[])=>{const j=dados(t),ult=Object.entries(j).sort((a,b)=>b[1][2]-a[1][2])[0]?.[0];if(window.ZERO?.[t]&&!usados.includes('zero')&&(usados.length||M.travou(t))&&!(ult==='zero'&&!j.zero[3]))return'zero';const l=ORD.filter(k=>!usados.includes(k)&&(k!=='mao'||M.GERA[t]));return(l.length?l:ORD.slice(0,4)).sort((a,b)=>nota(j,b,ult)-nota(j,a,ult))[0]};
M.creditaAula=(tema,jeito,ok)=>{if(!jeito)return;const j=dados(real(tema)),x=j[jeito]=j[jeito]||[0,0,0];x[0]++;if(ok)x[1]++;x[2]=Math.max(Date.now(),...Object.values(j).map(v=>v[2]+1));x[3]=ok?1:0;M.salva()};
/* desafio novo e mais fácil, com os números sorteados na hora */
M.desafio=(tema,jeito)=>{const t=real(tema);if(!M.GERA[t])return null;M.treinoFacil=true;let q;try{q=M.GERA[t]()}finally{M.treinoFacil=false}return{...q,desafio:1,aula:jeito}};
let tema='',jeito='',usados=[],fimFn=null,feito=false,viu='',antes=false;
const fala=(t,sim)=>{const p=$('pfala');p.textContent=t;p.className=sim?'sim':'';M.diz(t)};
function mostra(k){jeito=k;feito=false;if(!usados.includes(k))usados.push(k);$('ptit').textContent=tema;
 $('pjeitos').replaceChildren(...(ZERO[tema]?['zero']:[]).concat(ORD).filter(x=>x!=='mao'||M.GERA[tema]).map(x=>{const b=el('button','',JEITOS[x]);b.type='button';b.setAttribute('aria-pressed',x===k);b.onclick=()=>mostra(x);return b}));$('plab').replaceChildren();
 if(k==='mao'){const q=M.desafio(tema,'mao');sai();M.abreBancada(q,()=>{viu='mao';volta(true)});return}
 if(k==='zero'){M.zero($('plab'),tema,(t,sim,curta)=>{fala(t,sim);if(curta)$('pfala').textContent=curta},()=>{feito=true;viu=k;barra()});return barra()}
 const a=AULAS[tema][k];let est=null;est=M.lab($('plab'),a.lab,()=>{if(est&&!feito&&a.ok(est.estado())){feito=true;viu=k;M.som('certo');fala(a.fim,true);barra()}});
 fala(a.f.join(' ')+' '+a.t);barra()}
/* o botão de seguir só acende depois que eu fiz a ação: ver sem mexer não ensina */
function barra(){const b=(t,f,c)=>{const e=el('button',c||'ok',t);e.type='button';e.onclick=f;return e},ir=b(fimFn?'Agora o desafio':'Entendi',()=>{sai();volta(true)});ir.disabled=!feito;$('pbot').replaceChildren(ir,...(!fimFn&&feito&&M.modo==='menu'&&M.GERA[tema]?[b('Treinar agora',()=>{const t=tema;sai();M.vaiPara('treino:'+t)})]:[]),b('Ainda não entendi',()=>mostra(M.escolheJeito(tema,usados)),'sec'),b('Ouvir de novo',()=>M.diz($('pfala').textContent),'sec'),b(jeito==='zero'?'Começar de novo':'Repetir a demonstração',()=>mostra(jeito),'sec'))}
function sai(){M.calaVoz();$('prof').hidden=true;M.prof=false;M.pausa=antes}
function volta(visto){const f=fimFn;fimFn=null;f?.(viu||jeito,visto)}
M.professor=(t,{fim,jeito:k,evita=[]}={})=>{t=real(t);if(!AULAS[t])return false;tema=t;usados=evita.slice();viu='';fimFn=fim||null;antes=!!M.pausa;M.prof=true;M.pausa=true;for(const x in M.tec)M.tec[x]=0;$('prof').hidden=false;$('bip').hidden=true;mostra(k||M.escolheJeito(t,usados));$('pfec').focus({preventScroll:true});return true};
M.fechaProf=()=>{if(!M.prof)return;sai();volta(false)};$('pfec').onclick=M.fechaProf;
/* tecla N, em qualquer lugar: "não entendi" */
M.teclaN=()=>{if(M.bancada||M.aberto||M.prof||!$('fim').hidden||M.modo==='menu')return;const a=M.arena();if(a){if(!a.q||a.comeca||a.modo==='prova'||$('painel').hidden)return;if(a.espera)return M.aula();a.ajuda=a.q.id;return M.professor(a.q.tema)}const t=FASE.temas?.[Math.min(M.prog(),FASE.temas.length-1)];if(t)M.professor(t)};
addEventListener('keydown',e=>{if(M.prof&&e.key==='Escape'){e.stopImmediatePropagation();return M.fechaProf()}if(e.code==='KeyN'&&!e.repeat&&!e.ctrlKey&&!e.target?.closest?.('textarea,input'))M.teclaN()});
for(const i of['bnao','bexp','cexp'])$(i).onclick=e=>{e.currentTarget.blur();M.teclaN()};
const v=$('bvel'),pv=()=>v.textContent=M.num(M.vel())+'×';v.onclick=()=>{M.trocaVel();pv();v.blur();M.repete()};pv();
})();
