// MODELO DE FASE. Copie para js/fase-<id>.js, troque o conteúdo e registre em js/plano.js (window.FASES).
// Regras do mundo: comece perto de (0,0,4) e avance para z negativo, até z = -100. A arena já existe de z -107 a -138.
window.FASE={id:'modelo',poderes:['ALAVANCA'],temas:['Tema das questões do poder 1'],fim:'Você já sabe usar a alavanca.'};
(()=>{
const T=window.THREE,{$,P,cena,bloco,solido,ilha,placa,cubo,sql,acende,resultado,poeLinha,carta,andar,ganha,pinta,entraArena}=M;
ilha(-7,7,-12,9,0);ilha(-8,8,-40,-19,0);[[-5,0,4],[5,0,-6]].forEach(a=>M.arvore(...a));
// ponte que só aparece com a ação certa
const ponte=[-13.5,-17].map(z=>{const g=new T.Group();bloco(g,3,1,3,0x6b5bd6,0,-.5,0);g.position.set(0,0,z);g.visible=false;cena.add(g);return{g,s:solido(-1.5,1.5,-1,0,z-1.5,z+1.5,false)}});
const al=new T.Group();bloco(al,1.3,.6,1,0x5d6377,0,.3,0);const cabo=bloco(al,.2,1.5,.2,0xd8dbe6,0,1.2,0);al.position.set(4,0,-9);cena.add(al);const pl=placa(['PUXE'],2.6,1,{bg:'#137a4a',cor:'#fff'});pl.position.set(4,3,-9);cena.add(pl);
let feito=false,chegou=false;
function puxa(ja){feito=true;ponte.forEach(p=>{p.g.visible=true;p.s.on=true});cabo.rotation.z=.6;if(ja)return;M.som('alavanca');M.confete(P.pos.clone().setY(3),30);acende(1);M.depois(.8,()=>carta('ALAVANCA','Você fez a ponte aparecer com uma ação.','PONTE = LIGADA','Frase curta que cai na prova.',()=>ganha(1)))}
// alvo(): o que a tecla E faz agora. Devolva {x,y,z,f} ou null
const alvo=()=>!feito&&Math.hypot(4-P.pos.x,-9-P.pos.z)<2.4?{x:4,y:2.3,z:-8.4,f:()=>puxa()}:null;
M.acao=()=>{if(M.acaoBase())return;alvo()?.f()};
M.caiu=()=>{};
M.quadro=(dt,t)=>{const jogo=M.modo==='jogo'&&!M.naArena();M.quadroBase(dt,t,jogo?alvo():null);if(jogo&&P.pos.z<-20)P.cp.set(0,.1,-22);if(jogo&&P.pos.z<-34&&!chegou&&M.prog()>=1){chegou=true;entraArena('chefe')}};
// começar(modo): refaz o que já foi vencido e solta o jogador no ponto certo
window.comecar=modo=>{const n=modo==='repetir'?0:M.prog();if(modo==='repetir')modo=null;for(let i=0;i<n;i++)andar(i,true);pinta();if(n>=1)puxa(true);$('bip').hidden=true;$('hud').hidden=false;if(modo||n>=1)return entraArena(modo||'chefe');
 P.pos.set(0,.1,4);P.cp.set(0,.1,4);P.dir=Math.PI;M.camJa();M.modo='jogo';sql([['A PONTE',0],['LIGA',1]]);acende(0);M.fala('Puxe a alavanca com a tecla E.')};
})();
