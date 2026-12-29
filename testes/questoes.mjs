// Confere todas as questões: formato, IDs, letra certa e, quando há SQL, a resposta executando o código.
import fs from 'node:fs';import vm from 'node:vm';import{createRequire}from'node:module';
const require=createRequire(import.meta.url),SQL=await require('sql.js')(),html=fs.readFileSync('site/index.html','utf8'),w={};w.window=w;vm.createContext(w);
for(const f of['js/plano.js',...[...html.matchAll(/src="(js\/questoes-[^"?]+)/g)].map(m=>m[1])])vm.runInContext(fs.readFileSync('site/'+f,'utf8'),w,{filename:f});
const erros=[],erro=(q,t)=>erros.push(`${q?.id||'geral'}: ${t}`),ids=new Set(),letras=[0,0,0,0,0];
const d=new SQL.Database();for(const[n,t]of Object.entries(w.TABELAS)){d.run(`CREATE TABLE ${n}(${t.cols.map((c,i)=>c+(typeof t.rows[0][i]==='number'?' INTEGER':' TEXT')).join(',')})`);for(const r of t.rows)d.run(`INSERT INTO ${n} VALUES(${r.map(()=>'?').join(',')})`,r);for(const r of t.rows)if(r.length!==t.cols.length)erro(null,`linha torta na tabela ${n}`)}
const roda=s=>d.exec(s)[0]?.values||[];
for(const q of w.QUESTOES){
 if(!q.id||ids.has(q.id))erro(q,'ID vazio ou repetido');ids.add(q.id);
 if(!q.tema||!q.p||!q.fase)erro(q,'falta tema, pergunta ou fase');if(!w.FASES.some(f=>f.id===q.fase))erro(q,`fase ${q.fase} não está em FASES`);
 if(q.alt?.length!==5||new Set(q.alt).size!==5)erro(q,'precisa de 5 alternativas diferentes');if(q.porque?.length!==5||q.porque.some(x=>!x))erro(q,'precisa de 5 explicações');if(!(q.c>=0&&q.c<5))erro(q,'letra certa inválida');letras[q.c]++;
 for(const t of q.tab||[])if(!w.TABELAS[t])erro(q,`tabela ${t} não existe`);
 try{if(q.sql&&String(roda(q.sql)[0]?.[0])!==String(q.espera))erro(q,`SQL deu ${roda(q.sql)[0]?.[0]}, esperava ${q.espera}`);
  if(q.codigo&&/^\s*SELECT/i.test(q.codigo)){const l=roda(q.codigo);if(q.fixa&&String(l.length)!==q.alt[q.c])erro(q,`a consulta devolve ${l.length} linhas, o gabarito diz ${q.alt[q.c]}`)}}catch(e){erro(q,'SQL não roda: '+e.message)}
}
for(const f of w.FASES){const n=w.QUESTOES.filter(q=>q.fase===f.id).length;if(n<7)erro(null,`a fase ${f.id} tem ${n} questões; o chefe precisa de 7`);if(!fs.existsSync('site/'+f.arq))erro(null,`não achei ${f.arq}`)}
const hoje=fs.readFileSync('site/js/hoje.js','utf8');vm.runInContext(hoje,w);if(!/^\d{4}-\d\d-\d\d$/.test(w.HOJE.data)||w.HOJE.missoes?.length<1)erro(null,'hoje.js sem data ou missões');for(const m of w.HOJE.missoes)if(m.ir?.startsWith('mao:')&&!ids.has(m.ir.slice(4)))erro(null,`missão aponta para questão que não existe: ${m.ir}`);
if(erros.length){console.error('ERROS\n'+erros.join('\n'));process.exit(1)}console.log(`${w.QUESTOES.length} questões conferidas. Certas por posição, de A a E: ${letras.join(', ')}`);
