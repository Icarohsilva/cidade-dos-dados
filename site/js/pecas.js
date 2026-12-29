// PEÇAS prontas para montar fases: alavanca, muro com portas e pedestal. Só o mundo, sem matéria.
(()=>{
const T=window.THREE,{cena,bloco,solido,placa}=M;
M.alavanca=(x,z,l,css,cor,ligada=true)=>{const g=new T.Group();bloco(g,1.3,.6,1,0x5d6377,0,.3,0);const h=new T.Group();h.position.y=.5;bloco(h,.2,1.5,.2,0xd8dbe6,0,.75,0);bloco(h,.5,.5,.5,cor,0,1.6,0,{luz:cor,f:.4});h.rotation.z=.5;g.add(h);const p=placa(l,3.4,1.3,{bg:css,cor:'#fff',borda:10});p.position.set(0,3.1,0);g.add(p);g.position.set(x,0,z);cena.add(g);const s=solido(x-.65,x+.65,0,.7,z-.5,z+.5),a={g,h,x,z,p,mostra(v){g.visible=v;s.on=v},puxa(){M.som('alavanca');M.anima(.4,t=>h.rotation.z=.5-Math.sin(t*3.14))}};a.mostra(ligada);return a};
/* muro de lado a lado, com uma porta em cada x de "portas" (vão de 4) */
M.muro=(z,portas=[0],cor=[0xff7a2f,0xffa04d])=>{for(let x=-12;x<12;x+=2){if(portas.some(c=>x+1>c-2&&x+1<c+2))continue;for(let y=0;y<4;y+=2)bloco(cena,2,2,1.2,(x/2+y/2)&1?0x8b93a8:0x9aa2b6,x+1,y+1,z);if((x/2)&1)bloco(cena,2,1,1.2,0x9aa2b6,x+1,4.5,z);solido(x,x+2,0,9,z-.6,z+.6)}
 return portas.map(c=>{const g=new T.Group();for(let y=0;y<4;y++)for(let x=0;x<4;x++)bloco(g,.96,.96,.7,cor[(x+y)&1],x-1.5,y+.5,0);g.position.set(c,0,z);cena.add(g);const s=solido(c-2,c+2,0,9,z-.4,z+.4);return{g,s,x:c,z,aberta:false,abre(ja){if(this.aberta)return;this.aberta=true;s.on=false;if(ja){g.visible=false;return}M.som('alavanca');M.anima(1.1,t=>g.position.y=-4.2*M.suave(t),()=>g.visible=false)}}})};
/* o alvo da tecla E mais perto, numa lista de {x,z,y?,f,quando?} */
M.perto=(l,d=2.4)=>{const p=M.P.pos;return l.filter(a=>(a.quando?a.quando():true)&&Math.hypot(a.x-p.x,a.z-p.z)<(a.d||d)).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z)).map(a=>({x:a.x,y:a.y||2.5,z:a.z+.8,f:a.f}))[0]||null};
})();
