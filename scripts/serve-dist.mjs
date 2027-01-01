import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');
const port=Number(process.env.PORT || 4173);
const routes=new Set(['/','/projects','/about','/education','/live-streaming','/api-access','/recruiter','/resume','/contact','/admin']);
const types={'.woff2':'font/woff2','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.pdf':'application/pdf','.png':'image/png','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain','.webmanifest':'application/manifest+json'};
http.createServer(async (req,res) => {
  try {
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/\/+$/, '') || '/';
    if(pathname==='/home'){res.writeHead(308,{location:'/'});return res.end();}
    let file=path.resolve(root,'.'+pathname);
    if (routes.has(pathname)) file=path.join(root,pathname==='/'?'index.html':pathname.slice(1)+'.html');
    else if(pathname==='/admin/dashboard'||pathname.startsWith('/admin/dashboard/')) file=path.join(root,'admin.html');
    let status=200;
    if(!file.startsWith(root+path.sep) || !(await stat(file).catch(()=>null))?.isFile()){file=path.join(root,'404.html');status=404;}
    const data=await readFile(file);
    res.writeHead(status,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});
    res.end(data);
  }catch{res.writeHead(400);res.end('Bad request');}
}).listen(port,'127.0.0.1',()=>console.log('Serving production build on',port));
