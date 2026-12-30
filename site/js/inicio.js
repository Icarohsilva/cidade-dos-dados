// INÍCIO: carrega a fase escolhida (uma por vez) e liga o menu.
(()=>{
if(!window.M||!M.entraArena){document.getElementById('falha').hidden=false;return}
const {$}=M,id=FASES.some(f=>f.id===M.save.atual)?M.save.atual:FASES[0].id,arq=FASES.find(f=>f.id===id).arq,s=document.createElement('script');s.src=arq+(window.VERSAO?'?v='+VERSAO:'');s.onerror=()=>$('falha').hidden=false;
s.onload=()=>{
 if(!window.comecar){$('falha').hidden=false;return}
 const total=()=>FASE.poderes.length+1;let saiu=false;
 function menu(){if(saiu)return;const f=M.prog(),v=M.vencidas().length,m=Math.floor(M.minHoje()),fim=f>=total();$('jogar').textContent=f===0?'Jogar':fim?'Lutar de novo':'Continuar';$('revisar').hidden=!v;$('revisar').textContent=`Lembrar hoje (${v})`;$('repete').hidden=!fim;const algum=FASES.some(x=>M.prog(x.id)>=x.poderes);const pe=M.provaEstado();$('prova').hidden=!pe.temas;$('prova').disabled=!pe.aberta;$('prova').className=pe.aberta?'rev':'';$('prova').textContent=pe.txt;$('treino').hidden=$('leitura').hidden=!algum;$('leitura').textContent=`Escada da prova: degrau ${M.degrau()}`;$('recom').hidden=!f;$('meudia').textContent=`Meu dia: ${m} de ${META_DIA} min`;
  $('msub').textContent=!f?'Corra, pule e construa. Cada poder que você ganha é um pedaço da prova.':!fim?`Você tem ${f} de ${FASE.poderes.length} poderes. ${f>=FASE.poderes.length?'Falta o chefe.':'Bora!'}`:HOJE.data===M.dia()?`Hoje: ${HOJE.titulo}.`:v?'Tem coisa para lembrar hoje. Comece por ela.':'Mande "hoje" no Claude para chegar novidade.'}
 M.onSave=()=>{if(M.save.hat)M.vesteHat(M.save.hat);menu()};M.onSave();
 M.usaEvento(HOJE.data===M.dia()&&HOJE.evento||M.eventoDe(M.dia()));
 M.cine={p:new THREE.Vector3(-9,7.5,15),a:new THREE.Vector3(3,1,-22)};M.P.pos.set(-1.2,0,6.6);M.P.dir=.25;M.cam.position.set(-9,7.5,15);
 const vai=m=>{saiu=true;$('menu').hidden=true;M.cine=null;M.som('certo');document.activeElement?.blur();comecar(m)};
 // atalhos das missões. Com a partida aberta, volta ao menu antes
 M.aoIr(x=>{const[a,b]=x.split(/:(.*)/s);if(a==='mao')return M.abreBancada(QUESTOES.find(q=>q.id===b));if(a==='banco')return M.abreBancada();if(a==='prova'&&!M.provaEstado().aberta)return M.abreProg('cronograma');if(a==='aula')return M.professor(b);if(a==='zero')return M.professor(b,{jeito:'zero'});if(a==='fase'){M.save.atual=b;M.salva();return setTimeout(()=>location.reload(),400)}if(!saiu)vai(a==='chefe'?null:x)});
 $('jogar').onclick=()=>vai();$('revisar').onclick=()=>vai('revisao');$('prova').onclick=()=>M.provaEstado().aberta&&vai('prova');$('treino').onclick=()=>vai('treino');$('leitura').onclick=()=>vai('leitura');$('repete').onclick=()=>vai('repetir');$('mbanco').onclick=()=>M.abreBancada();$('meudia').onclick=()=>M.abreProg('hoje');$('bbanc').onclick=e=>{e.currentTarget.blur();M.teclaB()};
 let certeza=0;$('recom').onclick=()=>{if(!certeza){certeza=1;$('recom').textContent='Apagar tudo? Clique de novo';return}M.save={v:1,fase:0,q:{},ts:0,z:Date.now()};M.salva();setTimeout(()=>location.reload(),500)};
 $('fok').onclick=$('bmenu').onclick=()=>{M.salva();setTimeout(()=>location.reload(),150)};
 $('bsom').onclick=()=>{$('bsom').classList.toggle('off',!M.alternaSom());$('bsom').blur()};$('bvoz').onclick=()=>{$('bvoz').classList.toggle('off',!M.alternaVoz());$('bvoz').blur()};$('brep').onclick=$('qler').onclick=e=>{M.repete();e.currentTarget.blur()};
 M.liga()};
document.body.append(s)})();
