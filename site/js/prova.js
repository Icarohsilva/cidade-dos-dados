// PROVA DA SEMANA: domingo, com tudo o que já foi estudado, em formato diferente do treino.
// Três fontes: afirmativas (I, II, III e V/F, montadas na hora com FRASES), casos guardados só para a prova, e contas sorteadas.
(()=>{
const R=n=>Math.random()*n|0,emb=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=R(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
const SEG=200;/* a prova real dá 5 horas para 90 questões: 200 segundos cada */
const dia=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)},iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,mais=(s,n)=>{const d=dia(s);d.setDate(d.getDate()+n);return iso(d)};
/* assunto estudado: já respondi algo dele, ou venci todos os poderes da fase */
M.estudados=()=>[...new Set(QUESTOES.map(q=>q.tema))].filter(t=>(FRASES[t]||M.GERA[t])&&(M.notaTema(t)!=null||QUESTOES.some(q=>q.tema===t&&!q.prova&&M.prog(q.fase)>=(FASES.find(f=>f.id===q.fase)?.poderes||9))));
/* abre no domingo; quem perdeu ainda pode fazer até quarta. A chave é a segunda-feira da semana */
M.provaEstado=()=>{const h=M.dia(),w=dia(h).getDay(),seg=mais(h,-((w+6)%7)),pv=M.save.pv||{},temas=M.estudados().length,dom=mais(seg,6),br=dom.slice(8)+'/'+dom.slice(5,7);
 if(!temas)return{aberta:false,temas,txt:'Prova da semana'};if(w===0)return pv[seg]?{aberta:false,temas,chave:seg,txt:`Prova feita: ${pv[seg].ok} de ${pv[seg].tot}`}:{aberta:true,temas,chave:seg,txt:'Prova da semana: é hoje!'};
 const ant=mais(seg,-7);if(w<=3&&mais(ant,6)>=INICIO&&!pv[ant])return{aberta:true,temas,chave:ant,txt:'Prova de domingo: ainda dá tempo'};return{aberta:false,temas,txt:`Prova no domingo, ${br}`}};
/* ---- afirmativas ---- */
const grupoDe=t=>Object.keys(GRUPOS).find(g=>GRUPOS[g].includes(t)),ROM=['I','II','III'];
const COMBO=[['I, apenas.',[1,0,0]],['II, apenas.',[0,1,0]],['III, apenas.',[0,0,1]],['I e II, apenas.',[1,1,0]],['I e III, apenas.',[1,0,1]],['II e III, apenas.',[0,1,1]],['I, II e III.',[1,1,1]]],VF=[0,1,2,3,4,5,6,7].map(n=>{const v=[n&4?1:0,n&2?1:0,n&1?1:0];return[v.map(x=>x?'V':'F').join(' – ')+'.',v]}).reverse();
M.afirmativas=(t,vf,temas=[t],usadas=new Set())=>{const g=grupoDe(t);if(!g)return null;const pega=l=>l.flatMap(k=>FRASES[k].map(f=>({f,k}))).filter(x=>!usadas.has(x.f[0]));
 const meu=emb(pega([t])),outro=emb(pega(GRUPOS[g].filter(k=>k!==t&&temas.includes(k))));let l=null;for(let i=0;i<40&&!l;i++){const a=emb(meu),c=emb([...a.slice(0,2),...outro.slice(0,1),...a.slice(2)].slice(0,3));if(c.length===3&&(vf||c.some(x=>x.f[1])))l=c}if(!l)return null;l.forEach(x=>usadas.add(x.f[0]));
 const r=l.map(x=>x.f[1]),L=vf?VF:COMBO,certa=L.find(x=>x[1].join()===r.join()),alt=[certa,...emb(L.filter(x=>x!==certa)).slice(0,4)].sort((a,b)=>L.indexOf(a)-L.indexOf(b));
 const fala=(x,i)=>`${ROM[i]}: "${x.f[0]}" é ${x.f[1]?'verdadeira':'falsa'}. ${x.f[2]}`;
 return{id:'treino-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),tema:t,tab:[],codigo:'',nv:4,fixa:1,ctx:`Com relação a ${g}, ${vf?'avalie se as afirmativas a seguir são verdadeiras (V) ou falsas (F).':'analise as afirmativas a seguir.'}\n`+l.map((x,i)=>`${ROM[i]}. ${x.f[0]}`).join('\n'),p:vf?'As afirmativas são, respectivamente:':'Está correto o que se afirma em:',
  alt:alt.map(x=>x[0]),c:alt.indexOf(certa),porque:alt.map(x=>{if(x===certa)return l.map(fala).join(' ');const i=x[1].findIndex((v,k)=>v!==r[k]);return fala(l[i],i)})}};
/* ---- montagem ---- */
M.montaProva=()=>{const temas=M.estudados();if(!temas.length)return[];const sem=SEMANAS.filter(s=>s[0]<=M.dia()).length,n=sem>=5?20:Math.max(10,Math.min(20,temas.length)),fraco=temas.slice().sort((a,b)=>(M.notaTema(a)??.5)-(M.notaTema(b)??.5));
 /* todo assunto estudado cai pelo menos uma vez; as vagas que sobram vão para os mais fracos */
 const l=temas.length>n?fraco.slice(0,n):[...temas];for(let i=0;l.length<n;i++)l.push(fraco[i%fraco.length]);const ordem=emb(l),usadas=new Set(),ids=new Set(),q=[];
 const caso=t=>{const nova=QUESTOES.filter(x=>x.tema===t&&!M.save.q[x.id]&&!ids.has(x.id)),x=emb(nova.filter(x=>x.prova))[0]||emb(nova.filter(x=>M.nv(x)>=4))[0];if(x)ids.add(x.id);return x||null},conta=t=>M.GERA[t]?.()||null,af=(t,v)=>FRASES[t]?M.afirmativas(t,v,temas,usadas):null;
 ordem.forEach((t,i)=>{const f=[()=>af(t,0),()=>caso(t),()=>conta(t),()=>af(t,1),()=>caso(t)],k=i%5;q.push(f[k]()||caso(t)||conta(t)||af(t,0))});return q.filter(Boolean)};
/* ---- parar e continuar: a prova é guardada neste aparelho a cada resposta ---- */
const CH=()=>M.CHAVE+(M.conta?':'+M.conta.id:'')+':prova',guarda=x=>{try{x?localStorage.setItem(CH(),JSON.stringify(x)):localStorage.removeItem(CH())}catch(e){}};
const magro=q=>QUESTOES.some(x=>x.id===q.id)?{id:q.id}:{...q,mao:q.mao?.t==='conta'?q.mao:undefined},cheio=q=>q.p?q:QUESTOES.find(x=>x.id===q.id);
M.abreProva=()=>{const chave=M.provaEstado().chave;let s=null;try{s=JSON.parse(localStorage.getItem(CH()))}catch(e){}
 if(s?.chave===chave&&s.i<s.fila.length){const fila=s.fila.map(cheio);if(fila.every(Boolean))return{chave,fila,i:s.i,feitas:s.i,certas:s.certas,porDisc:s.porDisc,gasto:s.gasto,limite:fila.length*SEG,vistas:new Set(fila.slice(0,s.i).map(q=>q.id)),erros:s.erros.map(([i,k])=>({q:fila[i],k}))}}
 const fila=M.montaProva();guarda({chave,fila:fila.map(magro),i:0,certas:0,porDisc:{},gasto:0,erros:[]});return{chave,fila,porDisc:{},gasto:0,limite:fila.length*SEG}};
const discDe=t=>QUESTOES.find(q=>q.tema===t&&/^[GE]\d/.test(q.id))?.id.slice(0,2);
M.guardaProva=(a,q,ok)=>{const d=a.porDisc[discDe(q.tema)]=a.porDisc[discDe(q.tema)]||[0,0];if(ok)d[0]++;d[1]++;guarda({chave:a.chave,fila:a.fila.map(magro),i:a.i,certas:a.certas,porDisc:a.porDisc,gasto:Math.round(M.tempo-a.tp),erros:a.erros.map(e=>[a.fila.indexOf(e.q),e.k])})};
/* só a primeira nota da semana vale */
M.encerraProva=(a,s)=>{const pv=M.save.pv=M.save.pv||{},primeira=!!a.chave&&!pv[a.chave];if(primeira)pv[a.chave]={ok:a.certas,tot:a.feitas,s,d:a.porDisc,dt:M.dia()};guarda(null);M.salva();return{primeira,partes:Object.entries(a.porDisc).map(([d,[o,t]])=>`${DISCS.find(x=>x[0]===d)?.[1]||d}: ${o} de ${t}`).join('. ')+'.'}};
/* ---- cobertura do edital ---- */
M.cobertura=()=>{const com=new Set(QUESTOES.map(q=>q.id.slice(0,5))),st=id=>EDITAL_COMPLETO.includes(id)?2:com.has(id)?1:0,sem=SEMANAS.filter(s=>s[0]<=M.dia()).length;return{st,total:EDITAL.length,comecou:EDITAL.filter(t=>st(t[0])).length,completo:EDITAL_COMPLETO.length,semana:EDITAL.filter(t=>t[2]<=sem).length,questoes:QUESTOES.length}};
})();
