const fs=require('fs'), path=require('path');
const root=path.resolve(__dirname,'..'), dist=path.join(root,'dist');
fs.rmSync(dist,{recursive:true,force:true});fs.mkdirSync(dist,{recursive:true});
for(const name of ['index.html','site.css','site.js'])fs.copyFileSync(path.join(root,name),path.join(dist,name));
for(const name of ['assets','programs','about','faq','contact'])fs.cpSync(path.join(root,name),path.join(dist,name),{recursive:true});
console.log('Built 5-page Dizcovery Kidz Club House #3 website in dist/');
