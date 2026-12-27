from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import re
src=open('shots.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':740})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/late/index.html'); pg.wait_for_timeout(2000)
    pg.evaluate("()=>{inTitle=false;document.getElementById('title').classList.remove('on')}")
    frames=[]; fired={}
    # visit every page of both chapters; record which cues fire
    pg.evaluate("()=>{window.__f=new Set();const c=cue;cue=re=>{const v=c(re);if(v>=0)window.__f.add(re.source);return v}}")
    for ch in (0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29):
        n=pg.evaluate(f"CHAPTERS[{ch}].scenes.length")
        for s in range(n):
            cnt=pg.evaluate(f"()=>{{ch={ch};scene={s};paginate();return pages.length}}")
            for i in range(cnt):
                pg.evaluate(f"()=>{{page={i};render();document.getElementById('pop').style.display='none';frozen=1.2;shotT=1.2;SHOTS[shot](1.2);frozen=3}}")
                pg.wait_for_timeout(80)
                got=pg.evaluate("()=>{const r=[...window.__f];return r}")
                new=[x for x in got if (ch,x) not in fired]
                if new:
                    for x in new: fired[(ch,x)]=1
                    pg.evaluate("()=>{for(const k in cueAt)cueAt[k]=0}"); pg.wait_for_timeout(120)
                    pg.locator('#stage').screenshot(path='qa/f.png'); im=Image.open('qa/f.png').convert('RGB'); ImageDraw.Draw(im).text((4,im.height-12),pg.evaluate('shot')+' '+new[0][:30],fill='white'); frames.append(im)
    allc=set(re.findall(r"cue\(/((?:\\.|[^/\\])+)/\)",src))|{'into Muscle','into Grit','third point moved'}
    hit={x for _,x in fired}
    print('never fired:',allc-hit, 'errors:',errs[:5], 'frames',len(frames))
    w,h=frames[0].size
    for n in range(0,len(frames),12):
        sh=Image.new('RGB',(w*3,h*4),'white')
        for k,f in enumerate(frames[n:n+12]): sh.paste(f,((k%3)*w,(k//3)*h))
        sh.resize((w*2,h*8//3)).save(f'qa/q{n//12}.png')
    b.close()
