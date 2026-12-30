// Celular: nada em cima de nada, câmera que gira com o dedo, e jogo que abre sem internet.
import fs from 'node:fs';import{chromium}from'playwright';import{sobe}from'./servidor.mjs';
const srv=await sobe(8126),URL_='http://localhost:8126/',nav=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
const ok=(c,t)=>{if(!c)throw new Error('FALHOU: '+t);console.log('ok  '+t)};
const pronta=g=>g.waitForFunction(()=>window.comecar&&document.getElementById('jogar').onclick,null,{timeout:30000});
const an=(g,n)=>g.evaluate(n=>{for(let i=0;i<n;i++)M.avanca(1/60)},n);
/* espera o navegador redesenhar 4 vezes, por mais lenta que seja a máquina */
const desenha=g=>g.evaluate(async()=>{for(let i=0;i<4;i++)await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)))});
/* peças da tela que não podem se cruzar, sair da tela nem criar rolagem para o lado */
const cruza=g=>g.evaluate(()=>{const V=['#topo','#poderes','#letreiro','#resultado','#bip','#painel','#joy','#bacao','#bpulo','#bcam'].map(s=>[s,document.querySelector(s)]).filter(([,e])=>e&&!e.hidden&&e.offsetWidth&&getComputedStyle(e).display!=='none').map(([s,e])=>[s,e.getBoundingClientRect()]),r=[];
 for(const[s,a]of V){if(a.left<-1||a.top<-1||a.right>innerWidth+1||a.bottom>innerHeight+1)r.push(s+' sai da tela');for(const[z,b]of V)if(s<z&&a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)r.push(s+' com '+z)}
 if(document.documentElement.scrollWidth>innerWidth)r.push('rolagem para o lado');return r.join('; ')});
const cabe=(g,s)=>g.evaluate(s=>{const e=document.querySelector(s);e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return r.top>=-1&&r.bottom<=innerHeight+1&&r.left>=-1&&r.right<=innerWidth+1},s);
try{
 for(const[n,w,h]of[['em pé',390,760],['pequeno',340,600],['deitado',780,350],['deitado pequeno',640,320]]){
  const c=await nav.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,serviceWorkers:'block'}),g=await c.newPage(),erros=[];g.on('pageerror',e=>erros.push(e.message));
  const abre=async f=>{await g.goto(URL_);await g.evaluate(f=>localStorage.setItem('cidade-dos-dados-v1',JSON.stringify({v:1,fase:f,q:{},ts:1})),f);await g.reload();await pronta(g);await g.evaluate(()=>{M.pausa=true})};
  const vazio=async t=>{await desenha(g);const x=await cruza(g);ok(!x,`${n}: ${t}${x&&' '+x}`)};
  await abre(4);ok(await cabe(g,'#menu h1')&&await cabe(g,'#recom')&&await cabe(g,'#jogar'),`${n}: menu cabe`);
  await abre(0);await g.evaluate(()=>document.getElementById('jogar').click());await an(g,60);await vazio('começo');
  ok(await g.evaluate(()=>!/W, A, S, D|Barra de espaço/.test(document.getElementById('fala').textContent)),`${n}: Bip fala dos botões da tela`);
  // o letreiro mais comprido, com a tabela cheia e uma fala longa
  await g.evaluate(()=>{M.P.pos.set(0,.1,-23)});await an(g,60);await g.evaluate(()=>{const l=document.getElementById('letreiro');l.textContent='SELECT loja, COUNT(*) FROM vendas GROUP BY loja ORDER BY COUNT(*) ASC';l.hidden=false;M.fala('Isso é GROUP BY: uma pilha por loja. Mas está fora de ordem.');const t=document.querySelector('#resultado table');for(let i=0;i<5;i++)t.append(t.rows[0].cloneNode(true))});await vazio('letreiro, resultado e fala');
  // girar com o dedo: volta inteira
  if(n==='em pé'){const d=await c.newCDPSession(g),t=(type,x,y)=>d.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:7}]});for(let k=0;k<4;k++){await t('touchStart',40,330);for(let x=40;x<=350;x+=31)await t('touchMove',x,330);await t('touchEnd')}
   ok(await g.evaluate(()=>Math.abs(M.giro())>6.3),'dedo: a câmera dá a volta completa');await g.evaluate(()=>M.centra());await an(g,120);ok(await g.evaluate(()=>M.giro()===0),'botão de centralizar a câmera')}
  // canto do muro: a câmera não fica atrás da parede
  if(n==='em pé'){ok(await g.evaluate(()=>{M.P.pos.set(-6,.1,-44);let ruim=0;for(let k=0;k<16;k++){M.gira(Math.PI/8);for(let i=0;i<90;i++)M.avanca(1/60);const c=M.cam.position;if(c.z<-44.4&&c.y<5)ruim++}return ruim===0}),'canto do muro: a câmera não entra na parede')}
  await abre(3);await g.evaluate(()=>document.getElementById('jogar').click());await an(g,100);await vazio('chegada ao chefe');await an(g,420);await vazio('pergunta');ok(await cabe(g,'#qalt button:last-child'),`${n}: dá para ler a última alternativa`);
  await g.evaluate(()=>{const p=M.plats[1];M.P.pos.set(p.x,6.1,p.z)});await an(g,4);await g.evaluate(()=>M.acao());await an(g,10);
  await g.evaluate(()=>{for(const i of['cS'])if(!document.getElementById('qconf')?.hidden)document.getElementById(i)?.click()});await vazio('explicação');ok(await g.evaluate(()=>{const e=document.querySelector('#qexp .segue').getBoundingClientRect(),p=document.getElementById('painel').getBoundingClientRect();return e.bottom<=p.bottom+1&&e.top>=p.top}),`${n}: Continuar aparece sozinho`);
  await g.evaluate(()=>M.abreBancada(QUESTOES[3]));ok(await cabe(g,'#bfecha')&&!await g.evaluate(()=>document.querySelector('#banc .bcx').scrollWidth>document.querySelector('#banc .bcx').clientWidth+1),`${n}: bancada cabe`);await g.evaluate(()=>M.fechaBancada());
  // professor: todas as aulas cabem, e a bancada de conta também
  for(const[t,j]of[['Desvio padrão','empresa'],['Mediana','demo'],['JOIN','simples'],['WHERE','demo'],['ORDER BY','demo'],['Probabilidade','demo'],['Condicional','empresa'],['Eventos juntos','empresa'],['Negação','demo'],['E e OU','zero'],['Desvio padrão','zero'],['JOIN','zero'],['Eventos juntos','zero']]){await g.evaluate(([t,j])=>M.professor(t,{jeito:j}),[t,j]);const r=await g.evaluate(()=>{const b=document.querySelector('#prof .bcx');return b.scrollWidth<=b.clientWidth+1});if(!r||!await cabe(g,'#pfec')||!await cabe(g,'#pbot button'))throw new Error(`FALHOU: ${n}: aula ${t}/${j} não cabe`);await g.evaluate(()=>M.fechaProf())}ok(1,`${n}: aulas do professor cabem`);
  await g.evaluate(()=>M.abreBancada(QUESTOES.find(q=>q.id==='E4.01b-103')));ok(await cabe(g,'#bnum')&&await cabe(g,'#bacoes .ok'),`${n}: bancada de conta cabe`);await g.evaluate(()=>M.fechaBancada());
  for(const t of['hoje','zero','mapa','edital','cronograma','estou','visual']){await g.evaluate(t=>M.abreProg(t),t);if(!await cabe(g,'#pfecha')||await g.evaluate(()=>document.querySelector('#prog .bcx').scrollWidth>document.querySelector('#prog .bcx').clientWidth+1))throw new Error(`FALHOU: ${n}: tela ${t} não cabe`)}ok(1,`${n}: telas do Meu dia cabem`);
  // texto longo com leitura guiada, e a fase de estatística
  await g.evaluate(()=>{const a=M.arena();a.fila.splice(a.i+1,0,QUESTOES.find(q=>q.id==='E4.01b-107'));a.pronto=0;[...document.querySelectorAll('#qexp button')].find(b=>/Seguir|Continuar/.test(b.textContent)&&!/outro/.test(b.textContent)).click()});await an(g,10);await vazio('texto longo, leitura guiada');await g.evaluate(()=>document.querySelector('#qp .frase').click());ok(await cabe(g,'#qalt button:last-child'),`${n}: texto longo rola até a última alternativa`);
  await g.evaluate(()=>M.abreBancada(QUESTOES.find(q=>q.id==='G3.01b-102')));ok(await g.evaluate(()=>document.querySelector('#banc .bcx').scrollWidth<=document.querySelector('#banc .bcx').clientWidth+1)&&await cabe(g,'#bacoes .ok'),`${n}: tabela-verdade cabe`);await g.evaluate(()=>M.fechaBancada());
  await g.evaluate(()=>{const a=M.arena();a.guiando=false;a.modo='prova';a.tp=M.tempo;a.limite=2000;document.getElementById('qguia').hidden=true;const q=M.afirmativas('Média',1,['Média','Moda']);M.enunciado(q);[...document.querySelectorAll('#qalt button span')].forEach((s,i)=>s.textContent=q.alt[i])});await an(g,4);await vazio('prova com afirmativas');ok(await cabe(g,'#qalt button:last-child'),`${n}: afirmativas rolam até a última alternativa`);
  for(const id of['e1-grupos','e4-media','e4-prob','g3-logica']){await g.evaluate(id=>localStorage.setItem('cidade-dos-dados-v1',JSON.stringify({v:1,fase:4,atual:id,q:{},ts:1})),id);await g.reload();await pronta(g);await g.evaluate(()=>{M.pausa=true;document.getElementById('jogar').click()});await an(g,60);await vazio('fase '+id)}
  ok(!erros.length,`${n}: sem erro ${erros.join('; ')}`);await c.close()}
 /* instalar e abrir sem internet */
 const c=await nav.newContext({viewport:{width:390,height:760},hasTouch:true,isMobile:true}),g=await c.newPage();await g.goto(URL_);await pronta(g);await g.evaluate(()=>navigator.serviceWorker.ready);
 const m=await g.evaluate(async()=>{const l=document.querySelector('link[rel=manifest]').href,j=await(await fetch(l)).json();for(const i of j.icons){const b=await createImageBitmap(await(await fetch(new URL(i.src,l))).blob());if(b.width+'x'+b.height!==i.sizes)return i.src}return j.start_url&&j.display==='standalone'?'':'manifesto'});ok(!m,'manifesto e ícones '+m);
 await g.reload();await pronta(g);await g.evaluate(async()=>{await fetch('voz/'+M.chaveVoz('Isso!')+'.mp3')});await g.waitForTimeout(500);await c.setOffline(true);srv.closeAllConnections?.();await new Promise(r=>srv.close(r));await g.reload();await pronta(g);
 ok(await g.evaluate(async()=>FASES.length>0&&(await fetch('voz/'+M.chaveVoz('Isso!')+'.mp3')).ok&&(await M.consulta('SELECT 1')).rows.length===1),'sem internet: o jogo abre, fala e roda SQL');await c.close();
 console.log('\nCelular certo.')
}catch(e){console.error('\n'+e.message);process.exitCode=1}finally{await nav.close();srv.close()}
