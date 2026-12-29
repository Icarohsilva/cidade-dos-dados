// CONTA E RANKING: login (apelido e senha, ou Google), progresso guardado por conta e ranking da turma.
// Sem conta, o jogo funciona igual e o progresso fica só no aparelho. Com conta, cada pessoa tem a própria cópia no aparelho e outra na nuvem.
// A chave abaixo é pública por natureza: quem protege os dados são as regras do banco (servidor/banco.sql).
(()=>{
const U='https://pcibdfctbqllygdwmfhx.supabase.co',K='sb_publishable_NuxlLn8QUoZrVfFl1xbCsg_IkIU-KTR',CASA=location.origin+location.pathname;
const {$}=M,CV=M.CHAVE,QUEM='cidade-conta',le=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},poe=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},tira=k=>{try{localStorage.removeItem(k)}catch(e){}};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},bt=(t,f,c)=>{const b=el('button',c,t);b.type='button';b.onclick=f;return b};
let conta=M.conta,cli=null,estado='',versao=null,enviado='',indo=null,relogio=0,ultimo=0;
const ERRO={apelido_usado:'Esse apelido já tem dono. Tente outro.',apelido_invalido:'O apelido precisa de 3 a 16 letras ou números.',senha_curta:'A senha precisa de pelo menos 8 caracteres.',senha_fraca:'Essa senha é fácil demais. Tente outra.',devagar_login:'Muitas tentativas. Espere alguns minutos.',devagar:'Muitos cadastros nesta rede. Espere uma hora.',login:'Apelido ou senha não conferem.',rede:'Sem conexão com o servidor. Tente de novo.',erro:'Algo deu errado. Tente de novo.'};
/* mesmo cálculo de cidade.chave_de, no banco */
const chave=a=>a.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
/* ---------- ligação com o servidor: só carrega quando precisa ---------- */
let lib=null;const liga=()=>lib||(lib=new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/supabase.js'+(window.VERSAO?'?v='+VERSAO:'');s.onload=ok;s.onerror=()=>{lib=null;no(Error('rede'))};document.head.append(s)}).then(()=>cli=cli||supabase.createClient(U,K,{auth:{flowType:'pkce',storageKey:'cidade-login'}})));
const chama=async(f,a)=>{const r=await cli.rpc(f,a);if(r.error){const m=r.error.message||'';throw Error(/sem_perfil|JWT|permission/i.test(m)||r.status===401?'sem_login':/fetch|network|load failed/i.test(m)?'rede':'erro')}return r.data};
/* ---------- progresso: junta o da nuvem com o daqui, e envia ---------- */
const salvaAqui=M.salva;M.salva=()=>{salvaAqui();agenda()};
const agenda=()=>{if(!conta||relogio)return;relogio=setTimeout(()=>{relogio=0;sincroniza()},Math.max(4000,20000-(Date.now()-ultimo)))};
const retrato=()=>{const{ts,...s}=M.save;return JSON.stringify(s)};
async function envia(){for(let i=0;i<4;i++){const r0=retrato();if(r0===enviado)return;const r=await chama('cdd_salva',{p:JSON.parse(JSON.stringify(M.save)),v:versao});versao=r.versao;if(r.ok){enviado=r0;return}M.junta(r.dados);salvaAqui()}}
let ficha='';
function sincroniza(){if(!conta)return Promise.resolve();return indo||(indo=(async()=>{ultimo=Date.now();try{await liga();const{data}=await cli.auth.getSession();if(data.session?.user.id!==conta.id)throw Error(navigator.onLine===false?'rede':'sem_login');ficha=data.session.access_token;
 if(versao==null){const e=await chama('cdd_eu');if(!e.apelido)throw Error('sem_login');if(e.apelido!==conta.apelido){conta.apelido=e.apelido;poe(QUEM,conta)}if(e.dados){M.junta(e.dados);salvaAqui()}versao=e.versao}
 await envia();estado='ok'}catch(e){estado=ERRO[e.message]||e.message==='sem_login'?e.message:'erro'}finally{indo=null;pinta()}})())}
addEventListener('online',()=>sincroniza());
/* saindo do jogo: envio de uma vez só, com keepalive, que o celular não corta ao fechar. O motor já guardou os segundos jogados, porque ouve antes.
   Se a resposta se perder, a próxima abertura junta as duas cópias. Acima de 60 mil bytes o keepalive não vale, e vai pelo caminho normal. */
document.addEventListener('visibilitychange',()=>{if(!conta||document.visibilityState!=='hidden')return;const r0=retrato(),corpo=JSON.stringify({p:M.save,v:versao});if(!ficha||versao==null||indo||new Blob([corpo]).size>60000)return sincroniza();if(r0===enviado)return;
 fetch(U+'/rest/v1/rpc/cdd_salva',{method:'POST',keepalive:true,headers:{apikey:K,authorization:'Bearer '+ficha,'content-type':'application/json'},body:corpo}).then(r=>r.ok?r.json():null).then(r=>{if(r?.ok&&r.versao>versao){versao=r.versao;enviado=r0}}).catch(()=>{})});
/* ---------- entrar e trocar de conta ---------- */
const temProgresso=s=>!!s&&((s.fase||0)>0||Object.keys(s.q||{}).length>0||Object.values(s.f||{}).some(Boolean)||Object.values(s.d||{}).some(d=>(d.s||0)>60||d.f||d.tot));
const recarrega=()=>{M.salva=()=>{};M.save={v:1,fase:0,q:{},ts:0};location.replace(CASA)};
async function entrou(){const{data}=await cli.auth.getSession(),u=data.session?.user;if(!u)throw Error('login');const e=await chama('cdd_eu');if(!e.apelido)return abre('apelido');
 const vai=levar=>{const g=le(CV);if(levar&&g){poe(`${CV}:${u.id}:trazer`,g);tira(CV)}poe(QUEM,{id:u.id,apelido:e.apelido});recarrega()};
 if(conta?.id===u.id){versao=null;await sincroniza();return abre('conta')}
 if(!conta&&temProgresso(M.save)){M.salva();return abre('levar',{vai,nome:e.apelido})}vai(false)}
async function sai(apaga){try{if(!apaga)await sincroniza();const certo=apaga||estado==='ok'&&retrato()===enviado;await liga();await cli.auth.signOut({scope:'local'}).catch(()=>{});if(certo)tira(`${CV}:${conta.id}`)}catch(e){}tira('cidade-login');tira(QUEM);recarrega()}
/* ---------- telas ---------- */
const sec=el('section');sec.id='conta';sec.hidden=true;sec.setAttribute('role','dialog');sec.setAttribute('aria-modal','true');sec.setAttribute('aria-labelledby','ctit');sec.innerHTML='<div class="bcx"><div class="btopo"><h2 id="ctit"></h2><button id="cfecha" type="button">Fechar (Esc)</button></div><div id="ccorpo"></div></div>';$('prog').after(sec);
const c=$('ccorpo'),aviso=(t,k='nao')=>{const a=$('caviso');if(a){a.textContent=t||'';a.className=k;a.hidden=!t}},linhaAviso=()=>{const a=el('p','nao');a.id='caviso';a.hidden=true;a.setAttribute('role','status');return a};
const falha=e=>aviso(ERRO[e.message]||(e.message==='sem_login'?'Entre de novo para continuar.':ERRO.erro));
const trabalha=(f,fn)=>async ev=>{ev?.preventDefault();const bs=[...f.querySelectorAll('button')];bs.forEach(b=>b.disabled=true);aviso('Só um instante…','');try{await fn()}catch(e){falha(e)}finally{bs.forEach(b=>b.disabled=false)}};
const campo=(id,rot,o)=>{const l=el('label','',rot),i=el('input');i.id=id;Object.assign(i,{required:true,autocapitalize:'none',spellcheck:false,...o});l.append(i);return[l,i]};
const TELAS={
entrar(novo){$('ctit').textContent=novo?'Criar conta':'Entrar';const abas=el('div','cabas');for(const[t,v]of[['Já tenho conta',false],['Criar conta',true]]){const b=bt(t,()=>abre('entrar',v));b.setAttribute('aria-pressed',v===!!novo);abas.append(b)}
 const f=el('form'),[la,a]=campo('capelido','Apelido',{type:'text',autocomplete:'username',minLength:3,maxLength:16}),[ls,s]=campo('csenha','Senha',{type:'password',autocomplete:novo?'new-password':'current-password',minLength:novo?8:1,maxLength:72}),ver=bt('Mostrar',()=>{const m=s.type==='password';s.type=m?'text':'password';ver.textContent=m?'Esconder':'Mostrar'},'sec'),env=el('button','ok',novo?'Criar e entrar':'Entrar');env.type='submit';ls.append(ver);f.append(la,ls);
 if(novo)f.append(el('p','cdica','Use um apelido, não o nome completo. Ele aparece no ranking com seus pontos, tempo e acertos, para quem tem conta. Guarde a senha: não há recuperação por e-mail.'));f.append(linhaAviso(),env);
 f.onsubmit=trabalha(f,async()=>{const k=chave(a.value);if(k.length<3||k.length>16||a.value.trim().length>16)throw Error('apelido_invalido');if(novo){let r;try{r=await(await fetch(U+'/functions/v1/cidade-entrar',{method:'POST',headers:{'content-type':'application/json',apikey:K},body:JSON.stringify({apelido:a.value.trim(),senha:s.value})})).json()}catch(e){throw Error('rede')}if(r.r!=='ok')throw Error(r.r)}
  await liga();const{error}=await cli.auth.signInWithPassword({email:k+'@cidade-dos-dados.invalid',password:s.value});if(error)throw Error(error.status===400?'login':error.status===429?'devagar_login':'rede');await entrou()});
 c.append(abas,f);const g=el('div','cgoogle');c.append(g);
 /* o botão do Google aparece sozinho quando o Google estiver ligado no painel do Supabase */
 fetch(U+'/auth/v1/settings',{headers:{apikey:K}}).then(r=>r.json()).then(j=>{if(!j.external?.google||!g.isConnected)return;g.append(el('span','','ou'),bt('Entrar com Google',async()=>{try{await liga();const{error}=await cli.auth.signInWithOAuth({provider:'google',options:{redirectTo:CASA}});if(error)throw Error('rede')}catch(e){falha(e)}},'sec'))}).catch(()=>{});if(matchMedia('(pointer:fine)').matches)a.focus()},
apelido(){$('ctit').textContent='Escolha o apelido';const f=el('form'),[l,a]=campo('capelido','Apelido',{type:'text',autocomplete:'nickname',minLength:3,maxLength:16}),b=el('button','ok','Pronto');b.type='submit';f.append(l,el('p','cdica','Não use o nome completo. O apelido aparece no ranking com seus pontos, tempo e acertos, para quem tem conta. Ele não muda depois.'),linhaAviso(),b);f.onsubmit=trabalha(f,async()=>{const r=await chama('cdd_apelido',{a:a.value.trim()});if(r!=='ok'&&r!=='ja_tem')throw Error(r);await entrou()});c.append(f)},
levar({vai,nome}){$('ctit').textContent=`Oi, ${nome}!`;c.append(el('p','cgrande','Este aparelho já tem um progresso guardado sem conta. É seu?'),el('p','','Se for seu, ele passa para a sua conta. Se for de outra pessoa, fica guardado aqui para ela.'));const l=el('div','cbts');l.append(bt('É meu, levar para a conta',()=>vai(true),'ok'),bt('Não é meu',()=>vai(false),'sec'));c.append(l)},
conta(){if(!conta)return TELAS.entrar();$('ctit').textContent=conta.apelido;const t={ok:'Progresso salvo na sua conta.',rede:'Sem internet. O progresso está salvo aqui e vai para a conta depois.',sem_login:'Seu login venceu. Entre de novo para salvar na conta. Nada se perdeu.',erro:'Não consegui salvar na conta agora. O progresso está salvo aqui.'}[estado]||'Conferindo o progresso…';c.append(el('p','cgrande',t),linhaAviso());const l=el('div','cbts');if(estado==='sem_login')l.append(bt('Entrar de novo',()=>abre('entrar'),'ok'));else l.append(bt('Ver o ranking',()=>abre('ranking'),'ok'));l.append(bt('Sair da conta',e=>{e.target.disabled=true;sai()},'sec'));c.append(l);
 let certeza=0;c.append(bt('Apagar minha conta',async e=>{if(!certeza){certeza=1;e.target.textContent='Apagar conta e progresso para sempre? Toque de novo';return}e.target.disabled=true;try{await liga();await chama('cdd_apaga');await sai(true)}catch(x){e.target.disabled=false;falha(x)}},'capaga'))},
async ranking(){$('ctit').textContent='Ranking';if(!conta){c.append(el('p','cgrande','O ranking é de quem tem conta. Entre para aparecer nele.'));const l=el('div','cbts');l.append(bt('Criar conta',()=>abre('entrar',true),'ok'),bt('Já tenho conta',()=>abre('entrar'),'sec'));return c.append(l)}
 const eu=vezTela;c.append(linhaAviso());aviso('Só um instante…','');try{await sincroniza();if(estado==='sem_login')throw Error('sem_login');const r=await chama('cdd_ranking');if(eu!==vezTela)return;aviso('');
  const d=new Date(r.semana+'T12:00'),f=new Date(d);f.setDate(f.getDate()+6);const br=x=>`${String(x.getDate()).padStart(2,'0')}/${String(x.getMonth()+1).padStart(2,'0')}`,hm=m=>m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?' '+String(m%60).padStart(2,'0'):''}`;
  c.append(el('p','csem',`Pontos da semana, de ${br(d)} a ${br(f)}. Zera na segunda.`));const o=el('ol','clista');let pos=0,ant=null;r.gente.forEach((p,i)=>{if(p.pontos!==ant){pos=i+1;ant=p.pontos}const li=el('li',(p.eu?'eu ':'')+(pos<4&&p.pontos?'m'+pos:'')),n=el('div','cnome'),x=el('div','cnums');n.append(el('b','',p.apelido+(p.eu?' (você)':'')));for(const[v,t]of[[hm(p.minutos),'jogando'],[p.seguidos+'',p.seguidos===1?'dia seguido':'dias seguidos'],[p.acerto==null?'–':p.acerto+'%','de acerto']]){const s=el('span');s.append(el('b','',v),' '+t);x.append(s)}n.append(x);const q=el('div','cpts');q.append(el('b','',p.pontos+''),el('span','','pontos'));li.append(el('i','',pos+'º'),n,q);o.append(li)});c.append(o);
  if(r.gente.length<2)c.append(el('p','','Só você por aqui. Mande o link do jogo para a galera.'));c.append(el('p','cdica','Cada acerto vale 10 pontos, cada minuto jogando vale 1, e dia com 20 minutos vale mais 20. O tempo é o de dentro do jogo. O acerto aparece depois de 10 respostas.'))}catch(e){if(eu===vezTela)falha(e)}}};
let vezTela=0;function abre(t,x){vezTela++;M.aberto=true;sec.hidden=false;c.replaceChildren();sec.dataset.tela=t;TELAS[t](x);sec.querySelector('.bcx').scrollTop=0}
function fecha(){vezTela++;M.aberto=false;sec.hidden=true}$('cfecha').onclick=fecha;addEventListener('keydown',e=>{if(e.key==='Escape'&&!sec.hidden)fecha()});
/* ---------- menu ---------- */
const mr=bt('Ranking',()=>abre('ranking')),mc=bt('',()=>abre(conta?'conta':'entrar',!conta&&undefined));mr.id='mrank';mc.id='mconta';$('meudia').after(mr,mc);
function pinta(){mc.textContent=conta?(estado==='sem_login'?'! ':'')+conta.apelido:'Entrar';mc.setAttribute('aria-label',conta?`Conta de ${conta.apelido}`:'Entrar ou criar conta');if(!sec.hidden&&sec.dataset.tela==='conta'){c.replaceChildren();TELAS.conta()}}pinta();
/* ---------- ao abrir ---------- */
if(conta){const k=`${CV}:${conta.id}:trazer`,g=le(k);if(g){delete g.z;M.junta(g);salvaAqui();tira(k)}sincroniza()}
const volta=new URLSearchParams(location.search);if(volta.has('code')||volta.has('error')){abre('entrar');aviso('Só um instante…','');liga().then(async()=>{const{data}=await cli.auth.getSession();history.replaceState(null,'',CASA);if(!data.session)throw Error('erro');await entrou()}).catch(e=>{history.replaceState(null,'',CASA);falha(e)})}
M.sincroniza=sincroniza;
})();
