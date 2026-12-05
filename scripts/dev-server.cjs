const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const root=path.resolve(__dirname,'..',process.argv.includes('--dist')?'dist':'.');
const mimes={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon','.txt':'text/plain; charset=utf-8'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let requested;
  try{requested=decodeURIComponent(u.pathname);}catch{res.writeHead(400);return res.end('Bad URL')}
  const normalized=path.normalize(requested).replace(/^([/\\])+/, '');
  let target=path.resolve(root,normalized);
  if(target!==root && !target.startsWith(root+path.sep)){res.writeHead(403);return res.end('Forbidden')}
  try{
    if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
    if(!fs.existsSync(target)&&!path.extname(target)&&fs.existsSync(target+path.sep+'index.html'))target=target+path.sep+'index.html';
    const data=fs.readFileSync(target);
    res.writeHead(200,{'Content-Type':mimes[path.extname(target).toLowerCase()]||'application/octet-stream','Cache-Control':'no-cache'});res.end(data)
  }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Not found')}
});
const port=parseInt(process.env.PORT||'5173',10);server.listen(port,'0.0.0.0',()=>{
 console.log(`\n  Local:   http://localhost:${port}/`);
 const urls=Object.values(os.networkInterfaces()).flat().filter(v=>v.family==='IPv4'&&!v.internal).map(v=>`http://${v.address}:${port}/`);
 urls.forEach(url=>console.log(`  Network: ${url}`));
 if(!urls.length)console.log('  Network: use your computer LAN IPv4 address on port '+port);
 console.log('');
});
