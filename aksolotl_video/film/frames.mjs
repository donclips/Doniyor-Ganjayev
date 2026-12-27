import {startStaticServer} from '../core/render/server.mjs';
import {chromium} from 'playwright';
import fs from 'fs';
const [from,to]=process.argv.slice(2).map(Number);
const srv=await startStaticServer();
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(srv.baseUrl+'/styles/axo/index.html?aspect=9:16&capture=1');
await p.waitForFunction(()=>window.READY===true,null,{timeout:300000});
fs.mkdirSync('au/f',{recursive:true});
for(let n=from;n<to;n++){const f=`au/f/${String(n).padStart(5,'0')}.jpg`;if(fs.existsSync(f))continue;
 const c=await p.evaluate(t=>{window.seekTo(t);return window.STAGE.canvas.toDataURL('image/jpeg',.93)},n/30);
 fs.writeFileSync(f+'.tmp',Buffer.from(c.split(',')[1],'base64'));fs.renameSync(f+'.tmp',f);if(n%100==0)console.log('frame',n)}
await b.close();process.exit(0);
