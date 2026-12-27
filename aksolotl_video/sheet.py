from PIL import Image, ImageDraw, ImageFont
import textwrap
F=lambda s,w=700: ImageFont.truetype(f"font{w}.ttf",s)
vo=["Oyog'i uzilsa, yangisi o'sib chiqadi. Va bu multfilm emas!","Tanishing: aksolotl. Yuragining bir qismi, miyasi va orqa miyasi shikastlansa ham, tiklay oladi.","Jarohat joyida chandiq qolmaydi: suyagi, mushagi, asabi — hammasi qaytadan quriladi.","Uning genomi odamnikidan taxminan o'n barobar katta — o'ttiz ikki milliard harf!","U umrbod bola bo'lib qoladi: ulg'aysa ham, boshidagi shoxsimon jabralarini tashlamaydi.","Nafasni esa jabrasi, terisi va o'pkasi bilan oladi. Uch xil usul!","Ovqatni tishlamaydi — changyutgichdek so'rib oladi.","Atsteklar uni xudo Xolotl deb bilgan: afsonaga ko'ra, u o'limdan qochib aksolotlga aylangan.","Meksika uni ellik pesolik pulga chiqargan. Lekin yovvoyi tabiatda u yo'qolib ketish arafasida — asosan Xochimilko kanallarida qolgan.","Endi ayting: bitta qobiliyatini olsangiz, qaysinisini tanlardingiz? Kommentga yozing! Aytgancha, unda yana bir sir bor..."]
dur=[4.68,7.24,6.35,5.56,5.80,5.15,3.40,6.43,8.59,8.36]
move=["Kamera yaqinlashadi, sarlavha sakrab chiqadi","3 belgi ketma-ket 'pop' bo'ladi","Oyoq 3 bosqichda o'sadi","DNK aylanib yuqoriga cho'ziladi","Jabralar to'lqinlanadi","Suzib chiqib havo oladi","Qurt og'izga so'riladi","Xudo eriydi, aksolotlga aylanadi","Kamera suv ostiga tushadi","Ko'z qisadi, 1-kadrga ulanadi (loop)"]
W,H,G,C,TOP=540,960,40,400,400
S=Image.new("RGB",(5*W+6*G,TOP+2*(H+C)+G),"#0e1116");D=ImageDraw.Draw(S)
D.text((G,30),"AKSOLOTL — storyboard (Kurzgesagt uslubi, 9:16, 61 s)",font=F(68,900),fill="white")
info=["MATN: Montserrat shrifti. Tepada katta sarlavha: oq + sariq, to'q kontur, sakrab chiqadi.",
"SUBTITR: pastda to'q kartochkada, aytilayotgan so'z firuza rangda yonadi (kadrda namuna).",
"OVOZ: yigit, ElevenLabs 'Mark', o'zbekcha. Namuna: aksolotl_ovoz.mp3. Orqada mayin musiqa va pop / whoosh effektlari."]
for i,t in enumerate(info): D.text((G,140+i*70),t,font=F(40),fill="#56ffe8")
t=0
for i in range(10):
    x=G+(i%5)*(W+G); y=TOP+(i//5)*(H+C)
    D.text((x,y),f"{i+1:02d}   {t:04.1f}–{t+dur[i]:04.1f} s",font=F(36,900),fill="#ffd93d"); t+=dur[i]
    S.paste(Image.open(f"frames/{i+1:02d}.png").convert("RGB").resize((W,H)),(x,y+55))
    yy=y+H+70
    for l in textwrap.wrap("Harakat: "+move[i],34): D.text((x,yy),l,font=F(26),fill="#ff8fb0"); yy+=34
    yy+=8
    for l in textwrap.wrap("Ovoz: "+vo[i],36): D.text((x,yy),l,font=F(25),fill="#e8e8e8"); yy+=33
S.save("storyboard_kurzgesagt.jpg",quality=90)
