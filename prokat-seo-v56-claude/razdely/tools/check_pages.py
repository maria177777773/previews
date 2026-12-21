import os,asyncio,sys,json,re
from playwright.async_api import async_playwright
B='http://127.0.0.1:18473/'
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path=os.path.expanduser("~/opt/chrome/chrome-headless-shell-linux64/chrome-headless-shell"))
        for path in ['katalog/generatory/','katalog/karaoke/']:
            for w in (390,1440):
                pg=await br.new_page(viewport={'width':w,'height':900})
                errs=[]; pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
                bad=[]; pg.on('response',lambda r: bad.append((r.status,r.url)) if r.status>=400 else None)
                await pg.goto(B+path,wait_until='networkidle')
                await pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')")
                await pg.wait_for_timeout(1500)
                ov=await pg.evaluate("document.documentElement.scrollWidth")
                name=path.split('/')[1]
                await pg.screenshot(path=f'snimki/{name}-{w}.png',full_page=True)
                if w==390:
                    links=await pg.evaluate("[...document.querySelectorAll('main a[href]')].map(a=>a.href).filter(h=>h.startsWith(location.origin))")
                    print(path,'scrollWidth',ov,'links',len(set(links)),'errors',errs[:3],'bad',bad[:5])
                    json.dump(sorted(set(links)),open(f'snimki/{name}-links.json','w'))
                await pg.close()
        await br.close()
asyncio.run(main())
