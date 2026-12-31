const fs=require('fs'),path=require('path');
function decBuf(buf,dest){fs.mkdirSync(path.dirname(dest),{recursive:true});
 fs.writeFileSync(dest,buf);console.log(dest,buf.length,'bytes');}
function dec(src,dest){decBuf(Buffer.from(fs.readFileSync(src,'utf8').trim(),'base64'),dest);}
fs.mkdirSync('public',{recursive:true});
fs.copyFileSync('index.html','public/index.html');
dec('assets-b64/photo.jpg.b64','public/photo.jpg');
for(const dir of ['videos','thumbs']){
 const files=fs.readdirSync('assets-b64/'+dir).sort();
 const done=new Set();
 for(const f of files){
  if(f.endsWith('.b64')) dec('assets-b64/'+dir+'/'+f,'public/'+dir+'/'+f.slice(0,-4));
  else if(/\.b64\.part\d+$/.test(f)){
   const base=f.replace(/\.part\d+$/,'');
   if(done.has(base)) continue; done.add(base);
   const parts=files.filter(x=>x.startsWith(base+'.part')).sort();
   const b64=parts.map(p=>fs.readFileSync('assets-b64/'+dir+'/'+p,'utf8').trim()).join('');
   decBuf(Buffer.from(b64,'base64'),'public/'+dir+'/'+base.slice(0,-4));
  }
 }
}
