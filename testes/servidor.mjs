// Servidor local do jogo: npm run jogar
import http from 'node:http';import fs from 'node:fs/promises';import path from 'node:path';import{fileURLToPath}from'node:url';
const raiz=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../site'),tipo={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg'};
export const sobe=porta=>new Promise(ok=>{const s=http.createServer(async(q,r)=>{try{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(raiz,p);if(!f.startsWith(raiz))throw 0;const b=await fs.readFile(f);r.writeHead(200,{'content-type':tipo[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});r.end(b)}catch{r.writeHead(404);r.end('não achei')}}).listen(porta,()=>ok(s))});
if(process.argv[1]===fileURLToPath(import.meta.url)){await sobe(8080);console.log('Jogo em http://localhost:8080')}
