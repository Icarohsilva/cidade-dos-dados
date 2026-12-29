// TREINO INFINITO: cria tabelas e perguntas novas a cada rodada, com a resposta calculada. Não gasta tokens.
(()=>{
const R=n=>Math.random()*n|0,um=l=>l[R(l.length)],emb=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=R(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
const GENTE=['Ana','Beto','Caio','Duda','Elis','Fábio','Gabi','Hugo','Íris','João','Lia','Max'],UF=['MG','SP','RJ','BA','PR'];
const nivel=t=>{const s=M.save.tr?.[t];return Math.min(3,((s?.ok||0)/8|0))};
/* 5 números diferentes, em ordem, com a certa dentro; explica os erros conhecidos */
function numeros(certo,erros,porqueCerto){const pos=Math.min(R(5),certo),ks=[...new Set(erros.map(e=>e[0]).filter(v=>v>=0&&v!==certo))],lado=(l,n,d)=>{const s=new Set(l.slice(0,n));for(let k=1;s.size<n;k++)s.add(certo+d*k);return[...s]};
 // pos = quantas opções menores que a certa: a letra certa varia de A a E
 const l=[...lado(ks.filter(v=>v<certo),pos,-1),certo,...lado(ks.filter(v=>v>certo),4-pos,1)].sort((a,b)=>a-b);
 return{alt:l.map(String),c:l.indexOf(certo),fixa:1,porque:l.map(v=>v===certo?porqueCerto:(erros.find(e=>e[0]===v)||[0,'Refaça na bancada, uma linha por vez.'])[1])}}
const base=(tema,x)=>({id:'treino-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),tema,...x});
function where(){const n=6+nivel('WHERE'),nomes=emb(GENTE).slice(0,n),rows=nomes.map(x=>[x,um(UF.slice(0,3)),(1+R(9))*100]),uf=um(rows)[1],lim=(3+R(4))*100,ou=R(2)===1,op=ou?'OR':'AND';
 const a=rows.filter(r=>r[1]===uf).length,b=rows.filter(r=>r[2]>=lim).length,e=rows.filter(r=>r[1]===uf&&r[2]>=lim).length,o=a+b-e,certo=ou?o:e;
 return base('WHERE',{tab:['contas'],dados:{contas:{cols:['dono','uf','saldo'],rows}},codigo:`SELECT * FROM contas\nWHERE uf = '${uf}' ${op} saldo >= ${lim}`,p:'Quantas linhas essa consulta devolve?',
  ...numeros(certo,ou?[[e,'É só quem cumpre as duas. OR aceita uma só.'],[a+b,'Contou duas vezes quem cumpre as duas.'],[a,`É só quem é de ${uf}.`],[b,'É só quem passa no saldo.']]:[[o,'Isso seria com OR.'],[a,`É só quem é de ${uf}. Faltou o saldo.`],[b,'É só quem passa no saldo. Faltou a UF.'],[n,'É a tabela inteira.']],ou?`${a} de ${uf}, mais ${b-e} que passam só no saldo.`:`${certo} ${certo===1?'cumpre':'cumprem'} as duas regras.`),
  mao:{t:'filtro',tab:'contas',op,c:[{txt:`uf = '${uf}'`,col:1,f:r=>r[1]===uf},{txt:`saldo >= ${lim}`,col:2,f:r=>r[2]>=lim}]}})}
function join(){const n=4+(nivel('JOIN')>1?1:0),m=4+nivel('JOIN'),cli=emb(GENTE).slice(0,n).map((x,i)=>[i+1,x]),pix=Array.from({length:m},()=>[1+R(n+1),(1+R(20))*10]).sort((a,b)=>a[0]-b[0]),esq=R(3)>0,t=esq?'LEFT':'INNER';
 const pares=pix.filter(p=>p[0]<=n).length,sem=cli.filter(c=>!pix.some(p=>p[0]===c[0])).length,certo=esq?pares+sem:pares;
 return base('JOIN',{tab:['clientes_bc','pix'],dados:{clientes_bc:{cols:['id','nome'],rows:cli},pix:{cols:['cliente_id','valor'],rows:pix}},codigo:`SELECT c.nome, p.valor\nFROM clientes_bc c\n${t} JOIN pix p ON p.cliente_id = c.id`,p:'Quantas linhas voltam?',
  ...numeros(certo,esq?[[pares,'Isso é o INNER. No LEFT, quem não tem par também fica.'],[n,'É o número de clientes. Quem tem dois pix aparece duas vezes.'],[n+m,'O JOIN não soma as tabelas.'],[m,'É o número de pix.']]:[[pares+sem,'Isso é o LEFT. O INNER joga fora quem não tem par.'],[m,'É o total de pix. Veja se todos têm cliente.'],[n,'É o número de clientes.'],[n+m,'O JOIN não soma as tabelas.']],esq?`${pares} ${pares===1?'par':'pares'} e ${sem} sem par, com NULL.`:`São ${pares} pares de chave igual.`),
  mao:{t:'par',e:'clientes_bc',ek:0,en:1,d:'pix',dk:0,dv:1,tipo:t}})}
function lojas(){const nomes=emb(['Pix','TED','Boleto','Cartão','Saque']).slice(0,3+(nivel('GROUP BY')>1?1:0)),q=emb([1,2,3,4]).slice(0,nomes.length);return emb(nomes.flatMap((x,i)=>Array.from({length:q[i]},()=>[x,(1+R(30))*10])))}
function grupo(){const rows=lojas(),k=new Set(rows.map(r=>r[0])).size;return base('GROUP BY',{tab:['operacoes'],dados:{operacoes:{cols:['tipo','valor'],rows}},codigo:'SELECT tipo, COUNT(*)\nFROM operacoes\nGROUP BY tipo',p:'Quantas linhas essa consulta devolve?',...numeros(k,[[rows.length,'São as linhas antes de agrupar.'],[1,'1 seria sem GROUP BY: um total só.']],`São ${k} tipos diferentes. Cada um vira 1 linha.`),mao:{t:'grupo',tab:'operacoes',col:0}})}
function ordem(){const rows=lojas(),ct=[...new Set(rows.map(r=>r[0]))].map(x=>[x,rows.filter(r=>r[0]===x).length]),asc=R(2)===1,s=ct.slice().sort((a,b)=>asc?a[1]-b[1]:b[1]-a[1]),certo=s[0].join(', '),soma=rows.filter(r=>r[0]===s[0][0]).reduce((a,r)=>a+r[1],0);
 const erros=[...s.slice(1).reverse().map(x=>[x.join(', '),asc?'ASC começa no menor.':'DESC começa no maior.']),[`${s[0][0]}, ${soma}`,'Isso é a soma dos valores. COUNT conta linhas.'],[`${s[0][0]}, ${s[0][1]+4}`,'O nome está certo, a contagem não.'],['Nenhuma','A consulta devolve uma linha por tipo.']],u=[];for(const e of erros)if(u.length<4&&e[0]!==certo&&!u.some(x=>x[0]===e[0]))u.push(e);
 return base('ORDER BY',{tab:['operacoes'],dados:{operacoes:{cols:['tipo','valor'],rows}},codigo:`SELECT tipo, COUNT(*)\nFROM operacoes\nGROUP BY tipo\nORDER BY COUNT(*) ${asc?'ASC':'DESC'}`,p:'Qual linha aparece primeiro?',alt:[certo,...u.map(x=>x[0])],c:0,porque:[`${asc?'ASC: o menor':'DESC: o maior'} vem primeiro.`,...u.map(x=>x[1])],mao:{t:'grupo',tab:'operacoes',col:0,ord:asc?'ASC':'DESC'}})}
// distritos novos podem acrescentar geradores: M.GERA['Nome do tema']=()=>questão
M.GERA={WHERE:where,JOIN:join,'GROUP BY':grupo,'ORDER BY':ordem};
M.geraTreino=(n,tema)=>{const t=Object.keys(M.GERA);return Array.from({length:n},(_,i)=>M.GERA[M.GERA[tema]?tema:t[(i+R(2))%t.length]]())};
})();
