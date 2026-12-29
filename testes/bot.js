window.bot=(()=>{const {P,M}=__t,log=[];M.pausa=true;const st=(n=1)=>{for(let i=0;i<n;i++)M.avanca(1/60)};
const solta=()=>{for(const k in M.tec)M.tec[k]=0};
function vai(x,z,{tol=.35,max=900,pula=false,ate}={}){let n=0,ant=[P.pos.x,P.pos.z],par=0;while(n++<max){const dx=x-P.pos.x,dz=z-P.pos.z;if(Math.hypot(dx,dz)<tol)break;if(ate&&ate())break;if(M.modo!=='jogo'){solta();st();continue}
 M.tec.d=dx>.15?1:0;M.tec.e=dx<-.15?1:0;M.tec.t=dz>.15?1:0;M.tec.f=dz<-.15?1:0;
 if(n%12===0){if(Math.hypot(P.pos.x-ant[0],P.pos.z-ant[1])<.2)P.buf=.14;ant=[P.pos.x,P.pos.z]}
 if(pula&&P.chao&&pula())P.buf=.14;st()}solta();let q=0;while(!P.chao&&q++<70)st();st(4);return n<max}
const espera=(c,max=1500)=>{let n=0;while(!c()&&n++<max)st();return n<max};
return{st,vai,espera,log,solta}})();
