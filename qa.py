from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':740},device_scale_factor=1)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.goto('file:///home/claude/late/index.html'); pg.wait_for_timeout(2500)
    pg.screenshot(path='qa/title.png')
    r=pg.evaluate("""()=>{const out={missing:[],sizes:{}};inTitle=false;document.getElementById('title').classList.remove('on');
      for(ch=0;ch<CHAPTERS.length;ch++)for(const s of C().scenes)for(const q of s.p)if(!SHOTS[q.v])out.missing.push(q.v);
      for(const z of [0,1,2,3,4]){size=z;let total=0,runs=[],bad=0;for(ch=0;ch<CHAPTERS.length;ch++)for(scene=0;scene<C().scenes.length;scene++){paginate();let last=null,n=0;for(page=0;page<pages.length;page++){render();total++;const bx=document.getElementById('page');if(bx.scrollHeight>bx.clientHeight+2)bad++;const v=pages[page][0].v+':'+cam;if(v===last)n++;else{if(last)runs.push([last,n]);last=v;n=1}}runs.push([last,n])}
        out.sizes[z]={pages:total,pictures:runs.length,max:Math.max(...runs.map(r=>r[1])),avg:(total/runs.length).toFixed(2),over5:runs.filter(r=>r[1]>5),overflow:bad}}
      size=1;return out}""")
    print(r)
    # every picture, two moments
    import sys
    for chn in (0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29):
        frames=[]
        lst=pg.evaluate(f"CHAPTERS[{chn}].scenes.flatMap((s,i)=>s.p.map((q,j)=>[q.v,i,j])).filter((x,k,a)=>!k||a[k-1][0]!==x[0])")
        for v,i,j in lst:
            pg.evaluate(f"()=>{{ch={chn};scene={i};paginate();page=pages.findIndex(pg=>pg.some(c=>c.i==={j}&&c.v==='{v}'));sc='';render();document.getElementById('pop').style.display='none';frozen=2.6}}")
            pg.wait_for_timeout(90)
            pg.locator('#stage').screenshot(path='qa/f.png'); im=Image.open('qa/f.png').convert('RGB'); ImageDraw.Draw(im).text((4,im.height-12),v,fill='white'); frames.append(im)
        w,h=frames[0].size
        for n in range(0,len(frames),12):
            s=Image.new('RGB',(w*3,h*4),'white')
            for k,f in enumerate(frames[n:n+12]): s.paste(f,((k%3)*w,(k//3)*h))
            s.resize((w*3*2//3,h*4*2//3)).save(f'qa/c{chn+1}_{n//12}.png')
        print(chn,len(frames))
    print(errs[:10]); b.close()
