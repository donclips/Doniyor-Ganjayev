import subprocess,re
def dur(f): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
def ff(*a): subprocess.run(["ffmpeg","-v","error","-y",*a],check=True)
VO="/home/user/Doniyor-Ganjayev/aksolotl_ovoz.mp3"
ff("-i",VO,"-i","au/cta.mp3","-filter_complex","[0]apad=pad_dur=0.1,atrim=0:61.23[a];[a][1]concat=n=2:v=0:a=1","au/vo_full.wav")
c=round(dur("au/cta.mp3")+0.8,2); D=[4.68,7.24,6.35,5.56,5.80,5.15,3.40,6.43,8.59,8.36]
total=round(sum(D)+c,2)
p="styles/axo/index.html"; s=open(p).read()
def rep(a,b):
    global s
    assert a in s,a; s=s.replace(a,b,1)
rep("5.15,3.40,6.43,8.59,8.36]",f"5.15,3.40,6.43,8.59,8.36,{c}]")
rep('unda yana bir sir bor..."];','unda yana bir sir bor...","Obuna bo\'ling, qiziqarlisini o\'tkazib yubormang! Shunday video kerakmi? Lichkaga yozing!"];')
rep("duration:AT[10]","duration:AT[11]")
rep("while(i<9&&t>=AT[i+1])","while(i<10&&t>=AT[i+1])")
rep('"SIR BOR...":"',"") if False else None
scene='''title(u,u<6?"QAYSI KUCHNI":"YANA BIR",u<6?"TANLARDINGIZ?":"SIR BOR...")},
(u,d,t)=>{back(t);model(t,{yaw:Math.sin(u)*.18,dist:15.5,pitch:.1,shift:330});dust(t);
 const pill=(y,a,label,fill,col)=>{const k=ss(a,a+.35,u);if(k<=0)return;g.save();g.translate(540,y);const s=k*(1+.03*Math.sin((u-a)*6));g.scale(s,s);g.shadowColor="rgba(255,170,60,.55)";g.shadowBlur=36;g.fillStyle=fill;g.strokeStyle=gold;g.lineWidth=5;g.beginPath();g.roundRect(-420,-75,840,150,75);g.fill();g.stroke();g.restore();g.save();g.globalAlpha=k;txt(label,540,y+22,62,{a:"center",c:col,max:760});g.restore()};
 pill(1160,.2,"OBUNA BO'LING",gold,"#141426");
 g.save();g.globalAlpha=ss(2,2.4,u);txt("SHUNDAY VIDEO KERAKMI?",540,1305,48,{a:"center"});g.restore();
 pill(1420,2.6,"LICHKAGA YOZING","#14283B",white)}];'''
rep('title(u,u<6?"QAYSI KUCHNI":"YANA BIR",u<6?"TANLARDINGIZ?":"SIR BOR...")}];',scene)
open(p,"w").write(s)
ff("-f","lavfi","-i",f"sine=f=55:d={total}","-f","lavfi","-i",f"sine=f=82.4:d={total}","-f","lavfi","-i",f"sine=f=110.3:d={total}","-f","lavfi","-i",f"anoisesrc=d={total}:c=brown:a=0.25","-filter_complex",f"[0]volume=.5[a];[1]volume=.3,tremolo=f=0.13:d=0.6[b];[2]volume=.18,tremolo=f=0.21:d=0.7[c];[3]lowpass=f=500[d];[a][b][c][d]amix=inputs=4:normalize=0,aecho=0.6:0.5:120:0.3,afade=t=in:d=2,afade=t=out:st={total-2}:d=2,volume=0.16","au/bed.wav")
t=0; at=[]
for d in D: t+=d; at.append(int((t-.3)*1000))
n=len(at)
f=f"[2]asplit={n}"+"".join(f"[s{i}]" for i in range(n))+";"+"".join(f"[s{i}]adelay={ms}|{ms}[w{i}];" for i,ms in enumerate(at))
f+="[0][1]"+"".join(f"[w{i}]" for i in range(n))+f"amix=inputs={n+2}:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000"
ff("-i","au/vo_full.wav","-i","au/bed.wav","-i","au/wh.wav","-filter_complex",f,"-ac","2","-t",str(total),"au/mix.wav")
print(c,total)
