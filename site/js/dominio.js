// DOMÍNIO: mede se eu aprendi, não se eu terminei. Guarda, por assunto (tema), como foi cada resposta.
// Códigos do histórico "h", do mais velho para o mais novo:
//   S acerto com certeza | D acerto com dúvida | K acerto no chute | A acerto com ajuda | E erro | L erro com certeza (achava que sabia)
(()=>{
const PESO={S:1,D:.6,K:.25,A:.3,E:0,L:0};
/* assuntos fáceis de confundir. Questão com o campo "par" entra no mesmo grupo */
window.PARES={'inner-left':'INNER JOIN x LEFT JOIN','and-or':'AND x OR','where-having':'WHERE x HAVING','media-mediana':'média x mediana','soma-mult':'somar x multiplicar','desvio-variancia':'desvio padrão x variância','inversao':'P(A | B) x P(B | A)','soma-produto':'somar x multiplicar chances','reciproca':'virar x virar e negar','demorgan':'negar E x negar OU'};
/* começa do que já existia no progresso antigo, sem apagar nada: acerto antigo vale como "dúvida", porque ninguém perguntou a confiança */
function antigo(tema){let h='',n=0;for(const q of QUESTOES)if(q.tema===tema){const s=M.save.q[q.id];if(s){h+='D'.repeat(Math.min(3,s.ok||0))+'E'.repeat(Math.min(3,(s.tot||0)-(s.ok||0)));n+=s.tot||0}}const t=M.save.tr?.[tema];if(t){h+='D'.repeat(Math.min(3,t.ok))+'E'.repeat(Math.min(3,t.tot-t.ok));n+=t.tot}return{tot:n,h:h.slice(-12),dias:[],sit:[],ts:0,j:{}}}
const le=tema=>M.save.dm?.[tema]||antigo(tema);
M.dominioDe=le;
/* chame ANTES de mexer em save.q ou save.tr, para a semente sair do estado antigo */
M.registra=(tema,{ok,conf,aj,id,t})=>{const D=M.save.dm=M.save.dm||{},x=D[tema]=D[tema]||antigo(tema),c=ok?(aj?'A':conf||'D'):conf==='S'&&!aj?'L':'E';
 x.tot++;x.h=(x.h+c).slice(-12);t=Math.max(1,Math.min(180,Math.round(t||1)));x.ts=x.ts?Math.round(x.ts*.7+t*.3):t;
 if(c==='S'){const h=M.dia();if(!x.dias.includes(h))x.dias=[...x.dias,h].slice(-5);const s=/^treino-/.test(id)?'treino':id;if(!x.sit.includes(s))x.sit=[...x.sit,s].slice(-8)}return c};
/* nota de 0 a 1, em que o recente pesa mais: erro velho deixa de condenar, acerto velho deixa de salvar */
M.notaTema=tema=>{const h=le(tema).h;let a=0,b=0;[...h].reverse().forEach((c,i)=>{const w=Math.pow(.8,i);a+=PESO[c]*w;b+=w});return b?a/b:null};
const NIVEIS=['Não vi ainda','Começando','Entendendo','Quase lá','Dominado'];
M.nivelTema=tema=>{const x=le(tema),n=M.notaTema(tema);if(n==null)return{n:0,t:NIVEIS[0],falta:'Jogue a fase deste assunto.'};const ult=x.h.slice(-6),s=[...ult].filter(c=>c==='S').length;
 const falta=/L/.test(ult.slice(-3))?'Você errou com certeza. Vale ver de outro jeito.':n<.45?'Peça outra explicação e refaça com calma.':s<4?'Falta acertar mais vezes com certeza e sem ajuda.':x.sit.length<3?'Falta acertar em situações diferentes.':x.dias.length<2?'Falta acertar de novo em outro dia.':n<.85?'Falta firmar: ainda há dúvida recente.':'';
 const k=!falta?4:n>=.7&&s>=3?3:n>=.45?2:1;return{n:k,t:NIVEIS[k],falta:falta||'Volta só de vez em quando, para não esquecer.'}};
/* todos os assuntos já tocados, do mais fraco ao mais forte */
M.dominio=()=>[...new Set(QUESTOES.map(q=>q.tema))].map(k=>({k,...M.nivelTema(k),p:M.notaTema(k),tot:le(k).tot,ts:le(k).ts,h:le(k).h})).filter(x=>x.n).sort((a,b)=>a.p-b.p||b.tot-a.tot);
/* dificuldade do treino: sobe quando eu firmo e DESCE quando eu tropeço */
M.nivelTreino=tema=>{if(M.treinoFacil)return-1;const x=le(tema),n=M.notaTema(tema);if(n==null)return 0;const base=Math.min(3,x.tot/8|0);return n<.45?0:n<.7?Math.min(1,base):base};
/* questões que eu já posso ver: de fase com todos os poderes ganhos, ou que já respondi, ou da fase em que estou */
M.liberadas=()=>{const f=new Set(FASES.filter(x=>M.prog(x.id)>=x.poderes).map(x=>x.id));if(!f.size)f.add(window.FASE?.id);return QUESTOES.filter(q=>q.prova?!!M.save.q[q.id]:f.has(q.fase)||M.save.q[q.id])};
M.temaLiberado=t=>{const q=QUESTOES.filter(q=>q.tema===t);return!q.length||q.some(x=>M.liberadas().includes(x))};
/* ---- leitura: degrau 1 (curtinho) a 5 (texto longo, no estilo da prova) ---- */
M.DEGRAUS=['','Frase curta','Situação curta','Enunciado médio','Texto longo','Estilo da prova'];
M.invertida=q=>/INCORRETA|EXCETO|\bNÃO\b/.test(q.p);
M.nv=q=>q.nv||(M.invertida(q)?2:1);
const lei=()=>{const l=M.save.lei=M.save.lei||{n:1,h:'',g:0};return l};
M.degrau=()=>M.save.lei?.n||1;
/* sobe com 4 acertos nos 5 últimos do degrau; desce com 4 erros nos 5 últimos */
M.leu=(q,ok)=>{const l=lei();if(M.nv(q)<l.n)return 0;l.h=(l.h+(ok?'1':'0')).slice(-5);const c=[...l.h].filter(x=>x==='1').length;if(l.n<5&&l.h.length>=4&&c>=4){l.n++;l.h='';return 1}if(l.n>1&&l.h.length===5&&c<=1){l.n--;l.h='';return-1}return 0};
/* leitura guiada: aparece a partir do degrau 3 e some depois de 4 acertos seguidos de primeira */
M.guia=q=>!!q.ctx&&M.nv(q)>=3&&lei().g<4;M.guiou=ok=>{const l=lei();l.g=ok?l.g+1:0;M.salva()};
/* ---- fila: fraco primeiro, parecidos lado a lado, sem repetir o mesmo assunto à toa ---- */
M.arruma=L=>{const r=L.map(q=>[q,(1-(M.notaTema(q.tema)??.5))+Math.random()*.25]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),o=[];while(r.length){const u=o[o.length-1];let i=0;if(u){const usouPar=o.length>1&&u.par&&o[o.length-2].par===u.par;i=u.par&&!usouPar?r.findIndex(q=>q.par===u.par):-1;if(i<0)i=r.findIndex(q=>q.tema!==u.tema);if(i<0)i=0}o.push(...r.splice(i,1))}return o};
/* ---- velocidade da voz ---- */
M.vel=()=>M.save.cfg?.vel||1;M.trocaVel=()=>{const l=[.8,1,1.25,1.5],v=l[(l.indexOf(M.vel())+1)%l.length];(M.save.cfg=M.save.cfg||{}).vel=v;M.salva();return v};
})();
