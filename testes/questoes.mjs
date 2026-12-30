// Confere todas as questões: formato, IDs, letra certa e, quando há SQL, a resposta executando o código.
import fs from 'node:fs';import vm from 'node:vm';import{createRequire}from'node:module';
const require=createRequire(import.meta.url),SQL=await require('sql.js')(),html=fs.readFileSync('site/index.html','utf8'),w={};w.window=w;vm.createContext(w);
for(const f of['js/plano.js','js/edital.js','js/frases.js',...[...html.matchAll(/src="(js\/questoes-[^"?]+)/g)].map(m=>m[1])])vm.runInContext(fs.readFileSync('site/'+f,'utf8'),w,{filename:f});
const erros=[],erro=(q,t)=>erros.push(`${q?.id||'geral'}: ${t}`),ids=new Set(),letras=[0,0,0,0,0];
const soma=v=>v.reduce((a,b)=>a+b,0),EST={media:v=>soma(v)/v.length,mediana:v=>{const s=[...v].sort((a,b)=>a-b),m=s.length/2|0;return s.length%2?s[m]:(s[m-1]+s[m])/2},moda:v=>[...new Set(v)].sort((a,b)=>v.filter(x=>x===b).length-v.filter(x=>x===a).length)[0],dp:v=>{const m=soma(v)/v.length;return Math.sqrt(soma(v.map(x=>(x-m)*(x-m)))/v.length)},num:n=>String(Math.round(n*100)/100).replace('.',','),mil:n=>String(Math.round(n)).replace(/(\d)(?=(\d{3})+$)/g,'$1.'),perto:(a,b)=>Math.abs(a-b)<1e-9,pct:x=>String(Math.round(x*1e4)/100).replace('.',',')+'%',fr:(a,b)=>{const m=(x,y)=>y?m(y,x%y):x,d=m(a,b);return a/d+'/'+b/d}},B=[true,false],PQ=B.flatMap(p=>B.map(q=>[p,q])),PQR=PQ.flatMap(l=>B.map(r=>[...l,r])),se=(p,q)=>!p||q;
/* lógica: testa todos os casos. negaT usa todos os grupos de 1 a 3 pessoas */
Object.assign(EST,{se,sempre:(g,f)=>PQ.filter(l=>g(...l)).every(l=>f(...l)),sempre3:(g,f)=>PQR.filter(l=>g(...l)).every(l=>f(...l)),igual:(f,g)=>PQ.every(l=>f(...l)===g(...l)),nega:(f,g)=>PQ.every(l=>f(...l)!==g(...l)),modas:v=>{const n=x=>v.filter(y=>y===x).length,m=Math.max(...v.map(n));return[...new Set(v)].filter(x=>n(x)===m)},tudo4:(g,f)=>PQR.flatMap(l=>B.map(s=>[...l,s])).filter(l=>g(...l)).every(l=>f(...l)),PQ,negaT:(f,g)=>[...B.map(b=>[b]),...PQ,...PQR].every(l=>f(l)!==g(l))});
const d=new SQL.Database();for(const[n,t]of Object.entries(w.TABELAS)){d.run(`CREATE TABLE ${n}(${t.cols.map((c,i)=>c+(typeof t.rows[0][i]==='number'?' INTEGER':' TEXT')).join(',')})`);for(const r of t.rows)d.run(`INSERT INTO ${n} VALUES(${r.map(()=>'?').join(',')})`,r);for(const r of t.rows)if(r.length!==t.cols.length)erro(null,`linha torta na tabela ${n}`)}
const roda=s=>d.exec(s)[0]?.values||[];
for(const q of w.QUESTOES){
 if(!q.id||ids.has(q.id))erro(q,'ID vazio ou repetido');ids.add(q.id);
 if(!q.tema||!q.p||!q.fase)erro(q,'falta tema, pergunta ou fase');if(!w.FASES.some(f=>f.id===q.fase))erro(q,`fase ${q.fase} não está em FASES`);
 if(q.alt?.length!==5||new Set(q.alt).size!==5)erro(q,'precisa de 5 alternativas diferentes');if(q.porque?.length!==5||q.porque.some(x=>!x))erro(q,'precisa de 5 explicações');if(!(q.c>=0&&q.c<5))erro(q,'letra certa inválida');letras[q.c]++;
 for(const t of q.tab||[])if(!w.TABELAS[t])erro(q,`tabela ${t} não existe`);
 /* estatística: calcula a certa, ou confere frase por frase se é verdadeira ou falsa */
 try{const X={...EST,...(q.vars||{})},f=e=>new Function(...Object.keys(X),'return '+e)(...Object.values(X)),inv=/INCORRETA|EXCETO/.test(q.p);
  if(q.calc){const r=f(q.calc),t=typeof r==='string'?r:EST.num(r);if(t.replace(/,0$/,'')!==q.alt[q.c].replace(/,0$/,''))erro(q,`a conta dá ${t}, o gabarito diz ${q.alt[q.c]}`)}
  const vf=q.vf?q.vf.map(e=>!!f(e)):q.vfsql?q.vfsql.map(s=>!!roda(s)[0]?.[0]):null;if(vf&&(vf.length!==5||vf.some((x,i)=>x!==(inv?i!==q.c:i===q.c))))erro(q,'verdadeiro ou falso não bate: '+vf);
  if(q.filtros){const l=q.alt.map(a=>roda(`SELECT nome FROM ${q.filtros} WHERE ${a}`).join(','));if(l.some((x,i)=>(x===q.espera)!==(i===q.c)))erro(q,'filtros: '+l.join(' | '))}
  if(q.nv>=3&&!q.ctx)erro(q,'degrau 3 ou mais precisa de texto (ctx)');if(q.fase!=='e1-sql'&&!q.calc&&!q.vf&&!q.sql&&!q.vfsql)erro(q,'sem conferência automática (calc ou vf)');
  if(q.sql&&String(roda(q.sql)[0]?.[0])!==String(q.espera))erro(q,`SQL deu ${roda(q.sql)[0]?.[0]}, esperava ${q.espera}`);
  if(q.codigo&&/^\s*SELECT/i.test(q.codigo)){const l=roda(q.codigo);if(/linhas/.test(q.p)&&q.fixa&&String(l.length)!==q.alt[q.c])erro(q,`a consulta devolve ${l.length} linhas, o gabarito diz ${q.alt[q.c]}`)}}catch(e){erro(q,'SQL não roda: '+e.message)}
}
for(const f of w.FASES){const n=w.QUESTOES.filter(q=>q.fase===f.id&&!q.prova).length;if(n<7)erro(null,`a fase ${f.id} tem ${n} questões; o chefe precisa de 7`);if(!fs.existsSync('site/'+f.arq))erro(null,`não achei ${f.arq}`)}
/* prova de domingo: cada afirmativa é conferida, e todo assunto precisa de frases e de um caso guardado */
const conf=e=>e.startsWith('S:')?!!roda(e.slice(2))[0]?.[0]:!!new Function(...Object.keys(EST),'return '+e)(...Object.values(EST)),temas=[...new Set(w.QUESTOES.map(q=>q.tema))].filter(t=>t!=='Tudo junto'),emGrupo=Object.values(w.GRUPOS).flat();let nf=0;
for(const t of temas){const l=w.FRASES[t]||[];if(l.length<4||!l.some(x=>x[1])||!l.some(x=>!x[1]))erro(null,`${t}: precisa de 4 frases ou mais em frases.js, com verdadeiras e falsas`);if(!emGrupo.includes(t))erro(null,`${t}: falta em GRUPOS`);
 for(const[x,v,pq,e]of l){nf++;if(!x||!pq||!/[.]$/.test(x))erro(null,`${t}: frase torta: ${x}`);try{if(conf(e)!==!!v)erro(null,`${t}: a conferência discorda de "${x}"`)}catch(m){erro(null,`${t}: "${x}" não roda: ${m.message}`)}}}
if(!Object.values(w.GRUPOS).flat().every(t=>w.FRASES[t]))erro(null,'GRUPOS tem assunto sem frases');
/* edital: nenhum tópico esquecido, e nada novo depois da semana 11 */
const mapa=[...new Set([...fs.readFileSync('docs/mapa-do-edital.md','utf8').matchAll(/\*\*([GE]\d\.\d\d)\*\*(?!.*título de grupo)/g)].map(m=>m[1]))].sort(),ed=w.EDITAL.map(t=>t[0]).sort();if(mapa.join()!==ed.join())erro(null,'edital.js difere do mapa: '+[...mapa.filter(x=>!ed.includes(x)),...ed.filter(x=>!mapa.includes(x))]);for(const t of w.EDITAL)if(!(t[2]>=1&&t[2]<=11))erro(null,`${t[0]}: semana ${t[2]} fora de 1 a 11`);for(const x of w.EDITAL_COMPLETO)if(!ed.includes(x))erro(null,`EDITAL_COMPLETO: ${x} não existe`);
const hoje=fs.readFileSync('site/js/hoje.js','utf8');vm.runInContext(hoje,w);if(!/^\d{4}-\d\d-\d\d$/.test(w.HOJE.data)||w.HOJE.missoes?.length<1)erro(null,'hoje.js sem data ou missões');for(const m of w.HOJE.missoes)if(m.ir?.startsWith('mao:')&&!ids.has(m.ir.slice(4)))erro(null,`missão aponta para questão que não existe: ${m.ir}`);
if(erros.length){console.error('ERROS\n'+erros.join('\n'));process.exit(1)}console.log(`${w.QUESTOES.length} questões e ${nf} afirmativas conferidas. ${w.EDITAL.length} tópicos do edital com semana marcada. Certas por posição, de A a E: ${letras.join(', ')}`);
