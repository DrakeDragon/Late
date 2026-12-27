from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import sys
names=sys.argv[1].split(','); times=[float(x) for x in sys.argv[2].split(',')]; out=sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':740}); errs=[]
    pg.goto('file:///home/claude/late/index.html'); pg.wait_for_timeout(1500); pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.evaluate("()=>{inTitle=false;document.getElementById('title').classList.remove('on')}")
    rows=[]
    for v in names:
        fr=[]
        for t in times:
            pg.evaluate(f"""()=>{{for(let c=0;c<CHAPTERS.length;c++)for(let s=0;s<CHAPTERS[c].scenes.length;s++){{ch=c;scene=s;page=0;paginate();const i=pages.findIndex(q=>q[0].v==='{v}');if(i>=0){{page=i;render();document.getElementById('pop').style.display='none';cam=0;frozen={t};return}}}}}}""")
            pg.wait_for_timeout(110); pg.locator('#stage').screenshot(path='qa/f.png'); im=Image.open('qa/f.png').convert('RGB'); ImageDraw.Draw(im).text((4,im.height-12),f'{v} {t}',fill='white'); fr.append(im)
        rows.append(fr)
    w,h=rows[0][0].size; sh=Image.new('RGB',(w*len(times),h*len(names)),'white')
    for j,r in enumerate(rows):
        for i,f in enumerate(r): sh.paste(f,(i*w,j*h))
    sh.resize((sh.width*2//3,sh.height*2//3)).save(out); print(errs[:4])
    b.close()
