const fs=require('fs'),path=require('path');
function dec(src,dest){fs.mkdirSync(path.dirname(dest),{recursive:true});
 const buf=Buffer.from(fs.readFileSync(src,'utf8').trim(),'base64');
 fs.writeFileSync(dest,buf);console.log(dest,buf.length,'bytes');}
fs.mkdirSync('public',{recursive:true});
fs.copyFileSync('index.html','public/index.html');
dec('assets-b64/photo.jpg.b64','public/photo.jpg');
for(const dir of ['videos','thumbs']){
 for(const f of fs.readdirSync('assets-b64/'+dir)){
  if(f.endsWith('.b64')) dec('assets-b64/'+dir+'/'+f,'public/'+dir+'/'+f.slice(0,-4));
 }
}
