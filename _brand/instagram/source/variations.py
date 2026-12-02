from playwright.sync_api import sync_playwright
from PIL import Image
TORN="let p=[],y=0,s=11;function r(){s=(s*9301+49297)%233280;return s/233280}"
V={
'dark-1-halo':('pano3','''
.halo{position:absolute;left:2250px;top:-330px;width:1250px;height:1250px;border-radius:50%;background:radial-gradient(circle,rgba(217,28,43,.55) 0,rgba(217,28,43,.28) 40%,rgba(217,28,43,0) 68%);mix-blend-mode:screen}
.glow{background:radial-gradient(circle at 60% 40%,rgba(217,28,43,.45),rgba(217,28,43,0) 60%)!important}
.h{text-shadow:0 0 1px #0000}''','<div class=halo></div>'),
'dark-2-beam':('pano3','''
.beam{position:absolute;left:-200px;top:-300px;width:2600px;height:900px;transform:rotate(16deg);transform-origin:0 0;background:linear-gradient(180deg,rgba(217,28,43,0),rgba(217,28,43,.22) 45%,rgba(255,120,90,.12) 55%,rgba(217,28,43,0));filter:blur(30px);mix-blend-mode:screen}
.smoke{position:absolute;inset:0;opacity:.22;mix-blend-mode:screen}
.h{text-shadow:30px 30px 60px rgba(0,0,0,.9),0 0 40px rgba(217,28,43,.25)}''','<svg class=smoke width=3240 height=1440><filter id=sm><feTurbulence type=fractalNoise baseFrequency=".0016 .006" numOctaves=4 seed=4/><feColorMatrix values="0 0 0 0 .9  0 0 0 0 .5  0 0 0 0 .45  0 0 0 1.4 -.55"/></filter><rect width=100% height=100% filter=url(#sm)/></svg><div class=beam></div>'),
'dark-3-print':('pano3','''
.dots{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(243,239,232,.16) 2.2px,transparent 2.6px);background-size:18px 18px;-webkit-mask-image:linear-gradient(270deg,#000 0,transparent 55%);mix-blend-mode:screen}

.h span{text-decoration:underline;text-decoration-thickness:14px;text-underline-offset:26px;text-decoration-color:#D91C2B}''','<div class=dots></div><svg width=0 height=0><filter id=lp><feTurbulence type=fractalNoise baseFrequency=".9" numOctaves=2 seed=2 result=n/><feDisplacementMap in=SourceGraphic in2=n scale=4 result=d/><feComposite in=d in2=n operator=arithmetic k1="0" k2="1" k3="-.18" k4="0"/></filter></svg>'),
'light-1-sheet':('pano5','''
.sheet{position:absolute;left:50px;top:270px;width:1960px;height:830px;background:#F7F2E8;filter:drop-shadow(0 18px 24px rgba(0,0,0,.22));transform:rotate(-1.2deg)}
.h{color:#0B0B0C}''','<div class=sheet id=sheet></div><script>'+TORN+'''let pts=[];for(let x=0;x<=100;x+=1.2+r()*1.6)pts.push(x.toFixed(1)+"% "+(r()*2.2).toFixed(2)+"%");for(let y=0;y<=100;y+=2+r()*3)pts.push((99+r()).toFixed(2)+"% "+y.toFixed(1)+"%");for(let x=100;x>=0;x-=1.2+r()*1.6)pts.push(x.toFixed(1)+"% "+(98+r()*2).toFixed(2)+"%");for(let y=100;y>=0;y-=2+r()*3)pts.push((r()).toFixed(2)+"% "+y.toFixed(1)+"%");document.getElementById("sheet").style.clipPath="polygon("+pts.join(",")+")";</script>'''),
'light-2-strip':('pano5','''
.strip{position:absolute;left:-60px;top:615px;width:2075px;height:250px;background:#D91C2B;transform:rotate(-2.2deg);box-shadow:0 14px 30px -12px rgba(0,0,0,.4)}
.h span{color:#F3EFE8}''','<div class=strip></div>'),
'light-3-vinyl':('pano5','''
.h{text-shadow:10px 14px 0 rgba(0,0,0,.10),20px 30px 40px rgba(0,0,0,.22)}
.proofs{display:none}
.proofs div{position:absolute;background:#fff;box-shadow:0 10px 20px rgba(0,0,0,.15)}''','<div class=proofs><div style="left:0;top:0;width:200px;height:260px;transform:rotate(-4deg)"></div><div style="left:230px;top:40px;width:170px;height:220px;transform:rotate(3deg);background:#D91C2B"></div><div style="left:90px;top:300px;width:240px;height:160px;transform:rotate(2deg);background:#0B0B0C"></div></div>'),
}
with sync_playwright() as p:
  b=p.chromium.launch(); pg=b.new_page(viewport={'width':3240,'height':1440})
  for name,(src,css,html) in V.items():
    s=open(src+'.html').read()
    s=s.replace('</style>',css+'</style>',1)
    # insert extra elements right after the background layers (before .top)
    s=s.replace('<div class=top>',html+'<div class=top>',1)
    open('v.html','w').write(s)
    pg.goto('file:///home/claude/insta/v.html'); pg.wait_for_timeout(900); pg.screenshot(path=f'var-{name}.png')
  b.close()
names=list(V); sheet=Image.new('RGB',(2*1086+20,3*500+20),(30,30,30))
for i,n in enumerate(names):
  im=Image.open(f'var-{n}.png').resize((1086,483)); col=0 if n.startswith('dark') else 1; row=int(n.split('-')[1])-1
  sheet.paste(im,(col*1106,row*503))
sheet.save('/tmp/vars.png')
