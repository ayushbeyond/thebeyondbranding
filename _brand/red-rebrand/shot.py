import asyncio,sys
from playwright.async_api import async_playwright
J={'logo':(2400,1800),'ig':(3240,1440),'ig2':(3240,1440),'li':(3168,792),'dp':(800,800)}
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':800,'height':800})
        for n,(w,h) in J.items():
            if len(sys.argv)>1 and n not in sys.argv[1:]: continue
            await pg.set_viewport_size({'width':w,'height':h});await pg.goto(f'file:///home/claude/rb/{n}.html');await pg.wait_for_timeout(700)
            await pg.screenshot(path=f'/home/claude/rb/{n}.png')
        await b.close()
asyncio.run(m())
