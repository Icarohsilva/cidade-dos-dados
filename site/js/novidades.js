// NOVIDADES sem gastar tokens: o mundo muda sozinho a cada dia e o visual se desbloqueia com tempo de estudo.
(()=>{
const T=window.THREE,{P,bloco,cena,bip}=M;
/* ---- evento do dia ---- */
const EV=M.EVENTOS={
 sol:{n:'Dia de sol',d:'Mundo clássico.'},
 noite:{n:'Noite estrelada',d:'A cidade acende as janelas.',ceu:['#050a24','#13205a','#2a3f8f','#1b2a66'],nev:0x1b2a66,h:[0x8fa8ff,0x2a2f55,1.15],s:[0xa9bcff,1.1],mar:0x4a5aa8,p:'estrela'},
 neve:{n:'Dia de neve',d:'Está nevando na cidade.',ceu:['#7fa6c9','#b9d3e6','#e6f1f8','#dbe9f2'],nev:0xdbe9f2,h:[0xffffff,0xa9b8c4,2],s:[0xf3f8ff,1.7],p:'neve'},
 pordosol:{n:'Pôr do sol',d:'Tudo fica laranja.',ceu:['#4b2a7b','#d0557a','#ffb36b','#ff9a6b'],nev:0xff9a6b,h:[0xffd9b8,0x7a4a6a,1.6],s:[0xff9d5c,2.7],mar:0xffa8a0},
 chuva:{n:'Temporal',d:'Chuva forte. Segure o capacete.',ceu:['#2c3a4d','#4f6478','#7d92a3','#6f8596'],nev:0x6f8596,h:[0xbfd0de,0x44504a,1.5],s:[0xcfe0ee,1],mar:0x8a9aa8,p:'chuva'},
 arcade:{n:'Modo arcade',d:'Pixels gigantes, como nos anos 90.',pixel:.42},
 cabecao:{n:'Dia do cabeção',d:'Sim, é isso mesmo.',cab:1.75},
 festa:{n:'Dia de festa',d:'Todo pulo solta confete.',p:'confete',pulo:1},
 outono:{n:'Vento de outono',d:'Folhas por todo lado.',ceu:['#4a90c2','#a9cfe0','#ffe2b0','#f3d6a0'],nev:0xf3d6a0,h:[0xfff0d6,0x9a7a4a,1.8],s:[0xffd9a0,2.6],p:'folha'},
 virada:{n:'Noite de virada',d:'Fogos sobre a cidade. Feliz ano novo!',ceu:['#050a24','#13205a','#3a2a7f','#1b2a66'],nev:0x1b2a66,h:[0x9fb0ff,0x2a2f55,1.2],s:[0xb9c8ff,1.1],mar:0x4a5aa8,p:'estrela',fogos:1}};
const giro=['noite','cabecao','pordosol','neve','arcade','festa','outono','chuva','sol'];
M.eventoDe=dia=>{if(/-12-31$|-01-01$/.test(dia))return'virada';const[a,m,d]=dia.split('-').map(Number);return giro[(Math.round(Date.UTC(a,m-1,d)/864e5)+4)%giro.length]};
let ev=null,part=null,fg=0;const CORP={neve:[[0xffffff],1.8,.16],chuva:[[0x9fd0ff],22,.05],folha:[[0xe07b2f,0xd6a12f,0xb8452f],2.4,.24],confete:[[0xffd23f,0xff5d73,0x38c6ff,0x7ce05a],2.6,.18]};
M.usaEvento=id=>{ev=EV[id]||EV.sol;if(ev.ceu){M.pintaCeu(ev.ceu);cena.fog.color.setHex(ev.nev)}if(ev.h){M.hemi.color.setHex(ev.h[0]);M.hemi.groundColor.setHex(ev.h[1]);M.hemi.intensity=ev.h[2]}if(ev.s){M.sol.color.setHex(ev.s[0]);M.sol.intensity=ev.s[1]}
 if(ev.mar)M.mar.color.setHex(ev.mar);
 if(ev.pixel){M.nitidez(ev.pixel);M.$('tela').style.imageRendering='pixelated'}if(ev.cab){P.h.scale.setScalar(ev.cab);bip.scale.setScalar(1.5)}
 if(ev.p==='estrela'){const g=new T.BufferGeometry(),v=[];for(let i=0;i<500;i++){const a=Math.random()*6.283,y=Math.random();v.push(Math.cos(a)*230*Math.sqrt(1-y*y),20+y*200,Math.sin(a)*230*Math.sqrt(1-y*y))}g.setAttribute('position',new T.Float32BufferAttribute(v,3));M.ceu.add(new T.Points(g,new T.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,fog:false})))}
 else if(ev.p&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const[cor,vel,t]=CORP[ev.p],n=ev.p==='chuva'?420:260,im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial({emissive:0x555555}),n),c=new T.Color();im.frustumCulled=false;part={im,vel,t,k:ev.p,l:Array.from({length:n},()=>[Math.random()*50-25,Math.random()*22,Math.random()*40-37,Math.random()*6])};for(let i=0;i<n;i++)im.setColorAt(i,c.setHex(cor[i%cor.length]));cena.add(im)}
 return ev};
const o=new T.Object3D();let chao=true;
M.climaQuadro=(dt,t)=>{if(part){part.l.forEach((q,i)=>{q[1]-=part.vel*dt;if(q[1]<-2)q[1]+=22;const b=part.k==='chuva'?0:Math.sin(t*1.3+q[3])*.9;o.position.set(P.pos.x+q[0]+b,P.pos.y+q[1],P.pos.z+q[2]);o.scale.set(part.t,part.k==='chuva'?.9:part.k==='neve'?part.t:part.t*.2,part.t);o.rotation.set(part.k==='chuva'?0:t+q[3],q[3],0);o.updateMatrix();part.im.setMatrixAt(i,o.matrix)});part.im.instanceMatrix.needsUpdate=true}
 if(ev?.pulo){if(!P.chao&&chao&&P.v.y>5)M.confete(P.pos.clone(),14);chao=P.chao}
 if(ev?.fogos&&(fg-=dt)<0){fg=.8+Math.random()*1.4;M.confete(new T.Vector3(P.pos.x+(Math.random()-.5)*46,P.pos.y+12+Math.random()*9,P.pos.z-24-Math.random()*16),46)}};
/* ---- visual do personagem: libera com minutos de estudo ---- */
const L={liso:1};M.CHAPEUS=[
 [0,'Capacete',g=>{bloco(g,.72,.24,.66,0xffd23f,0,.6,0);bloco(g,.72,.08,.24,0xffd23f,0,.5,.4);bloco(g,.16,.16,.1,0xffffff,0,.64,.36,{liso:1,luz:0xffffff})}],
 [30,'Boné virado',g=>{bloco(g,.68,.24,.62,0xe0384f,0,.62,0);bloco(g,.5,.07,.34,0xe0384f,0,.54,-.44)}],
 [90,'Orelhas de gato',g=>{bloco(g,.68,.14,.62,0x2a2140,0,.58,0);for(const s of[-1,1]){bloco(g,.22,.3,.16,0x2a2140,s*.22,.78,0);bloco(g,.1,.16,.05,0xff8fb0,s*.22,.75,.09,L)}}],
 [180,'Palha',g=>{bloco(g,1.25,.08,1.2,0xe8c46a,0,.52,0);bloco(g,.66,.3,.62,0xe8c46a,0,.7,0);bloco(g,.68,.09,.64,0xb8452f,0,.62,0)}],
 [360,'Moicano neon',g=>{for(let i=0;i<5;i++)bloco(g,.16,.34+.1*(2-Math.abs(i-2)),.13,0x39ffb0,0,.74,-.26+i*.13,{liso:1,luz:0x39ffb0,f:.9})}],
 [600,'Elmo cavaleiro',g=>{bloco(g,.76,.5,.72,0xb8c0cf,0,.5,-.02);bloco(g,.78,.12,.1,0x3a4152,0,.38,.36);bloco(g,.12,.42,.42,0xe0384f,0,.94,-.06)}],
 [1000,'Astronauta',g=>{bloco(g,.98,.98,.94,0xbfeaff,0,.32,0,{liso:1,op:.34});bloco(g,1.02,.12,.98,0xffffff,0,-.12,0);bloco(g,.1,.3,.1,0xff5d73,.42,.92,0,{liso:1,luz:0xff5d73})}],
 [1800,'Coroa de Auditor',g=>{bloco(g,.7,.18,.66,0xffc21a,0,.62,0,{luz:0xffc21a,f:.35});for(const[x,z]of[[-.28,.26],[0,.28],[.28,.26],[-.28,-.26],[.28,-.26]])bloco(g,.12,.2,.12,0xffc21a,x,.8,z,{luz:0xffc21a,f:.35});bloco(g,.12,.12,.06,0xe0384f,0,.63,.35,{liso:1,luz:0xe0384f})}]];
M.minutos=()=>Object.values(M.save.d||{}).reduce((a,d)=>a+(d.s||0)/60+(d.f||0),0);
M.vesteHat=i=>{P.hat.clear();(M.CHAPEUS[i]||M.CHAPEUS[0])[2](P.hat)};
M.vesteHat(0);
})();
