from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.goto('file:///home/claude/late/index.html'); pg.wait_for_timeout(1500)
    print(pg.evaluate("[...new Set(CHAPTERS.flatMap(c=>c.scenes.flatMap(s=>s.p.map(q=>q.v))))].filter(v=>typeof SHOTS[v]!=='function')"))
    b.close()
