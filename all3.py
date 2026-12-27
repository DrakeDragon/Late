from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import sys
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':740}); errs=[]
    pg.goto('file:///home/claude/late/index.html'); pg.wait_for_timeout(1500); pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.evaluate("()=>{inTitle=false;document.getElementById('title').classList.remove('on')}")
    frames=[]
    n=pg.evaluate("CHAPTERS[29].scenes.length")
    for s in range(n):
        cnt=pg.evaluate(f"()=>{{ch=29;scene={s};page=0;paginate();return pages.length}}")
        first={};last={}
        for i in range(cnt):
            v=pg.evaluate(f"pages[{i}][0].v"); first.setdefault(v,i); last[v]=i
        for v in first:
            for i,t in ((first[v],.8),(last[v],2.9)):
                pg.evaluate(f"()=>{{page={i};render();document.getElementById('pop').style.display='none';cam=0;frozen={t}}}"); pg.wait_for_timeout(100)
                pg.evaluate("()=>{for(const k in cueAt)cueAt[k]=0}"); pg.wait_for_timeout(90)
                pg.locator('#stage').screenshot(path='qa/f.png'); im=Image.open('qa/f.png').convert('RGB'); d=ImageDraw.Draw(im); d.rectangle([0,im.height-13,110,im.height],fill='black'); d.text((4,im.height-12),f'{v} {t}',fill='white'); frames.append(im)
    print(len(frames),errs[:6])
    w,h=frames[0].size
    for k in range(0,len(frames),16):
        sh=Image.new('RGB',(w*4,h*4),'white')
        for j,f in enumerate(frames[k:k+16]): sh.paste(f,((j%4)*w,(j//4)*h))
        sh.resize((w*4*2//3,h*4*2//3)).save(f'qa/t{k//16}.png')
    b.close()
