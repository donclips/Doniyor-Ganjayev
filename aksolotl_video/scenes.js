const W=1080,H=1920,TAU=Math.PI*2;
let x;
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function bg(a,b){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,W,H)}
function el(cx,cy,rx,ry,c,r=0){x.fillStyle=c;x.beginPath();x.ellipse(cx,cy,rx,ry,r,0,TAU);x.fill()}
function glow(cx,cy,r,c){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)}
function line(pts,w,c){x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=4)x.quadraticCurveTo(pts[i],pts[i+1],pts[i+2],pts[i+3]);x.stroke()}
function water(seed){const r=rng(seed);x.save();x.globalAlpha=.07;x.fillStyle='#bff';for(let i=0;i<4;i++){const px=100+i*260;x.beginPath();x.moveTo(px,0);x.lineTo(px+90,0);x.lineTo(px-120,H);x.lineTo(px-320,H);x.fill()}x.restore();
 for(let i=0;i<60;i++){el(r()*W,r()*H,3+r()*9,3+r()*9,`rgba(200,250,255,${.1+r()*.25})`)}}
function floor(c1,c2){x.fillStyle=c1;x.beginPath();x.moveTo(0,1560);x.bezierCurveTo(300,1480,700,1640,1080,1520);x.lineTo(1080,1920);x.lineTo(0,1920);x.fill();const r=rng(9);for(let i=0;i<34;i++)el(r()*W,1620+r()*300,30+r()*70,22+r()*40,c2)}
function weeds(px,py,c,s=1){for(let i=0;i<4;i++){const dx=(i-1.5)*55*s;line([px+dx,py,px+dx-60*s,py-150*s,px+dx+10,py-(260+i*40)*s],26*s,c)}}
const PINK={body:'#ff9fbf',dark:'#e9709d',belly:'#ffd0df',gill:'#ff4f7b',tip:'#ff86a6'},
 WILD={body:'#6f7d4f',dark:'#4c5938',belly:'#a3ad7c',gill:'#9b5b62',tip:'#c57b80'};
// front-facing axolotl, head centre at 0,0
function gills(p){for(const s of[-1,1])[[-70,-.75],[10,-.15],[90,.4]].forEach(([y,a])=>{x.save();x.translate(s*225,y);x.scale(s,1);x.rotate(a);line([0,0,80,-12,165,-8],42,p.gill);for(let k=40;k<=165;k+=25){line([k,-8,k+14,-30,k+32,-44],13,p.tip);line([k,-8,k+14,14,k+32,28],13,p.tip)}x.restore()})}
function face(px,py,s,p,o={}){x.save();x.translate(px,py);x.rotate(o.tilt||0);x.scale(s,s);
 line([90,230,330,420,200,620],120,p.dark);
 el(0,260,170,230,p.body);el(0,300,115,170,p.belly);
 for(const q of[-1,1]){line([q*120,200,q*230,250,q*235,350],58,p.body);for(const d of[-40,0,40])line([q*235,350,q*(235+d*.5),375,q*(235+d),400],22,p.body);line([q*110,400,q*190,440,q*185,520],58,p.dark)}
 gills(p);el(0,0,265,200,p.body);el(0,45,215,130,p.belly);el(0,-35,255,165,p.body);
 for(const q of[-1,1]){el(q*135,-25,38,44,'#1b1330');el(q*135-12,-40,13,13,'#fff');el(q*178,48,40,22,'rgba(255,80,130,.45)')}
 if(o.mouth){el(0,85,95,75,'#5a1a3c');el(0,118,60,34,'#ff6f8f')}else{x.strokeStyle='#7a2a50';x.lineWidth=14;x.lineCap='round';x.beginPath();x.arc(0,10,95,.3*Math.PI,.7*Math.PI);x.stroke()}
 x.restore()}
// side-view axolotl facing left
function side(px,py,s,p,o={}){x.save();x.translate(px,py);x.rotate(o.r||0);x.scale(s,s);
 x.fillStyle=p.dark;x.beginPath();x.moveTo(60,-70);x.bezierCurveTo(300,-170,420,-20,560,-40);x.bezierCurveTo(430,60,300,110,60,70);x.fill();
 for(const [a,b] of[[-60,1],[130,1]]){line([a,40,a-20,110,a+20,150],52,p.body);for(const d of[-35,0,35])line([a+20,150,a+d*.5,165,a-10+d,188],18,p.body)}
 el(40,0,210,100,p.body);el(30,40,170,55,p.belly);
 for(const [dx,dy,a] of[[-80,-70,-1.9],[-50,-55,-1.1],[-40,-20,-.35]]){x.save();x.translate(dx,dy);x.rotate(a);line([0,0,70,0,130,0],34,p.gill);for(let k=35;k<=130;k+=24){line([k,0,k+10,-18,k+28,-30],10,p.tip);line([k,0,k+10,18,k+28,30],10,p.tip)}x.restore()}
 el(-190,-5,135,100,p.body);
 el(-235,-30,24,28,'#1b1330');el(-243,-40,9,9,'#fff');el(-200,30,28,16,'rgba(255,80,130,.45)');
 if(o.open){x.fillStyle='#5a1a3c';x.beginPath();x.moveTo(-240,30);x.lineTo(-335,-5);x.quadraticCurveTo(-350,45,-320,80);x.fill()}else line([-312,22,-280,45,-245,32],11,'#7a2a50');
 x.restore()}
function txt(t,px,py,size,c,o={}){x.save();x.font=`900 ${size}px M`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.2;x.strokeStyle=o.stroke||'#1b1330';x.strokeText(t,px,py);x.fillStyle=c;x.fillText(t,px,py);x.restore()}
function headline(lines){lines.forEach((l,i)=>{let s=100;x.font=`900 ${s}px M`;while(x.measureText(l).width>920)x.font=`900 ${--s}px M`;txt(l,540,250+i*118,s,i==lines.length-1?'#ffd93d':'#fff')})}
function subtitle(words,hi){x.font='700 50px M';const rows=[[]];for(const [i,w] of words.split(' ').entries()){const r=rows[rows.length-1];if(x.measureText([...r.map(a=>a[0]),w].join(' ')).width>840&&r.length)rows.push([[w,i]]);else r.push([w,i])}
 const show=rows.slice(0,2),y0=1600;x.fillStyle='rgba(27,19,48,.86)';x.beginPath();x.roundRect(80,y0-55,920,show.length*76+38,36);x.fill();x.textBaseline='middle';x.textAlign='left';
 show.forEach((r,j)=>{let px=540-x.measureText(r.map(a=>a[0]).join(' ')).width/2;for(const [w,i] of r){x.fillStyle=i==hi?'#56ffe8':'#fff';x.fillText(w,px,y0+j*76);px+=x.measureText(w+' ').width}})}
function helix(cx,y0,y1){for(let y=y0;y<y1;y+=48){const a=y/110,d=Math.sin(a)*130;line([cx-d,y,cx,y,cx+d,y],14,'#8ff6ff');}for(const [q,c] of[[1,'#56ffe8'],[-1,'#ff5fa8']]){x.strokeStyle=c;x.lineWidth=34;x.lineCap='round';x.beginPath();for(let y=y0;y<=y1;y+=8){const px=cx+q*Math.sin(y/110)*130;y==y0?x.moveTo(px,y):x.lineTo(px,y)}x.stroke()}}
function pyramid(cx,by,w,c){for(let i=0;i<5;i++){const ww=w*(1-i*.16);x.fillStyle=c;x.fillRect(cx-ww/2,by-(i+1)*80,ww,76)}x.fillStyle='#ffd39a';x.fillRect(cx-w*.07,by-400,w*.14,400);x.fillStyle=c;x.fillRect(cx-90,by-500,180,100);x.fillStyle='#2b1844';x.fillRect(cx-28,by-465,56,65)}

const SCENES=[
{head:["OYOG'I UZILSA —","YANA O'SADI?!"],sub:"Oyog'i uzilsa, yangisi o'sib chiqadi.",draw(){bg('#123a7a','#0a1440');glow(540,900,700,'rgba(80,220,255,.45)');water(3);floor('#2a1c5c','#3a2a78');weeds(120,1620,'#1fbf9c');weeds(960,1600,'#16907f');face(540,860,1.25,PINK)}},
{head:["AKSOLOTL","YURAK • MIYA • ORQA MIYA"],sub:"Yuragi, miyasi va orqa miyasi shikastlansa ham",draw(){bg('#3b1d7a','#120a3a');water(5);floor('#241355','#38207a');glow(540,1000,520,'rgba(255,200,80,.45)');side(500,1100,1.35,PINK);
 [[370,640,'♥'],[540,540,'🧠'],[720,640,'⚡']].forEach(([a,b,t],i)=>{el(a,b,85,85,['#ff4f7b','#8a5cff','#ffb020'][i]);x.textAlign='center';x.textBaseline='middle';x.font='900 90px sans-serif';x.fillStyle='#fff';if(i==1){for(const [u,v,r] of[[-28,-8,30],[10,-24,32],[30,10,30],[-10,20,32]])el(a+u,b+v,r,r,'#ffc6e0');line([a,b-40,a-18,b,a+4,b+38],7,'#8a5cff')}else x.fillText(t,a,b+4)})}},
{head:["CHANDIQ","QOLMAYDI"],sub:"Suyagi, mushagi, asabi — hammasi qaytadan quriladi",draw(){bg('#0e4f63','#08203a');water(7);
 [[0,590,'1'],[1,920,'2'],[2,1250,'3']].forEach(([k,y])=>{el(540,y+40,460,160,'rgba(255,255,255,.08)');line([140,y,330,y+10,520,y+60],130,PINK.body);el(520,y+60,[66,82,90][k],[66,82,90][k],PINK.body);
  if(k==1)for(const d of[-55,0,55])line([550,y+60+d*.6,610,y+60+d,640,y+60+d*1.3],44,PINK.body);if(k==2)for(const d of[-100,-35,35,100])line([550,y+60+d*.3,660,y+60+d*.8,780,y+60+d*1.2],46,PINK.body);
  txt(String(k+1),940,y-60,70,'#56ffe8')})}},
{head:["GENOMI","10 BAROBAR KATTA"],sub:"32 milliard harf!",draw(){bg('#201a6b','#070822');glow(540,800,600,'rgba(60,230,255,.3)');water(11);helix(540,470,1180);face(540,1300,.55,PINK)}},
{head:["UMRBOD","BOLA"],sub:"Ulg'aysa ham jabralarini tashlamaydi",draw(){bg('#ff8a5c','#8a2b7a');glow(540,800,650,'rgba(255,230,150,.6)');water(13);face(540,950,1.5,PINK);[[180,560],[900,520],[860,1340]].forEach(([a,b])=>txt('✦',a,b,90,'#fff'))}},
{head:["3 XIL","NAFAS"],sub:"Jabrasi, terisi va o'pkasi bilan",draw(){bg('#a8f4ff','#0f5f8a');x.fillStyle='#eafcff';x.fillRect(0,0,W,500);line([0,500,270,465,540,500,810,535,1080,500],14,'#fff');water(17);floor('#0d4668','#135a7e');side(560,930,1.15,WILD,{r:.6});
 [[210,540,40],[260,640,24],[170,690,16]].forEach(([a,b,r])=>el(a,b,r,r,'rgba(255,255,255,.8)'));[['JABRA',830,700],['TERI',850,1150],["O'PKA",240,1270]].forEach(([t,a,b])=>{x.fillStyle='#ff5770';x.beginPath();x.roundRect(a-140,b-50,280,100,50);x.fill();txt(t,a,b+3,52,'#fff')})}},
{head:["CHANGYUTGICH","OG'IZ!"],sub:"Tishlamaydi — so'rib oladi",draw(){bg('#0f7a78','#0b2350');water(19);floor('#c9a46a','#b48d52');side(690,1020,1.35,PINK,{open:true});
 line([110,1000,160,940,210,1000,240,1040,280,995],40,'#ff5533');for(let i=0;i<7;i++){const d=(i-3)*85;line([60,1010+d*2,160,1010+d,230,1012+d*.45],9,'rgba(255,255,255,.7)')}txt('JIVVV!',330,700,110,'#ffd93d')}},
{head:["ATSTEKLAR XUDOSI","XOLOTL"],sub:"O'limdan qochib aksolotlga aylangan",draw(){bg('#ff9a56','#5a1f6e');el(540,820,230,230,'#ffd66b');pyramid(190,1130,460,'#7a2f5e');pyramid(900,1130,420,'#8c3a63');
 x.fillStyle='#0f5a6e';x.fillRect(0,1130,W,790);for(let i=0;i<9;i++)line([60+i*110,1170+(i%3)*30,110+i*110,1150+(i%3)*30,170+i*110,1170+(i%3)*30],8,'#56ffe8');
 const d='#241033';x.save();x.translate(540,760);for(let i=-4;i<=4;i++){x.save();x.rotate(i*.22);el(0,-200,34,130,i%2?'#19c39c':'#0f8f78');x.restore()}
 line([-60,230,-80,330,-90,390],60,d);line([60,230,80,330,90,390],60,d);el(0,140,110,150,d);line([-90,80,-190,160,-175,260],46,d);line([90,80,190,160,175,260],46,d);
 x.fillStyle=d;for(const q of[-1,1]){x.beginPath();x.moveTo(q*40,-90);x.lineTo(q*125,-230);x.lineTo(q*115,-40);x.fill()}el(0,-30,115,105,d);el(0,45,62,80,d);el(-42,-40,17,12,'#ffd93d');el(42,-40,17,12,'#ffd93d');el(0,100,24,17,'#000');
 for(const q of[-1,1]){el(q*135,0,30,30,'#19c39c');el(q*135,0,11,11,d)}el(0,150,52,52,'#f5e6c8');el(0,150,26,26,'#c98a4a');x.fillStyle='#e0a030';x.fillRect(-90,235,180,50);x.restore();
 face(540,1330,.48,PINK)}},
{head:["YO'QOLIB","BORYAPTI"],sub:"Asosan Xochimilko kanallarida qolgan",draw(){bg('#bfe9e0','#7fbfb0');for(let i=0;i<8;i++){el(80+i*135,560+(i%2)*40,90,150,i%2?'#3f9d6a':'#2f7f5a');x.fillStyle='#5a4030';x.fillRect(70+i*135,650,20,150)}
 x.fillStyle='#2f8f8c';x.fillRect(0,780,W,160);[['#ff5770',140],['#ffb020',620]].forEach(([c,px])=>{x.fillStyle=c;x.beginPath();x.moveTo(px,800);x.lineTo(px+340,800);x.lineTo(px+290,880);x.lineTo(px+50,880);x.fill();x.fillStyle='#364085';x.fillRect(px+60,680,220,40);x.fillRect(px+75,720,14,80);x.fillRect(px+250,720,14,80)});
 const g=x.createLinearGradient(0,940,0,H);g.addColorStop(0,'#1f5a50');g.addColorStop(1,'#08201f');x.fillStyle=g;x.fillRect(0,930,W,990);line([0,935,270,915,540,935,810,955,1080,935],10,'#cff');weeds(110,1920,'#123f35',2.2);weeds(970,1920,'#123f35',2);side(520,1270,.75,WILD);
 x.fillStyle='#ffd93d';x.beginPath();x.roundRect(250,1400,580,100,30);x.fill();txt('50 pesoda ham bor',540,1453,44,'#1b1330',{stroke:'#ffd93d'})}},
{head:["QAYSI KUCHNI","TANLARDINGIZ?"],sub:"Unda yana bir sir bor...",draw(){bg('#123a7a','#0a1440');glow(540,940,750,'rgba(255,120,200,.4)');water(3);face(540,930,1.6,PINK,{tilt:-.12});txt('KOMMENTGA YOZING 👇',540,1470,52,'#56ffe8')}},
];
function frame(i){x=document.querySelector('canvas').getContext('2d');const s=SCENES[i];x.clearRect(0,0,W,H);s.draw();headline(s.head);subtitle(s.sub,1)}
