// Lista todas as frases que o Bip fala. Uso: node testes/falas.mjs > falas.json (o gerador ferramentas/voz.py lê este arquivo).
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';import{chromium}from'playwright';import{sobe}from'./servidor.mjs';
const JS=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../site/js');
/* textos fixos dentro de M.fala(...), carta(...) e msg(...), e nos campos fala: e fim: */
export function fixas(){const out=[];for(const f of fs.readdirSync(JS).filter(f=>f.endsWith('.js'))){const s=fs.readFileSync(path.join(JS,f),'utf8');
 for(const m of s.matchAll(/(?:M\.fala|M\.diz|\bcarta|\bmsg)\(/g)){let i=m.index+m[0].length,n=1,q='';const ini=i;for(;i<s.length&&n;i++){const c=s[i];if(q){if(c==='\\')i++;else if(c===q)q=''}else if(/['"`]/.test(c))q=c;else if(c==='(')n++;else if(c===')')n--}
  const l=[...s.slice(ini,i-1).matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`(?:[^`\\]|\\.)*`/g)].map(x=>x[1]??x[2]??'');if(m[0]==='carta(')out.push(l[1],l[3]);else out.push(...l)}
 for(const m of s.matchAll(/\b(?:fala|fim):'((?:[^'\\]|\\.)*)'/g))out.push(m[1]);for(const m of s.matchAll(/LJ\('\w+','([^']+)'\)/g))out.push(m[1])}
 return out.filter(x=>x&&/[a-zà-ú]{2}/.test(x)&&/[.!?]$/.test(x))}
/* textos montados na hora: roda dentro da página do jogo */
export function montadas(){const out=new Set(),p=(...l)=>l.forEach(x=>out.add(x)),N=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),T=TABELAS;
 // fase E1 SQL
 for(const[n,c,i]of T.clientes.rows){p(`${n} é de ${c}. Quero BH.`,`${n} não é de BH.`,`${n} é do ${c}. Não é BH nem SP.`);if(c==='BH'&&i<18)p(`${n} é de BH, mas tem ${i}. Com AND, precisa dos dois.`)}
 for(const a of N(1,5))for(const b of N(1,5))p(`Caixa ${a}, paciente ${b}. As chaves não batem.`);for(const l of['Sul','Norte','Leste'])p(`Essa caixa é do ${l}. Ponha com as iguais.`);
 // questões e treino
 const ord=[0,1,2,3,4],expl=q=>{p(M.leQuestao(q,ord),'Isso! Quase. O certo: Como você usou a bancada, ela volta amanhã.');q.porque.forEach(x=>p(x))},tr=[];QUESTOES.forEach(expl);
 const s0=M.save.tr;for(const n of[0,8,16,24])for(const t of Object.keys(M.GERA)){M.save.tr={[t]:{ok:n,tot:n}};for(let i=0;i<1500;i++){const q=M.geraTreino(1,t)[0];expl(q);if(i<400)tr.push(q)}}M.save.tr=s0;
 for(let i=1;i<=120;i++)p(`${i*10}.`);
 // fim de rodada
 for(const n of[8,10])for(const i of N(0,n))p(M.leFim(`${i} de ${n}`,'O corte da prova real é metade.'));p('Perfeito! O próximo treino vem mais difícil.','Cada rodada é diferente. Bora mais uma?','Revisão feita!');FASES.length;if(window.FASE?.fim)p('Prédio pronto! '+FASE.fim);
 // bancada: frases de cada método, com os dados de cada questão
 const banc=(q,m)=>{const tb=n=>q.dados?.[n]||T[n];if(m.t==='filtro'){const t=tb(m.tab);m.c.forEach((c,i)=>{p(`Regra ${i+1}: ${c.txt}. Risque quem NÃO cumpre.`,`Regra: ${c.txt}. Marque quem cumpre.`,'Marque quem cumpre e ainda não está marcado.');t.rows.forEach(r=>{const v=`${t.cols[c.col]} é ${r[c.col]}`;p(`${r[0]}: ${v}. Não cumpre. Cumpre, então fica.`,`${r[0]} já está marcado. Conta uma vez só.`,`Olhe de novo: ${r[0]}, ${t.cols[c.col]} ${r[c.col]}.`)})})}
  else if(m.t==='par'){const e=tb(m.e),d=tb(m.d),ck=d.cols[m.dk];e.rows.forEach(r=>p(`${r[m.en]} é o ${r[m.ek]}. Toque onde ${ck} é ${r[m.ek]}.`,`Procure ${r[m.ek]}. Ainda tem um ${r[m.ek]}. Procure de novo.`,`${r[m.en]} não tem par. O LEFT guarda mesmo assim, com NULL. O INNER joga fora.`));d.rows.forEach(r=>p(`Aqui é ${r[m.dk]}.`))}
  else{const t=tb(m.tab),l=[...new Set(t.rows.map(r=>r[m.col]))];l.forEach(n=>{p(`Esta linha é do ${n}.`);N(1,5).forEach(k=>p(`Primeira linha: ${n}, ${k}.`));if(m.tira)p(`${n} é diferente de ${m.tira}. Fica.`)});if(m.tira)p(`WHERE ${t.cols[m.col]} <> '${m.tira}'. Risque quem é do ${m.tira}. Ainda tem ${m.tira} para riscar.`)}};
 QUESTOES.forEach(q=>{const m=q.mao||MAO[q.id];if(m)banc(q,m)});tr.forEach(q=>banc(q,q.mao));
 p('Uma linha por vez: toque no nome da loja e faça um risquinho.','Agora ORDER BY ASC. Agora ORDER BY DESC. Toque em quem vem primeiro. ASC começa no menor. DESC começa no maior.','Na prova:');
 for(const n of N(0,16))p(`Marcados: ${n}. Sobraram: ${n}. Resposta: ${n} linhas. Conte o papel: ${n} linhas. Resposta: ${n}.`);for(const n of N(2,5))p(`São ${n} nomes. Cada nome vira 1 linha.`);
 for(const m of[{t:'filtro',op:'OR',c:[1,1]},{t:'filtro',op:'AND',c:[1,1]},{t:'filtro',op:'AND',c:[1]},{t:'par',tipo:'LEFT'},{t:'par',tipo:'INNER'},{t:'grupo'},{t:'grupo',tira:1,ord:'ASC'},{t:'grupo',ord:'DESC'}])p(M.receita(m).join(' '));
 return[...out]}
/* frases inteiras; as que combinam muitos dados são cortadas na vírgula, e o jogo junta de novo */
export const corta=f=>/^\p{Lu}[\p{L}-]+, (\d|saldo|cidade|idade|uf)|^Caixa \d|^\d+ de \p{Lu}{2}, mais|sem par, com NULL\.$/u.test(f)?f.split(/(?<=,)\s+/):[f];
export async function lista(){const srv=await sobe(8125),nav=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{const g=await nav.newPage();await g.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync('node_modules/three/build/three.min.js','utf8'),contentType:'text/javascript'}));await g.route('**/fonts.g*/**',r=>r.abort());await g.goto('http://localhost:8125/');await g.waitForFunction(()=>window.comecar);
 const crus=[...fixas(),...await g.evaluate(montadas)],txt=[...crus,...await g.evaluate(l=>l.map(M.toqueTexto),crus)],fr=[...new Set((await g.evaluate(l=>l.flatMap(M.frases),txt)).flatMap(corta))].sort();return await g.evaluate(l=>l.map(x=>[M.chaveVoz(x),x]),fr)}finally{await nav.close();srv.close()}}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await lista(),null,0));
