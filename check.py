from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':740})
    errs=[]; pg.goto('file:///home/claude/late/index.html'); pg.wait_for_timeout(1500)
    # silent reading, then a stand-in voice for read-aloud
    pg.evaluate("""()=>{window.speechSynthesis.speak=u=>{window.__u=u};window.speechSynthesis.cancel=()=>{};}""")
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.evaluate("()=>{inTitle=false;document.getElementById('title').classList.remove('on');ch=0;scene=0;paginate();page=0;render()}")
    ims=[]
    def snap(w=900):
        pg.wait_for_timeout(w); pg.screenshot(path='qa/f.png'); ims.append(Image.open('qa/f.png').convert('RGB'))
    pg.click('#read'); snap(2000)
    for i in range(2): pg.evaluate("window.__u.onend()"); snap()
    pg.click('#read'); pg.evaluate("()=>{page=1;render()}"); snap(2500)
    def go(v):
        pg.evaluate(f"""()=>{{for(let c=0;c<2;c++)for(let s=0;s<CHAPTERS[c].scenes.length;s++){{ch=c;scene=s;paginate();const i=pages.findIndex(q=>q[0].v==='{v}');if(i>=0){{page=i;render();return}}}}}}""")
    for v in ['shop','boss','rising','bite','tail','lecture']:
        go(v); snap(3400 if v in('rising','boss') else 700)
    print(errs[:5])
    w,h=ims[0].size
    sh=Image.new('RGB',(w*5,h*2),'white')
    for k,f in enumerate(ims[:10]): sh.paste(f,((k%5)*w,(k//5)*h))
    sh.resize((w*5*2//3,h*2*2//3)).save('qa/check.png')
    b.close()
