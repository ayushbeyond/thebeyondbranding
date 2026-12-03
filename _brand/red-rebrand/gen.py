CSS=r'''
*{margin:0;padding:0;box-sizing:border-box}
:root{--red:#C9141F;--deep:#8E0B14;--cream:#F4EDE2;--ink:#0B0B0C}
body{position:relative;overflow:hidden;font-family:Inter;-webkit-font-smoothing:antialiased;color:var(--cream)}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse 70% 90% at 70% 40%,#D61B26,var(--red) 45%,var(--deep) 100%)}
.tex{position:absolute;inset:0;mix-blend-mode:multiply;opacity:.55}
.grain{position:absolute;inset:0;background:url(grain.svg);opacity:.45;mix-blend-mode:overlay;pointer-events:none}
.lu{display:flex;align-items:center;gap:.32em}
.bub{position:relative;width:1.25em;height:1.15em;flex:none}
.bub svg{position:absolute;inset:0;width:100%;height:100%}
.bub b{position:absolute;left:.2em;top:.13em;font:400 .78em/1 'Archivo Black';letter-spacing:-.04em;display:flex;align-items:flex-end}
.bub b i{display:inline-block;width:.2em;height:.2em;margin-left:.04em;margin-bottom:.02em}
.wm{font:800 .5em/1 Inter;letter-spacing:-.035em;white-space:nowrap}
.wm small{display:block;font:500 .17em/1 Inter;letter-spacing:.32em;text-transform:uppercase;margin-top:.7em;opacity:.85}
'''
TEX='<svg class=tex width="100%" height="100%"><filter id=t><feTurbulence type=fractalNoise baseFrequency=".0035 .006" numOctaves=4 seed=7/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 0  0 0 0 0 .02  0 0 0 -1.6 1.25"/></filter><rect width="100%" height="100%" filter="url(#t)"/></svg>'
def bubble(fill,bcol,dot,size):
    return f'<div class=bub style="font-size:{size}px"><svg viewBox="0 0 100 92"><path fill="{fill}" d="M14 0H86Q100 0 100 14V62Q100 76 86 76H44L22 92L26 76H14Q0 76 0 62V14Q0 0 14 0Z"/></svg><b style="color:{bcol}">B<i style="background:{dot}"></i></b></div>'
def unit(size,bub=('#F4EDE2','#0B0B0C','#C9141F'),w1='#F4EDE2',w2='#0B0B0C',sub='Brand · Web · Launch films'):
    return f'<div class=lu style="font-size:{size}px">{bubble(*bub,size)}<div class=wm><span style="color:{w1}">BEYOND</span><span style="color:{w2}">BRANDING</span>{f"<small style=color:{w1}>{sub}</small>" if sub else ""}</div></div>'
def page(w,h,body,bg=True):
    return f'<!doctype html><meta charset=utf-8><style>{CSS} body{{width:{w}px;height:{h}px}}</style><body>'+('<div class=bg></div>'+TEX if bg else '')+body+'<div class=grain></div>'
LOGOS='<img class=t src=client-dubai-media-office.svg><img src=client-esperti.svg><img src=client-soul-av.svg><img src=client-aiolec.svg><img src=client-wazirx.svg>'
LCSS='<style>.logos{position:absolute;display:flex;align-items:center;opacity:.8}.logos img{filter:brightness(0) invert(94%) sepia(10%) saturate(300%) hue-rotate(340deg)}</style>'

# 1 logo sheet
s=f'''<style>.p{{position:absolute;width:1200px;height:900px;display:flex;align-items:center;justify-content:center}}.lab{{position:absolute;left:36px;top:30px;font:500 20px 'DejaVu Sans Mono';letter-spacing:.2em;opacity:.6}}</style>
<div class=p style="left:0;top:0"><div class=lab>PRIMARY · ON RED</div>{unit(190)}</div>
<div class=p style="left:1200px;top:0;background:#0B0B0C"><div class=lab>ON BLACK</div>{unit(190,('#C9141F','#F4EDE2','#0B0B0C'),'#F4EDE2','#C9141F')}</div>
<div class=p style="left:0;top:900px;background:#F4EDE2;color:#0B0B0C"><div class=lab>ON CREAM</div>{unit(190,('#C9141F','#F4EDE2','#0B0B0C'),'#0B0B0C','#C9141F')}</div>
<div class=p style="left:1200px;top:900px;background:#161618;gap:70px"><div class=lab>ICON · DP · FAVICON</div>
 <div style="width:330px;height:330px;border-radius:50%;background:#C9141F;display:flex;align-items:center;justify-content:center">{bubble('#F4EDE2','#0B0B0C','#C9141F',210)}</div>
 <div style="width:330px;height:330px;border-radius:50%;background:#0B0B0C;display:flex;align-items:center;justify-content:center;border:2px solid #333">{bubble('#C9141F','#F4EDE2','#0B0B0C',210)}</div>
 <div style="width:110px;height:110px;border-radius:24px;background:#C9141F;display:flex;align-items:center;justify-content:center">{bubble('#F4EDE2','#0B0B0C','#C9141F',70)}</div></div>'''
open('logo.html','w').write(page(2400,1800,s))

# 2 IG pinned banner, sweater cutout + cream bubble behind
b=LCSS+f'''<style>.h{{position:absolute;left:120px;top:440px;font:800 210px/.95 Inter;letter-spacing:-.055em;white-space:nowrap}}
.sub{{position:absolute;left:124px;top:900px;font:500 50px/1.25 Inter;letter-spacing:-.02em}}
.pill{{position:absolute;left:124px;top:1000px;background:var(--cream);color:var(--red);font:800 40px Inter;padding:22px 44px;border-radius:999px}}
.geo{{position:absolute;left:1240px;top:128px;font:500 27px Inter;letter-spacing:.24em;line-height:1.7}}</style>
<div style="position:absolute;left:120px;top:110px">{unit(150)}</div>
<div class=geo>FOUNDER-LED STUDIO<br>UK · US · GLOBAL</div>
<svg style="position:absolute;left:2130px;top:240px;width:1100px;height:1012px" viewBox="0 0 100 92"><path fill="#F4EDE2" d="M14 0H86Q100 0 100 14V62Q100 76 86 76H44L22 92L26 76H14Q0 76 0 62V14Q0 0 14 0Z"/></svg>
<img src=sweater-cut.png style="position:absolute;left:1440px;top:-10px;height:1560px;filter:drop-shadow(0 30px 40px rgba(60,0,0,.35))">
<div class=h>Fast ideas.<br><span style="color:var(--ink)">Premium design.</span></div>
<div class=sub><b>Hi, I'm Ayush.</b> Every project led by me, start to finish.</div>
<div class=pill>DM “BRIEF” to start your project →</div>
<div class=logos style="left:124px;bottom:70px;gap:76px">{LOGOS.replace('class=t','class=t style="height:60px"').replace('<img src','<img style="height:40px" src')}</div>'''
open('ig.html','w').write(page(3240,1440,b))

# 3 IG pinned with jacket photo blended
j=LCSS+f'''<style>.h{{position:absolute;left:120px;top:440px;font:800 210px/.95 Inter;letter-spacing:-.055em;white-space:nowrap}}
.sub{{position:absolute;left:124px;top:900px;font:500 50px/1.25 Inter;letter-spacing:-.02em}}
.pill{{position:absolute;left:124px;top:1000px;background:var(--cream);color:var(--red);font:800 40px Inter;padding:22px 44px;border-radius:999px}}
.geo{{position:absolute;left:1240px;top:128px;font:500 27px Inter;letter-spacing:.24em;line-height:1.7}}
.ph{{position:absolute;left:1500px;top:0;width:2580px;height:1440px;background:url(p-jacket.png) 0 0/auto 100% no-repeat;filter:saturate(1.25) brightness(1.12);
-webkit-mask-image:radial-gradient(ellipse 34% 95% at 34% 55%,#000 55%,transparent 100%)}}</style>
<div class=ph></div>
<div style="position:absolute;left:120px;top:110px">{unit(150)}</div>
<div class=geo>FOUNDER-LED STUDIO<br>UK · US · GLOBAL</div>
<div class=h>Fast ideas.<br><span style="color:var(--ink)">Premium design.</span></div>
<div class=sub><b>Hi, I'm Ayush.</b> Every project led by me, start to finish.</div>
<div class=pill>DM “BRIEF” to start your project →</div>
<div class=logos style="left:124px;bottom:70px;gap:76px">{LOGOS.replace('class=t','class=t style="height:60px"').replace('<img src','<img style="height:40px" src')}</div>'''
open('ig2.html','w').write(page(3240,1440,j))

# 4 LinkedIn cover 1584x396 (render 2x)
l=LCSS+f'''<style>.h{{position:absolute;left:820px;top:250px;font:800 132px/.95 Inter;letter-spacing:-.05em;white-space:nowrap}}</style>
<div style="position:absolute;left:820px;top:90px">{unit(96,sub='')}</div>
<div class=h>Fast ideas.<br><span style="color:var(--ink)">Premium design.</span></div>
<div style="position:absolute;left:826px;top:540px;font:500 34px Inter;letter-spacing:-.01em">Founder-led brand &amp; web studio · UK · US · Global · <b>thebeyondbranding.com</b></div>
<div class=logos style="left:826px;top:640px;gap:60px">{LOGOS.replace('class=t','class=t style="height:46px"').replace('<img src','<img style="height:30px" src')}</div>
<svg style="position:absolute;left:2300px;top:150px;width:700px;height:644px" viewBox="0 0 100 92"><path fill="#F4EDE2" d="M14 0H86Q100 0 100 14V62Q100 76 86 76H44L22 92L26 76H14Q0 76 0 62V14Q0 0 14 0Z"/></svg>
<img src=sweater-cut.png style="position:absolute;left:1700px;top:30px;height:1100px;filter:drop-shadow(0 20px 30px rgba(60,0,0,.35))">'''
open('li.html','w').write(page(3168,792,l))

# 5 LinkedIn DP 800
d=f'''<svg style="position:absolute;left:150px;top:150px;width:520px;height:478px" viewBox="0 0 100 92"><path fill="#F4EDE2" d="M14 0H86Q100 0 100 14V62Q100 76 86 76H44L22 92L26 76H14Q0 76 0 62V14Q0 0 14 0Z"/></svg>
<img src=sweater-cut.png style="position:absolute;left:-830px;top:60px;height:1250px">'''
open('dp.html','w').write(page(800,800,d))
