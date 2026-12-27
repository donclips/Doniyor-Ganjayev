const {chromium}=require('playwright');const fs=require('fs');
(async()=>{fs.mkdirSync('frames',{recursive:true});const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>Promise.all([document.fonts.load('700 40px M'),document.fonts.load('900 40px M')]));
for(let i=0;i<10;i++){await p.evaluate(i=>frame(i),i);await p.screenshot({path:`frames/${String(i+1).padStart(2,'0')}.png`})}await b.close()})();
