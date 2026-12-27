# LATE, Book One (Silas Mercury Hatherly): full project
Animated pixel-art LitRPG novel. 30 chapters, ~79,000 words. Picture on top, novel page by page below.

index.html  = the current release, same as live version 1798059277-cda6 (opens in any browser).
              It includes the audit fixes and the dungeon room screens.

## Build
Unzip so this folder is /home/claude/late (test scripts use that absolute path).
    python3 build.py          # makes index.html (uses the bundled fonts)
    bash v.sh                 # build + syntax check + ch30 sheets + missing-picture check
    python3 qa.py             # all five text sizes: overflow, pages per picture
    node audit.js             # stat/XP continuity across chapters
    python3 audit/render.py 0 # contact sheets of every picture
Needs: python3, playwright (chromium), pillow, node.

## Files
ch1..ch30.txt  novel text. "## Scene", "@shotname" (picture), "!{json}" stat change, "^Heading|line" banner, other lines = paragraphs.
shots*.js      one picture function per beat: SHOTS[name](t). cue(/regex/) reveals bubbles/words when the text reaches them.
rooms.js      the seven dungeon rooms: inside views, walking outsides, room screens (@card1-7) and upgrades (@up1, @up5).
art.js, scenes.js, ch2.js  drawing helpers. Canvas is 256x208.
book.js        chapter list and starting stats.   main.js  paging, zoom (cam), status strip under the picture, read-aloud.   shell.html  page.
audit/         FIX_LIST.md, story notes, contact sheets of every picture BEFORE fixes (chapter.scene shot), motion stats.

## Rules
XP: level L starts at 50*L*(L-1). HP +10 per level. 3 points per level.
Text sizes [16,19,23,28,34]. New picture normally every 2-3 pages, never more than 5.
Chapter aim 2,500-3,500 words.


## Motion
anim.js holds the camera drift, shake, flinch, run and sit poses and the big-moment effects. build.py adds it after main.js. Chapter 17 is left without effects.

## Release
- `python3 release/cover.py` makes release/cover.jpg (1600x2560) from the game's art (run build.py first).
- `python3 release/epub.py` makes release/LATE_BookOne.epub, the text-only edition, from ch*.txt.
- Listing text (blurb, content note, keywords, AI disclosure): https://claude.ai/artifact/UXHJuL7URAZUYQMeVmevcL
