// Robô: joga de verdade, pelos mesmos controles. Se algo quebrar, o jogo novo não vai para o ar.
import fs from 'node:fs';import{chromium}from'playwright';import{sobe}from'./servidor.mjs';
const srv=await sobe(8123),bot=fs.readFileSync('testes/bot.js','utf8'),libs={'three.min.js':fs.readFileSync('node_modules/three/build/three.min.js','utf8'),'sql-asm.js':fs.readFileSync('node_modules/sql.js/dist/sql-asm.js','utf8')};
const nav=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
const ok=(c,t)=>{if(!c)throw new Error('FALHOU: '+t);console.log('ok  '+t)};
async function abre(save){const c=await nav.newContext({viewport:{width:1280,height:760}}),g=await c.newPage();g.erros=[];g.on('pageerror',e=>g.erros.push(e.message));for(const[k,v]of Object.entries(libs))await g.route('**/'+k,r=>r.fulfill({body:v,contentType:'text/javascript'}));await g.route('**/fonts.g*/**',r=>r.abort());
 await g.goto('http://localhost:8123/');if(save){await g.evaluate(s=>localStorage.setItem('cidade-dos-dados-v1',JSON.stringify(s)),save);await g.reload()}await g.waitForFunction(()=>window.comecar&&document.getElementById('jogar').onclick,null,{timeout:20000});return g}
const RESP=`(e)=>{const ar=M.arena(),c=ar.o.indexOf(ar.q.c),i=e?(c+1)%5:c,p=M.plats[i];bot.vai(p.x,p.z,{tol:.6});bot.st(3);M.acao();bot.st(50);M.acao();bot.st(10)}`,ev=(g,s,a)=>g.evaluate(`(${s})(${JSON.stringify(a)??''})`);
try{
 /* 1. fase de SQL inteira, do zero */
 let g=await abre();await g.click('#jogar');await g.evaluate(bot);
 await ev(g,`()=>{const{P}=__t;bot.vai(0,-11.3);bot.vai(0,-14.5,{pula:()=>P.pos.z<-11.4&&P.pos.z>-12.2});bot.vai(0,-18.3,{pula:()=>P.pos.z<-15.2});bot.vai(0,-24,{pula:()=>P.pos.z<-19.2&&P.pos.z>-20.3})}`);
 for(const r of[0,1,2])await ev(g,`(r)=>{const{cubos,filtros,P}=__t;bot.espera(()=>document.querySelectorAll('#resultado tr').length===1&&cubos.every(c=>c.vivo),400);let k=0;const f=filtros[r];while(cubos.some(c=>c.vivo&&f.ok(c.r))&&k++<4000){const l=cubos.filter(c=>c.vivo&&f.ok(c.r)).sort((a,b)=>M.dist(a.g.position,P.pos)-M.dist(b.g.position,P.pos));bot.vai(l[0].g.position.x,l[0].g.position.z,{max:4,tol:.1})}}`,r);
 const carta=`()=>{bot.espera(()=>!M.$('carta').hidden,700);bot.st(50);M.acao();bot.st(20)}`;await ev(g,carta);ok(await g.evaluate('M.prog()')===1,'WHERE: pegar só as linhas certas');
 await ev(g,`()=>{bot.st(120);bot.vai(0,-42);bot.vai(0,-49);const{caixas,peds,P}=__t;for(const id of[1,2,4,5]){const c=caixas.find(c=>c.r[0]===id);let k=0;while(P.carga!==c.g&&k++<20){bot.vai(c.g.position.x,c.g.position.z,{tol:1.1});M.acao();bot.st(2)}bot.vai(peds[id-1].x,-55.8,{tol:.4});M.acao();bot.st(50)}bot.espera(()=>M.modo==='jogo'&&__t.aLeft.g.visible,900)}`);
 ok(await ev(g,`()=>{const{P}=__t,p=z=>()=>P.pos.z<z&&P.pos.z>z-.9;let caiu=0;const a=M.caiu;M.caiu=()=>{caiu++;a()};bot.vai(0,-60.4);bot.vai(0,-64.5,{pula:p(-60.4)});bot.vai(0,-69.5,{pula:p(-65.4)});bot.vai(0,-79.5,{pula:p(-70.45),max:200});M.caiu=a;return caiu>0}`),'sem LEFT JOIN não dá para atravessar');
 await ev(g,`()=>{bot.st(60);bot.vai(9.2,-49.6,{tol:.6});M.acao();bot.st(60)}`);await ev(g,carta);ok(await g.evaluate('M.prog()')===2,'JOIN: ponte e NULL');
 await ev(g,`()=>{const{P,cxv,pads}=__t,p=z=>()=>P.pos.z<z&&P.pos.z>z-.9;bot.vai(4,-55.5);bot.vai(2,-59.5);bot.vai(0,-60.4);for(const c of[-64.5,-69.5,-74.5,-79.5,-84.5])bot.vai(0,c,{pula:p(c+4.1),max:240});bot.vai(0,-91,{pula:p(-85.4),max:300});
  for(const c of cxv){let k=0;while(P.carga!==c.g&&k++<20){bot.vai(c.g.position.x,c.g.position.z+1.2,{tol:.9});M.acao();bot.st(2)}const q=pads.find(p=>p.n===c.r[0]),l=c.casa[0]<0?-2.6:2.6;bot.vai(l,-93.5);bot.vai(l,q.g.position.z,{tol:.4});M.acao();bot.st(40);bot.vai(l,-94)}
  bot.st(80);bot.vai(5,-94);bot.vai(-5,-94);bot.vai(-6.3,-102.5,{tol:.6});M.acao();bot.st(110);bot.vai(-3,-93.5);bot.vai(0,-94.6);for(const c of[-97.4,-101,-104.6,-109])bot.vai(0,c,{pula:()=>true,max:300})}`);
 await ev(g,carta);ok(await g.evaluate('M.prog()')===3,'GROUP BY e ORDER BY: escada');
 await ev(g,`()=>bot.espera(()=>!M.$('painel').hidden,900)`);for(let i=0;i<9&&await g.evaluate('!!M.arena()');i++)await ev(g,RESP,i===1);await ev(g,`()=>bot.espera(()=>!M.$('fim').hidden,1200)`);
 ok(await g.evaluate('M.prog()')===4,'chefe vencido, com um erro no caminho');await g.evaluate(()=>{const c=M.codigo();window.name=c});const cod=await g.evaluate('window.name');
 await g.reload();await g.waitForFunction(()=>window.comecar&&document.getElementById('jogar').onclick);ok(await g.evaluate('M.prog()')===4,'progresso continua depois de recarregar');ok(!g.erros.length,'nenhum erro na página '+g.erros.join('; '));await g.context().close();
 /* 2. código de backup num navegador novo */
 g=await abre();ok(await g.evaluate(c=>M.trazCodigo(c)&&M.prog()===4,cod),'código de backup traz o progresso');ok(!await g.evaluate(()=>M.trazCodigo('CDD1.xx')),'código inválido é recusado');
 /* 3. telas, bancada, mini banco e treino */
 for(const t of['hoje','mapa','cronograma','estou','visual'])ok(await g.evaluate(t=>{M.abreProg(t);return M.$('pcorpo').children.length>0},t),'tela '+t);await g.keyboard.press('Escape');
 ok((await g.evaluate(()=>M.consulta("SELECT nome FROM clientes WHERE cidade='SP'"))).rows.length===2,'mini banco roda');
 ok(await g.evaluate(async()=>{for(const t of Object.keys(M.GERA))for(let i=0;i<25;i++){const q=M.geraTreino(1,t)[0];if(new Set(q.alt).size!==5||q.porque.length!==5)return false;if(q.fixa&&/^\s*SELECT/i.test(q.codigo||'')){Object.assign(TABELAS,q.dados);if(String((await M.consulta(q.codigo)).rows.length)!==q.alt[q.c])return false}}return true}),'treino infinito com gabarito certo');
 for(const q of await g.evaluate(()=>QUESTOES.map(q=>q.id)))await g.evaluate(id=>{M.abreBancada(QUESTOES.find(q=>q.id===id));M.fechaBancada()},q);ok(!g.erros.length,'bancada abre em todas as questões '+g.erros.join('; '));
 await g.click('#treino');await g.evaluate(bot);await ev(g,`()=>bot.espera(()=>!M.$('painel').hidden,900)`);for(let i=0;i<8;i++)await ev(g,RESP,false);ok(await g.evaluate(()=>!M.$('fim').hidden),'rodada de treino termina');await g.context().close();
 /* 4. toda fase registrada precisa abrir e começar sem erro */
 const fases=await (async()=>{const x=await abre(),l=await x.evaluate(()=>FASES.map(f=>f.id));await x.context().close();return l})();
 for(const id of fases){g=await abre({v:1,fase:0,q:{},ts:1,atual:id});await g.click('#jogar');await g.evaluate(bot);await ev(g,`()=>bot.st(120)`);ok(await g.evaluate(i=>FASE.id===i&&M.modo!=='menu',id)&&!g.erros.length,`fase ${id} abre e começa ${g.erros.join('; ')}`);fs.mkdirSync('testes/fotos',{recursive:true});await g.evaluate(()=>M.rend.render(M.cena,M.cam));await g.screenshot({path:`testes/fotos/${id}.png`});await g.context().close()}
 console.log('\nTudo certo.')
}catch(e){console.error('\n'+e.message);process.exitCode=1}finally{await nav.close();srv.close()}
