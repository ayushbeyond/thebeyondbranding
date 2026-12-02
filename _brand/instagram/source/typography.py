from playwright.sync_api import sync_playwright
from PIL import Image
import re, os, zipfile
H_ORIG='<div class=h>Fast ideas.<br><span>Premium</span> design.</div>'
T={
'1-serif-mix':('''.h{font-size:270px!important}.h em{font-family:'Crimson Text',serif;font-style:italic;font-weight:400;text-transform:none;color:#D91C2B;font-size:1.08em;letter-spacing:-.02em}''',
  '<div class=h>Fast ideas.<br><em>Premium</em> design.</div>'),
'2-outline':('''.h{font-size:270px!important}.h .o{color:transparent!important;-webkit-text-stroke:5px var(--ink)}body{--ink:#F3EFE8}body[style*=ECE6DB]{--ink:#0B0B0C}''',
  '<div class=h><span class=o>Fast ideas.</span><br><span>Premium</span> design.</div>'),
'3-swiss':('''.h{font-family:Inter!important;font-weight:800;text-transform:none!important;letter-spacing:-.06em;font-size:250px!important;line-height:.95!important}.h i{color:#D91C2B;font-style:normal}''',
  '<div class=h>Fast ideas<i>.</i><br>Premium design<i>.</i></div>'),
'4-new-line':('''.h{font-size:270px!important}''',
  '<div class=h>Ideas fast.<br>Design that <span>lasts.</span></div>'),
}
out=[]
with sync_playwright() as p:
  b=p.chromium.launch(); pg=b.new_page(viewport={'width':3240,'height':1440})
  for theme,src in [('dark','pano3'),('light','pano5')]:
    base=open(src+'.html').read(); assert H_ORIG in base
    for k,(css,h) in T.items():
      s=base.replace('</style>',css.replace('var(--ink)','#F3EFE8' if theme=='dark' else '#0B0B0C')+'</style>',1).replace(H_ORIG,h)
      open('t.html','w').write(s); pg.goto('file:///home/claude/insta/t.html'); pg.wait_for_timeout(800)
      lim=1960 if theme=='dark' else 1900
      w=pg.evaluate("document.querySelector('.h').getBoundingClientRect().right")
      if w>lim:
        fs=pg.evaluate("parseFloat(getComputedStyle(document.querySelector('.h')).fontSize)")
        pg.evaluate(f"document.querySelector('.h').style.setProperty('font-size','{fs*(lim-96)/(w-96):.0f}px','important')")
        pg.wait_for_timeout(200)
      n=f'typo-{theme}-{k}.png'; pg.screenshot(path=n); out.append(n)
  b.close()
sheet=Image.new('RGB',(2*1086+20,4*503),(30,30,30))
for n in out:
  col=0 if '-dark-' in n else 1; row=int(n.split('-')[2])-1
  sheet.paste(Image.open(n).resize((1086,483)),(col*1106,row*503))
sheet.save('/tmp/typo.png')
os.makedirs('typo',exist_ok=True); z=zipfile.ZipFile('banner-typography.zip','w')
for n in out:
  im=Image.open(n); stem=n[:-4]; z.write(n,f'{stem}/{stem}-full.png')
  for i in range(3):
    q=f'typo/{stem}-{i+1}.png'; im.crop((i*1080,0,(i+1)*1080,1440)).save(q); z.write(q,f'{stem}/{stem}-{i+1}.png')
z.close()
