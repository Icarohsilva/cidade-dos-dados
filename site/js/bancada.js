// BANCADA: "Na mão" (o método do papel, linha por linha) e "Rodar o código" (mini banco de verdade, SQLite no navegador).
(()=>{
const {$}=M,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* como resolver cada questão na mão */
const Ci=(v)=>({txt:`cidade = '${v}'`,col:1,f:r=>r[1]===v}),Id=(op,n)=>({txt:`idade ${op} ${n}`,col:2,f:r=>r[2]>=n});
const LJ=(tipo,fim)=>({t:'par',e:'pacientes',ek:0,en:1,d:'consultas',dk:0,dv:1,tipo,fim});
const MAO={
'E1.08a-101':{t:'filtro',tab:'clientes',op:'AND',c:[Ci('BH'),Id('>=',18)]},
'E1.08a-102':{t:'filtro',tab:'clientes',op:'OR',c:[Ci('BH'),Id('>=',40)]},
'E1.08a-103':{t:'filtro',tab:'clientes',op:'AND',c:[Ci('SP')],fim:'Sobraram só Beto e Elis. Uma regra bastou.'},
'E1.08c-101':LJ('INNER'),'E1.08c-102':LJ('LEFT'),
'E1.08c-103':LJ('LEFT','Olhe a linha do Caio: a coluna tipo ficou NULL.'),
'E1.08c-104':LJ('LEFT','Os 5 pacientes aparecem, até o Caio. Foi a esquerda que segurou.'),
'E1.08c-105':{t:'par',e:'alunos',ek:0,en:1,d:'notas',dk:0,dv:1,tipo:'LEFT'},
'E1.08b-101':{t:'grupo',tab:'vendas',col:0},
'E1.08b-102':{t:'grupo',tab:'vendas',col:0,ord:'DESC'},
'E1.08b-103':{t:'grupo',tab:'vendas',col:0,ord:'ASC',tira:'Sul'}};
window.MAO=MAO;/* questão nova pode trazer o próprio método no campo mao */const mao=q=>q&&(q.mao||MAO[q.id]);
const RECEITA=M.receita=m=>m.t==='filtro'?(m.op==='OR'?['Marque quem cumpre a 1ª regra.','Marque também quem cumpre a 2ª.','Conte os marcados, uma vez cada.']:m.c.length>1?['Risque quem falha na 1ª regra.','Do que sobrou, risque quem falha na 2ª.','Conte o que sobrou.']:['Leia a regra.','Risque quem falha.','O que sobrou é a resposta.'])
 :m.t==='par'?['Vá linha por linha na tabela da esquerda.','Cada par que achar vale 1 linha.',m.tipo==='LEFT'?'Não achou par? Vale 1 linha com NULL.':'Não achou par? Não vale nada.']
 :[m.tira?'Risque o que o WHERE tira.':'Escreva cada nome uma vez só.','Faça um risquinho por linha, no nome dela.',m.ord?(m.ord==='ASC'?'ASC: o menor vem primeiro.':'DESC: o maior vem primeiro.'):'Cada nome vira 1 linha.'];
const ORDEM=[['FROM',/\bFROM\b/],['JOIN',/\bJOIN\b/],['WHERE',/\bWHERE\b/],['GROUP BY',/\bGROUP BY\b/],['SELECT',/\bSELECT\b/],['ORDER BY',/\bORDER BY\b/]];
let q=null,vez=0,aba='',aoFechar=null;
const msg=(t,tipo='')=>{const m=$('bmsg');m.textContent=t;m.className=tipo;M.diz(t)};
const treme=e=>{M.som('errado');e.classList.remove('treme');void e.offsetWidth;e.classList.add('treme')};
/* tabela em que cada linha é um botão */
function tab(nome,rows=TABELAS[nome].rows){const t=TABELAS[nome],w=el('div','btab'),h=el('div','bl bh');w.append(el('b','bn',nome),h);w.style.setProperty('--n',t.cols.length);t.cols.forEach(c=>h.append(el('span','',c)));w.linhas=rows.map(r=>{const b=el('button','bl');b.type='button';r.forEach(c=>b.append(el('span','',c)));b.r=r;w.append(b);return b});return w}
function papel(cols){const p=$('bpapel');p.replaceChildren(el('b','bn','Seu papel'));p.lin=0;if(cols){const h=el('div','bl bh');p.style.setProperty('--n',cols.length);cols.forEach(c=>h.append(el('span','',c)));p.append(h)}return p}
function anota(vals){const p=$('bpapel'),l=el('div','bl nova');vals.forEach(v=>l.append(el('span',v==='NULL'?'nulo':'',v)));p.append(l);p.lin++;return l}
function botoes(...l){$('bacoes').replaceChildren(...l.map(([t,f,c])=>{const b=el('button',c||'ok',t);b.type='button';b.onclick=f;return b}))}
function acaba(m,t){M.som('fase');$('bmsg').className='sim';const full=m.fim||t;$('bmsg').textContent=full;const o=el('ol','receita');RECEITA(m).forEach(x=>o.append(el('li','',x)));const c=el('div','bprova');c.append(el('b','','No dia da prova, no papel:'),o);$('btabs').append(c);c.scrollIntoView?.({block:'nearest'});M.diz(full+' Na prova: '+RECEITA(m).join(' '));$('banc').dataset.fim=full;botoes([aoFechar?'Voltar e responder':'Fechar',fecha],['Ver o código rodar',()=>vai('rodar'),'sec'],['Fazer de novo',()=>vai('mao'),'sec'])}
/* ---- método 1: filtro ---- */
function filtro(m,eu){const t=tab(m.tab),cols=TABELAS[m.tab].cols;$('btabs').replaceChildren(t);papel();let i=0;const OU=m.op==='OR',feito=new Set();
 const passo=()=>{const c=m.c[i],n=m.c.length>1?`Regra ${i+1}: `:'Regra: ';t.linhas.forEach(b=>[...b.children].forEach((s,k)=>s.classList.toggle('foco',k===c.col)));msg(OU?`${n}${c.txt}. Marque quem cumpre${i?' e ainda não está marcado':''}.`:`${n}${c.txt}. Risque quem NÃO cumpre.`);
  t.linhas.forEach(b=>b.onclick=()=>{const ok=c.f(b.r),val=`${cols[c.col]} é ${b.r[c.col]}`;if(feito.has(b)){if(OU){treme(b);msg(`${b.r[0]} já está marcado. Conta uma vez só.`,'nao')}return}if(OU?ok:!ok){feito.add(b);b.classList.add(OU?'marca':'risca');M.som('certo')}else{treme(b);msg(OU?`${b.r[0]}: ${val}. Não cumpre.`:`${b.r[0]}: ${val}. Cumpre, então fica.`,'nao')}});
  botoes(['Pronto, conferir',()=>{if(eu!==vez)return;const falta=t.linhas.find(b=>!feito.has(b)&&(OU?c.f(b.r):!c.f(b.r)));if(falta){treme(falta);return msg(`Olhe de novo: ${falta.r[0]}, ${cols[c.col]} ${falta.r[c.col]}.`,'nao')}if(++i<m.c.length)return passo();
   t.linhas.forEach(b=>{b.onclick=null;[...b.children].forEach(s=>s.classList.remove('foco'))});const l=t.linhas.filter(b=>OU===feito.has(b));papel(cols);l.forEach(b=>anota(b.r));acaba(m,`${OU?'Marcados':'Sobraram'}: ${l.length}. Resposta: ${l.length} linhas.`)}])};passo()}
/* ---- método 2: junção ---- */
function par(m,eu){const a=tab(m.e),b=tab(m.d),ck=TABELAS[m.d].cols[m.dk];$('btabs').replaceChildren(a,b);papel([TABELAS[m.e].cols[m.en],TABELAS[m.d].cols[m.dv]]);let i=0;
 const passo=()=>{const L=a.linhas[i],id=L.r[m.ek],nome=L.r[m.en],achou=new Set();a.linhas.forEach((x,k)=>x.classList.toggle('agora',k===i));b.linhas.forEach(x=>{x.classList.remove('marca');x.firstChild.classList.add('foco')});msg(`${nome} é o ${id}. Toque onde ${ck} é ${id}.`);
  b.linhas.forEach(x=>x.onclick=()=>{if(achou.has(x))return;if(x.r[m.dk]===id){achou.add(x);x.classList.add('marca');anota([nome,x.r[m.dv]]);M.som('certo')}else{treme(x);msg(`Aqui é ${x.r[m.dk]}. Procure ${id}.`,'nao')}});
  botoes(['Não tem mais',()=>{if(eu!==vez)return;const falta=b.linhas.find(x=>x.r[m.dk]===id&&!achou.has(x));if(falta){treme(falta);return msg(`Ainda tem um ${id}. Procure de novo.`,'nao')}
   L.classList.remove('agora');if(!achou.size){if(m.tipo==='LEFT'){anota([nome,'NULL']);M.som('bloco');L.classList.add('marca')}else{L.classList.add('risca');M.som('tic')}}else L.classList.add('marca');
   const seg=()=>{if(eu!==vez)return;if(++i<a.linhas.length)return passo();b.linhas.forEach(x=>{x.onclick=null;x.classList.remove('marca')});const n=$('bpapel').lin;acaba(m,`Conte o papel: ${n} linhas. Resposta: ${n}.`)};
   if(!achou.size){msg(m.tipo==='LEFT'?`${nome} não tem par. O LEFT guarda mesmo assim, com NULL.`:`${nome} não tem par. O INNER joga fora.`);botoes(['Próximo',seg])}else seg()}])};passo()}
/* ---- método 3: agrupar e ordenar ---- */
function grupo(m,eu){const t=tab(m.tab),nome=TABELAS[m.tab].cols[m.col];$('btabs').replaceChildren(t);const p=papel();
 const conta=()=>{const l=t.linhas.filter(b=>!b.classList.contains('risca')),nomes=[...new Set(l.map(b=>b.r[m.col]))],bx=nomes.map(n=>{const b=el('button','monte');b.type='button';b.n=n;b.k=0;b.append(el('span','',n),el('i','',''),el('em','','0'));return b});p.append(...bx);let i=0;botoes();
  const passo=()=>{l.forEach((b,k)=>b.classList.toggle('agora',k===i));if(i===0)msg('Uma linha por vez: toque no nome da loja e faça um risquinho.')};
  bx.forEach(b=>b.onclick=()=>{if(i>=l.length)return;if(l[i].r[m.col]!==b.n){treme(b);return msg(`Esta linha é do ${l[i].r[m.col]}.`,'nao')}b.k++;b.children[1].textContent='|'.repeat(b.k);b.children[2].textContent=b.k;M.som('bloco');l[i].classList.remove('agora');l[i].classList.add('marca');i++;if(i<l.length)return passo();
   if(!m.ord)return M.depoisReal(()=>eu===vez&&acaba(m,`São ${bx.length} nomes. Cada nome vira 1 linha. Resposta: ${bx.length}.`));msg(`Agora ORDER BY ${m.ord}. Toque em quem vem primeiro.`);const certo=bx.slice().sort((x,y)=>m.ord==='ASC'?x.k-y.k:y.k-x.k)[0];
   bx.forEach(z=>z.onclick=()=>{if(z!==certo){treme(z);return msg(m.ord==='ASC'?'ASC começa no menor.':'DESC começa no maior.','nao')}z.classList.add('marca');bx.forEach(k=>k.onclick=null);acaba(m,`Primeira linha: ${z.n}, ${z.k}.`)})});passo()};
 if(m.tira){msg(`WHERE ${nome} <> '${m.tira}'. Risque quem é do ${m.tira}.`);t.linhas.forEach(b=>b.onclick=()=>{if(b.classList.contains('risca'))return;if(b.r[m.col]===m.tira){b.classList.add('risca');M.som('certo')}else{treme(b);msg(`${b.r[m.col]} é diferente de ${m.tira}. Fica.`,'nao')}});
  botoes(['Pronto, conferir',()=>{const f=t.linhas.find(b=>b.r[m.col]===m.tira&&!b.classList.contains('risca'));if(f){treme(f);return msg(`Ainda tem ${m.tira} para riscar.`,'nao')}t.linhas.forEach(b=>b.onclick=null);conta()}])}else conta()}
M.depoisReal=f=>setTimeout(f,350);
/* ---- mini banco (SQLite) ---- */
let SQL=null,pede=null;const carrega=()=>pede||(pede=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-asm.js';s.onload=()=>window.initSqlJs().then(x=>{SQL=x;ok(x)},no);s.onerror=()=>{pede=null;no(new Error('rede'))};document.head.append(s)}));
M.consulta=async txt=>{await carrega();const d=new SQL.Database();try{for(const[n,t]of Object.entries(TABELAS)){d.run(`CREATE TABLE ${n}(${t.cols.map((c,i)=>c+(typeof t.rows[0][i]==='number'?' INTEGER':' TEXT')).join(',')})`);for(const r of t.rows)d.run(`INSERT INTO ${n} VALUES(${r.map(()=>'?').join(',')})`,r)}
 const st=d.prepare(txt),cols=st.getColumnNames(),rows=[];while(st.step()&&rows.length<200)rows.push(st.get());st.free();return{cols,rows}}finally{d.close()}};
const traduz=e=>{const m=String(e?.message||e);let x;if(m==='rede')return'O mini banco não carregou. Confira a internet e tente de novo.';if(x=m.match(/no such column: (.+)/))return`A coluna ${x[1]} não existe. Olhe os nomes nas tabelas.`;if(x=m.match(/no such table: (.+)/))return`A tabela ${x[1]} não existe.`;if(x=m.match(/near "(.+?)"/))return`Erro de escrita perto de: ${x[1]}`;if(/incomplete input/.test(m))return'A consulta está incompleta. Falta alguma parte no fim.';if(x=m.match(/ambiguous column name: (.+)/))return`${x[1]} existe nas duas tabelas. Diga de qual, por exemplo p.${x[1]}.`;return'Não rodou: '+m};
async function roda(){const s=$('bsql').value.trim().replace(/;\s*$/,''),r=$('bres');if(!s)return;const eu=++vez;r.replaceChildren(el('p','','Rodando...'));try{const x=await M.consulta(s);if(eu!==vez)return;const t=el('table'),h=el('tr');x.cols.forEach(c=>h.append(el('th','',c)));t.append(h);x.rows.forEach((l,i)=>{const tr=el('tr','cai');tr.style.animationDelay=Math.min(i,12)*.09+'s';l.forEach(c=>tr.append(el('td',c===null?'nulo':'',c===null?'NULL':c)));t.append(tr)});r.replaceChildren(el('p','bqt',x.cols.length?`${x.rows.length} ${x.rows.length===1?'linha':'linhas'}`:'Feito. Esse comando não devolve linhas.'),t);M.som('certo')}catch(e){if(eu!==vez)return;r.replaceChildren(el('p','nao',traduz(e)));M.som('errado')}}
function rodar(){const ns=q?.tab?.length?q.tab:['clientes','pacientes','consultas','vendas'],cod=q?.codigo||(mao(q)?.t==='par'?'SELECT p.nome, c.tipo\nFROM pacientes p\nLEFT JOIN consultas c ON c.paciente_id = p.id':"SELECT * FROM clientes\nWHERE cidade = 'SP'");
 const f=el('div','bficha');ns.forEach(n=>{const t=el('table'),c=el('caption','',n),h=el('tr');TABELAS[n].cols.forEach(k=>h.append(el('th','',k)));t.append(c,h);TABELAS[n].rows.forEach(r=>{const l=el('tr');r.forEach(k=>l.append(el('td','',k)));t.append(l)});f.append(t)});
 const ta=el('textarea');ta.id='bsql';ta.value=cod;ta.spellcheck=false;ta.rows=Math.max(4,cod.split('\n').length+1);ta.setAttribute('aria-label','Consulta SQL');ta.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();roda()}e.stopPropagation();if(e.key==='Escape')fecha()};
 const ch=el('div','bchips'),troca=(t,de,pa)=>{if(!de.test(cod))return;const b=el('button','',t);b.type='button';b.onclick=()=>{ta.value=cod.replace(de,pa);roda()};ch.append(b)};
 troca('E se fosse INNER?',/LEFT JOIN/,'INNER JOIN');troca('E se fosse LEFT?',/INNER JOIN/,'LEFT JOIN');troca('E se fosse OR?',/\bAND\b/,'OR');troca('E se fosse AND?',/\bOR\b/,'AND');troca('E se fosse ASC?',/\bDESC\b/,'ASC');troca('E se fosse DESC?',/\bASC\b/,'DESC');troca('Sem o WHERE',/\nWHERE [^\n]+/,'');troca('Sem agrupar',/SELECT loja, COUNT\(\*\)([\s\S]*?)\nGROUP BY[\s\S]*/,'SELECT *$1');
 const o=el('button','','Voltar ao original');o.type='button';o.onclick=()=>{ta.value=cod;roda()};ch.append(o);
 const e=el('div','beditor');e.append(ta,ch);$('btabs').replaceChildren(f,e);const r=$('bpapel');r.replaceChildren(el('b','bn','Resultado'));const d=el('div');d.id='bres';r.append(d);$('bmsg').className='';$('bmsg').textContent='Mude o que quiser e rode. Aqui não tem como quebrar nada.';botoes(['Rodar (Ctrl+Enter)',roda],[aoFechar?'Voltar ao jogo':'Fechar',fecha,'sec']);carrega().then(()=>$('bres')&&aba==='rodar'&&roda(),x=>$('bres')?.replaceChildren(el('p','nao',traduz(x))))}
/* ---- abrir, trocar aba, fechar ---- */
function vai(a){vez++;aba=a;delete $('banc').dataset.fim;$('banc').dataset.aba=a;$('amao').setAttribute('aria-pressed',a==='mao');$('arod').setAttribute('aria-pressed',a==='rodar');M.calaVoz();const m=mao(q);$('amao').hidden=!m;const c=q?.codigo||'';$('bcod').textContent=c;$('bcod').hidden=!c||a!=='mao';const o=ORDEM.filter(([,r])=>r.test(c));$('bord').hidden=!o.length||a!=='mao';$('bord').replaceChildren(el('b','','Leia nesta ordem:'),...o.map(([n],i)=>el('span','',`${i+1}. ${n}`)));$('bper').textContent=q&&a==='mao'?q.p:'';if(a==='mao'){({filtro,par,grupo})[m.t](m,vez)}else rodar()}
function abre(qq,f){q=qq||null;if(q?.dados)Object.assign(TABELAS,q.dados);aoFechar=f||null;M.bancada=true;M.pausa=true;for(const k in M.tec)M.tec[k]=0;$('banc').hidden=false;vai(mao(q)?'mao':'rodar');$('bfecha').focus({preventScroll:true})}
function fecha(){vez++;M.calaVoz();$('banc').hidden=true;M.bancada=false;M.pausa=!!M.aberto;const f=aoFechar;aoFechar=null;f?.()}
$('amao').onclick=()=>vai('mao');$('arod').onclick=()=>vai('rodar');$('bfecha').onclick=fecha;addEventListener('keydown',e=>{if(M.bancada&&e.key==='Escape')fecha()});
M.abreBancada=abre;M.fechaBancada=fecha;
})();
