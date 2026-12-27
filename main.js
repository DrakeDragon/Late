const $=id=>document.getElementById(id);
const SIZES=[16,19,23,28,34];
const store={get(){try{return JSON.parse(localStorage.getItem('late2'))||{}}catch(e){return{}}},set(v){try{localStorage.setItem('late2',JSON.stringify(v))}catch(e){}}};
const saved=Object.assign(store.get(),window.claude?.hot?.data||{});
if(saved.size===undefined)try{saved.size=JSON.parse(localStorage.getItem('late1')).size}catch(e){}
let size=saved.size??1, ch=Math.min(saved.ch??0,CHAPTERS.length-1), scene=saved.scene??0, para=saved.para??0, begun=saved.begun??(saved.scene!==undefined), inTitle=true;
let pages=[], page=0, sc='', t0=0, shot='', state={...START};
scene=Math.min(scene,CHAPTERS[ch].scenes.length-1);
const C=()=>CHAPTERS[ch];
const isSys=s=>/^[A-Z][A-Z ]{3,}[A-Z]\b/.test(s)||/^(HEALTH|HUNGER|LOOT|VICTORY|MUSCLE|NAME|RENT|MENU)\b/.test(s);
const item=p=>typeof p==='string'?{t:p}:p;
const sents=s=>s.match(/[^.!?]+[.!?]+[”"]?\s*|[^.!?]+$/g)||[s];
const save=()=>store.set({size,ch,scene,para,begun});

// Split a scene into pages that fit the text box at the current size.
function paginate(){const box=$('page'),m=document.createElement('div');m.id='meas';
 m.style.cssText=`width:${box.clientWidth-32}px;font-size:${SIZES[size]}px;line-height:1.65`;document.body.appendChild(m);
 const max=box.clientHeight-22;pages=[];let cur=[];
 const fits=list=>{m.innerHTML='';for(const c of list){const p=document.createElement('p');p.textContent=c.t;p.style.marginBottom='.75em';if(isSys(c.t)){p.style.paddingLeft='14px';p.style.fontWeight=700}m.appendChild(p)}return m.offsetHeight-SIZES[size]*.75<=max};
 C().scenes[scene].p.map(item).forEach((it,i)=>{const whole={...it,i};
  if(cur.length&&cur[0].v!==it.v){pages.push(cur);cur=[]}
  if(fits([...cur,whole])){cur.push(whole);return}
  if(cur.length){pages.push(cur);cur=[]}
  if(fits([whole])){cur=[whole];return}
  const bits=sents(it.t).flatMap(s=>fits([{t:s}])?[s]:s.match(/\S+\s*/g));
  let part={...whole,t:''};for(const s of bits){const tryIt={...part,t:part.t+s};
   if(part.t&&!fits([tryIt])){pages.push([part]);part={t:s,i,v:it.v}}else part=tryIt}
  cur=[part]});
 if(cur.length)pages.push(cur);m.remove()}

// The stat screen is rebuilt from the chapter start, so it always matches the words.
function computeState(){const s={...C().start};
 for(let k=0;k<=scene;k++){const sn=C().scenes[k];Object.assign(s,sn.s||{});
  const list=k<scene?sn.p.map(item):pages.slice(0,page+1).flat();for(const c of list)if(c.s)Object.assign(s,c.s)}
 return s}
let cam=0,camAt=0,shotT=0,said=null,cueAt={},cueShot='';
// Words of this picture that the reader has reached.
function reached(){if(!pages[page])return '';let k=page,txt='';while(k>0&&pages[k-1][0].v===shot)k--;for(;k<page;k++)txt+=pages[k].map(c=>c.t).join(' ')+' ';return txt+(said??pages[page].map(c=>c.t).join(' '))}
// Seconds since a phrase was reached, or -1 if the story is not there yet.
function cue(re){const key=re.source;if(!re.test(reached())){delete cueAt[key];return -1}if(cueAt[key]===undefined)cueAt[key]=shotT;return shotT-cueAt[key]}
function sync(now){shot=pages[page][0].v;const key=ch+':'+scene+':'+shot;let k=0;while(page-k>0&&pages[page-k-1][0].v===shot)k++;const c=Math.floor(k/3)%3;
 if(sc!==key){sc=key;t0=now;camAt=now;cueAt={}}else if(c!==cam)camAt=now;cam=c}
const FLAT=['warn30b','two30','one30','click30','oys30','catno30','crown30','sixth30','snip30','plate30','fern30','loot30','match30','cat30','offer30','rule30','tray29','yes29','truth29','toast29','wind29','spill29','name29','level29','level66','floor29','nokey29','tick29','ontime29','seconds28','dormwant28','ask28','key28','wind28','tell28','level28a','level28b','cards28','twocard28','note28','fernwant28','spur28','dark27','static27','on27','redo27','think27','coat27','level27a','level27b','level27c','fusion27','jaws27','notleaving27','sorry27','sorryb27','points27','finish27','loot27','home27b','yes26','clean26','guilty26','level26a','level26b','points26','slip26','reverse26','end26','door26','shift25','lanyard25','level25a','level25b','level25c','moral25','tail25','count25','means25','freeze25','officers25b','king25','ours25','list25','warden25','writ25','points25','larder25','cat24','rip24','level24a','level24b','level24c','peep24','terms24','terms24b','fern24','card24','phone24','gary24','gary24b','achieve24','down24','points24','hunger24','wall24','cap23','level23a','level23b','level23c','tie23','letme23','offer23','red23','ticket23','sign23','left23','mouth23','flee23','points23','alive22','level22a','level22b','hungry22','lips22','lid22','stop22','sent22','gone22','boxes22','hand22','words22','points22','midnight22','pot21','trophy21','sat21','could21','letgo21','gets21','card21','knees21','wheel21','rook21','two21','sock21','points21','level21a','level21b','level21c','level21d','wall21','spoon21','blame21','gets20','gets320','mock20','rattle20','two20','tell20c','write20','quiet20','gear20','truth20','knees20','answer20','blanket20','level20a','points20a','arm19','lid19','confess19','silent19','knife19','hold19','freeze19','hands19','level19a','points19a','loot19a','crown19','bar19','level18a','points18a','wants18','refuses18','nofeed18','peg18','fusion18','level17a','points17a','crown17','arm17','ache17','choose17','clock17','level16a','points16a','invoice16','order16','door16','shop','boss','level3','loot3','book','duckeyes','midnight','trophy','bill','thimble','victory3','diagram','points4','skill','winding','comfits','wipe','givesup','fold','level8','points8','lv11','points11','lv12','crown8','level9','points9a','level10','points10a','level11a','points11a','level15a','points15a','watch15','crown15','crownup15','road15','level14a','points14a','key14','dark14','wear14','stitch14','bishop14','skill14','level13a','points13a','key13','revoke13','orders13','ache13','queencake13','candle13','rabbit13','didnt13','level12a','points12a','cake12','buy12','crown12','midnightx12','pay12','fuse11','scream11','cardq10','queen10','crown10','midnight9','wake9','strike8','lv9','points9','lv10','points10','rank7','slot7','rule7','people7','grin7','map','level6','points5','midnight5','loot','loot2','stats','points','medal','seven','watchclose','lecture'];
// Balloons, words and Dennis note where they were drawn, so the zoom never cuts them off.
let KEEP=null,fit=null,fitKey='';
function note(k,x0,y0,x1,y1,extra){if(!KEEP)return;const m=g.getTransform(),c=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([x,y])=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]),xs=c.map(p=>p[0]),ys=c.map(p=>p[1]);KEEP.push({k,x0:Math.min(...xs),y0:Math.min(...ys),x1:Math.max(...xs),y1:Math.max(...ys),...extra})}
{const _bubble=bubble,_say=say,_word=word,_kit=kit,_big=big;
 bubble=(x,y,w,h,tx,ty)=>{note('bub',x,y,x+w,y+h,{tx,ty});_bubble(x,y,w,h,tx,ty)};
 say=(txt,x,y,sz=12)=>{if(KEEP){g.font=`700 ${sz}px Atkinson, sans-serif`;const w=g.measureText(txt).width;note('say',x-w/2,y-sz*.78,x+w/2,y+sz*.2,{txt})}_say(txt,x,y,sz)};
 word=(txt,x,y,sz,col,rot=0)=>{if(KEEP){g.font=`700 ${sz}px Atkinson, sans-serif`;const w=g.measureText(txt).width;g.save();g.translate(x,y);g.rotate(rot);note('word',-w/2,-sz*.78,w/2,sz*.2,{txt});g.restore()}_word(txt,x,y,sz,col,rot)};
 kit=(t,x,y,k,o={})=>{if(KEEP){g.save();g.translate(x,y);g.rotate(o.rot||0);if(o.kneel){note('head',-13*k,-22*k,9*k,-4*k);note('body',-22*k,-22*k,22*k,37*k)}else{note('head',-10*k,-35*k,11*k,-13*k);note('body',-14*k,-35*k,14*k,33*k)}g.restore()}return _kit(t,x,y,k,o)};
 big=(s,x,y,k,rot=0,flip=false)=>{if(KEEP&&SPR&&(s===SPR.stand||s===SPR.noR||s===SPR.noL)&&!KEEP.inKit){g.save();g.translate(x,y);g.rotate(rot);g.scale(flip?-1:1,1);note('head',-10*k,-35*k,11*k,-13*k);note('body',-14*k,-35*k,14*k,33*k);g.restore()}_big(s,x,y,k,rot,flip)};}
// Draw once off the record to see what has to stay in the picture.
function measure(t){const keep=KEEP,cues={...cueAt},st=shotT;KEEP=[];g.save();g.setTransform(1,0,0,1,0,0);shotT=t;SHOTS[shot](t);g.restore();const got=KEEP;KEEP=keep;cueAt=cues;shotT=st;return got}
function view(t,now){if(cam){const key=sc+':'+page+':'+cam+':'+(said??'').length;
  if(key!==fitKey){fitKey=key;const all=measure(9),box={x0:W,y0:H,x1:0,y1:0};
   for(const b of all){box.x0=Math.min(box.x0,Math.max(0,b.x0-4));box.y0=Math.min(box.y0,Math.max(0,b.y0-4));box.x1=Math.max(box.x1,Math.min(W,b.x1+4));box.y1=Math.max(box.y1,Math.min(H,b.y1+4))}
   let z=FLAT.includes(shot)?1.08:cam===1?1.2:1.12;if(box.x1>box.x0)z=Math.max(1,Math.min(z,W/(box.x1-box.x0),H/(box.y1-box.y0)));
   const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v)),ax=(want,size,a,b)=>{const h=size/z/2;let v=clamp(want,h,size-h);if(b>a)v=clamp(v,Math.max(h,b-h),Math.min(size-h,a+h));return v};
   fit={z,fx:ax(cam===1?108:150,W,box.x0,box.x1),fy:ax(124,H,box.y0,box.y1)}}
  g.translate(W/2,H/2);g.scale(fit.z,fit.z);g.translate(-fit.fx,-fit.fy)}shotT=t;SHOTS[shot](t)}
const bar=(id,v,m)=>$(id).style.width=Math.max(0,Math.min(100,v/m*100))+'%';
function hud(){state=computeState();const s=state,cls=$('app').classList;
 cls.toggle('boot',s.boot);
 $('name').textContent=`Lv ${s.lv} ${s.rank}`;$('hpn').textContent=`${s.hp}/${s.max}`;bar('hpb',s.hp,s.max);
 $('xpn').textContent=`${s.xp}/${s.next}`;bar('xpb',s.xp-50*s.lv*(s.lv-1),100*s.lv);
 $('days').textContent=s.stopped?'stopped':s.days?s.days+(s.days===1?' day':' days'):'--';$('hunger-fill').style.width=s.hunger+'%';
 [...$('slots').children].forEach((e,i)=>{const k=s.skills[i];e.style.display=i<2||(i===2&&s.rank!=='Pawn')||(i===3&&/Bishop|Rook|Queen/.test(s.rank))||(i===4&&/Rook|Queen/.test(s.rank))||(i===5&&s.rank==='Queen')?'':'none';e.textContent=k?(k==='Pizza Toss'?'🍕':k==='Pepper Cloud'?'🌶️':k==='Extra Spicy Delivery'?'🔥':k==='Tea Break'?'🫖':k==='Wrong Address'?'🚪':k==='Room Service'?'🏠':k==="I'm Not Leaving"?'🪨':'😮‍💨'):'';e.title=k||'Empty skill slot';e.classList.toggle('full',!!k)});
 $('crown').classList.toggle('on',!!s.crown);if(s.crown){$('crownn').textContent=s.crown;$('crownb').style.width=s.crown+'%'}
 const pop=pages[page].find(c=>c.pop)?.pop;$('pop').classList.remove('on');void $('pop').offsetWidth;$('pop').classList.toggle('on',!!pop);cls.toggle('pop-on',!!pop);if(pop){$('poph').textContent=pop[0];$('popb').textContent=pop[1]}
 cls.remove('fight');$('enemy').classList.toggle('on',!!s.enemy&&!/^(lv|points|people|crown|strike|level9|midnight9|level10|level11a|fuse11|scream11|rabbit17|watchbox17|clock17|grin17|arm19|lid19|confess19|silent19|knife19|hold19|freeze19|hands19|gets20|gets320|mock20|rattle20|two20|tell20c|write20|quiet20|gear20|truth20|knees20|answer20|blanket20|pot21|trophy21|sat21|could21|letgo21|gets21|card21|knees21|wheel21|rook21|two21|sock21|points21|level21a|level21b|level21c|level21d|wall21|spoon21|blame21|alive22|level22a|level22b|hungry22|lips22|lid22|stop22|sent22|gone22|boxes22|hand22|words22|points22|midnight22|shift25|lanyard25|level25a|level25b|level25c|moral25|tail25|count25|means25|freeze25|officers25b|king25|ours25|list25|warden25|writ25|points25|larder25|yes26|clean26|guilty26|level26a|level26b|points26|slip26|reverse26|end26|door26|dark27|static27|on27|redo27|think27|coat27|level27a|level27b|level27c|fusion27|jaws27|notleaving27|sorry27|sorryb27|points27|finish27|loot27|home27b|seconds28|dormwant28|ask28|key28|wind28|tell28|level28a|level28b|cards28|twocard28|note28|fernwant28|spur28|tray29|yes29|truth29|toast29|wind29|spill29|name29|level29|level66|floor29|nokey29|tick29|ontime29|warn30b|two30|one30|click30|oys30|catno30|crown30|sixth30|snip30|plate30|fern30|loot30|match30|cat30|offer30|rule30|cat24|rip24|level24a|level24b|level24c|peep24|terms24|terms24b|fern24|card24|phone24|gary24|gary24b|achieve24|down24|points24|hunger24|wall24|cap23|level23a|level23b|level23c|tie23|letme23|offer23|red23|ticket23|sign23|left23|mouth23|flee23|points23|level20a|points20a|level19a|points19a|loot19a|crown19|bar19|level18a|points18a|wants18|refuses18|nofeed18|peg18|fusion18|stare18|level17a|points17a|crown17|arm17|ache17|choose17|level16a|points16a|invoice16|order16|door16|level15a|watch15|crown15|crownup15|road15|level14a|key14|dark14|wear14|stitch14|bishop14|skill14|level13a|key13|revoke13|orders13|ache13|queencake13|candle13|rabbit13|didnt13|level12a|cake12|buy12|midnightx12|pay12)/.test(shot));cls.toggle('fight',$('enemy').classList.contains('on'));if(s.enemy){$('ename').textContent=`${s.enemy.n} · ${s.enemy.hp>=9999?'':s.enemy.max>1?s.enemy.hp+' HP':s.enemy.hp?'':'0 HP'}`.replace(/ · $/,'');bar('ebar',s.enemy.hp,s.enemy.max)}
 MOOD=moodFor();NPC=npcFor();PEAKLESS=C().n>24||(C().n===24&&!['runner24','stairs24','field24','door24','cat24','carp24','bill24','saw24'].includes(shot));GLOVED=C().n===2||(C().n===1&&['jacket','vigil','flood'].includes(shot));
 if(!s.boot)$('sheet').classList.remove('on')}
// The face Dennis wears on this page, read from the words and the health bar.
const SUBJ='(?:Dennis|[Hh]e)';
const MOODRE=[['shut','(?:closed his eyes|shut his eyes|was asleep|fell asleep|went to sleep|lay very still|slept)'],
 ['smile','(?:grinned|laughed|smiled|started to laugh|began to laugh|nearly laughed|nearly smiled)'],
 ['shock','(?:screamed|froze|stared|went white|jumped|stopped dead|gaped|yelped|could not look away)'],
 ['angry','(?:shouted|yelled|roared|snapped|swore|glared|was angry|swung|charged|hit it|hit him|hit her)'],
 ['sad','(?:cried|wept|was crying|swallowed|looked down|looked at the floor|sat down slowly|did not say anything|said nothing|wiped his eyes|put his head|said quietly|said, very quietly)']]
 .map(([m,v])=>[m,new RegExp('\\b'+SUBJ+' (?:[a-z]+ly |just |then |only )?'+v+'\\b')]);
function moodFor(){const c=pages[page],txt=c.map(p=>p.t).join(' ');
 let hp=null;{const b={...C().start};for(let k=0;k<=scene;k++){const sn=C().scenes[k];Object.assign(b,sn.s||{});const list=k<scene?sn.p.map(item):pages.slice(0,page).flat();for(const q of list)if(q.s)Object.assign(b,q.s)}hp=b.hp}
 if(c.some(q=>q.s&&q.s.hp!==undefined&&q.s.hp<hp))return 'pain';
 if(/[“"][^”"]*!\s*[”"],? (?:said|yelled|shouted) Dennis/.test(txt)||/(?:Dennis|[Hh]e) (?:shouted|yelled)/.test(txt))return 'angry';
 for(const[m,re]of MOODRE)if(re.test(txt))return m;
 if(c.some(q=>q.pop))return 'smile';
 return state.enemy&&state.enemy.hp>0?'angry':'calm'}
const NPCWHO={alice:'(?:Alice|[Ss]he)',wal:'(?:the Walrus|The Walrus)',cook:'(?:the [Cc]ook|The [Cc]ook)',duch:'(?:the Duchess|The Duchess)'};
const NPCRE=[['shut','(?:closed her eyes|closed his eyes|shut her eyes|shut his eyes)'],['smile','(?:smiled|laughed|grinned|beamed)'],['sad','(?:cried|wept|sobbed|was crying|was weeping|sighed|looked down|said quietly)'],['shock','(?:screamed|froze|stared|shrieked at nothing|went white)'],['angry','(?:shouted|yelled|screamed at|roared|snapped|glared|shrieked|threw)']];
function npcFor(){const txt=pages[page].map(c=>c.t).join(' '),out={};for(const k in NPCWHO)for(const[m,v]of NPCRE)if(new RegExp('(?:\\b'+NPCWHO[k]+' (?:[a-z]+ly |just |then )?'+v+'\\b)|(?:\\b'+v+' '+NPCWHO[k]+'\\b)').test(txt)){out[k]=m;break}return out}
function fillSheet(){const s=state,[m,sp,gr,n]=s.stats;
 $('sh-title').textContent=`DENNIS PIKE · Level ${s.lv} ${s.rank}`;
 const rows=[['Muscle (hitting)',m],['Speed (dodging)',sp+' (knees)'],['Grit (staying up)',gr],['Nonsense (magic)',n],['Health',s.hp+' of '+s.max],['XP',s.xp+' of '+s.next],...(s.crown?[['Crown',s.crown+' of 100']]:[]),...s.skills.map((k,i)=>['Skill '+(i+1),k||'empty']),...s.bag.map((b,i)=>[i?'':'Bag',b]),['Dungeon',s.dungeon]];
 $('sh-rows').innerHTML='';for(const[a,b]of rows){const tr=document.createElement('tr');for(const x of[a,b]){const td=document.createElement('td');td.textContent=x;tr.appendChild(td)}$('sh-rows').appendChild(tr)}}
function render(){stopRead();said=null;const box=$('page');box.style.fontSize=SIZES[size]+'px';box.innerHTML='';
 for(const c of pages[page]){const p=document.createElement('p');p.textContent=c.t;if(isSys(c.t))p.className='sys';box.appendChild(p)}
 box.scrollTop=0;para=pages[page][0].i;sync(performance.now());hud();
 $('where').textContent=`Ch ${C().n} · ${C().scenes[scene].title}\nScene ${scene+1}/${C().scenes.length} · page ${page+1}/${pages.length}`;
 const lastPage=page===pages.length-1,lastScene=scene===C().scenes.length-1;
 $('prev').disabled=ch===0&&scene===0&&page===0;
 $('next').textContent=!lastPage?'Next ▶':!lastScene?'Next scene ▶':ch<CHAPTERS.length-1?'Next chapter ▶':'Title screen ↺';
 $('small').disabled=size===0;$('big').disabled=size===SIZES.length-1;save()}
function relayout(){if(inTitle)return;paginate();page=Math.max(0,pages.findLastIndex(pg=>pg[0].i<=para));render()}
function go(d){if(inTitle)return;page+=d;
 if(page>=pages.length){if(scene<C().scenes.length-1)scene++;else if(ch<CHAPTERS.length-1){ch++;scene=0}else{page=pages.length-1;showTitle();return}paginate();page=0}
 else if(page<0){if(scene){scene--}else if(ch){ch--;scene=C().scenes.length-1}else{page=0;render();return}paginate();page=pages.length-1}
 render()}

// Title screen
function showTitle(){stopRead();inTitle=true;t0=performance.now();$('title').classList.add('on');$('chapters').classList.remove('on');
 $('cont').hidden=!begun;$('cont').textContent=`Continue · Chapter ${C().n}`;$('begin').textContent=begun?'Start from the beginning':'Begin ▶';$('tsize').textContent=`Text size: ${['small','normal','large','larger','largest'][size]}`}
function open(c,s,p){inTitle=false;begun=true;ch=c;scene=s;para=p;sc='';$('title').classList.remove('on');paginate();page=Math.max(0,pages.findLastIndex(pg=>pg[0].i<=para));render()}
$('begin').onclick=()=>open(0,0,0);$('cont').onclick=()=>open(ch,scene,para);
$('tsize').onclick=()=>{size=(size+1)%SIZES.length;save();showTitle()};
$('pick').onclick=()=>$('chapters').classList.toggle('on');
CHAPTERS.forEach((c,i)=>{const b=document.createElement('button');b.textContent=`${c.n}. ${c.title}`;b.onclick=()=>open(i,0,0);$('chapters').appendChild(b)});
COMING.forEach((n,i)=>{const b=document.createElement('button');b.textContent=`${CHAPTERS.length+i+1}. ${n} (being written)`;b.disabled=true;$('chapters').appendChild(b)});
$('menu').onclick=showTitle;

$('next').onclick=()=>go(1);$('prev').onclick=()=>go(-1);
$('small').onclick=()=>{size=Math.max(0,size-1);relayout()};$('big').onclick=()=>{size=Math.min(SIZES.length-1,size+1);relayout()};
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
const openSheet=()=>{fillSheet();$('sheet').classList.add('on')};$('clock').onclick=openSheet;$('clock').onkeydown=e=>{if(e.key==='Enter')openSheet()};$('close').onclick=()=>$('sheet').classList.remove('on');

// Read aloud, one sentence at a time, highlighted.
let reading=false,run=0;
function stopRead(){run++;said=null;if(reading){reading=false;speechSynthesis.cancel()}$('read').textContent='🔊';document.querySelectorAll('.say').forEach(e=>e.classList.remove('say'))}
if(!('speechSynthesis' in window))$('read').style.display='none';
$('read').onclick=()=>{if(reading){stopRead();return}const spans=[];
 document.querySelectorAll('#page p').forEach(p=>{const parts=sents(p.textContent);p.textContent='';for(const s of parts){const e=document.createElement('span');e.textContent=s;p.appendChild(e);spans.push(e)}});
 reading=true;said='';const my=++run;$('read').textContent='⏹';let n=0;
 const say=()=>{if(my!==run)return;spans.forEach(e=>e.classList.remove('say'));if(n>=spans.length){const keep=said;stopRead();said=keep;return}
  const el=spans[n++];el.classList.add('say');said+=el.textContent+' ';el.scrollIntoView({block:'nearest'});const u=new SpeechSynthesisUtterance(el.textContent);u.rate=.95;u.onend=say;speechSynthesis.speak(u)};
 say()};

window.claude?.hot?.snapshot(()=>({size,ch,scene,para,begun}));
let frozen=null,last=0;
function frame(now){requestAnimationFrame(frame);if(now-last<33)return;last=now;
 const t=frozen??(now-t0)/1000;g=$(inTitle?'tcv':'cv').getContext('2d');g.imageSmoothingEnabled=false;g.save();if(inTitle)titleArt(t);else{view(t,now);g.restore();g.save();const w=frozen===null?(now-camAt)/1000:9;if(w<.4){const k=1-w/.4;for(let i=0;i<8;i++){const h=Math.ceil(27*k/2);R(0,i*26,W,h,'#0d0a17');R(0,(i+1)*26-h,W,h,'#0d0a17')}}}g.restore()}
const fontsReady=document.fonts?Promise.all([document.fonts.load('16px Atkinson'),document.fonts.load('700 12px Pixelify')]).catch(()=>{}):Promise.resolve();
fontsReady.then(()=>{initSprites();initSprites2();initShots();initCrit();initK4();showTitle();requestAnimationFrame(frame);
 let w=innerWidth,h=innerHeight,tm;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(Math.abs(innerWidth-w)>2||Math.abs(innerHeight-h)>60){w=innerWidth;h=innerHeight;relayout()}},200)})});