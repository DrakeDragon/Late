// ---------- Motion: camera drift, depth, shake, flinch, run, sit, big moments ----------
// Chapter 17 is left exactly as it was.
const calm17=()=>ch===16;
let CAMNOW=null,PX=0,HIT_AT=-1e9,PAGE_AT=0,FWD=false,LAST=null,SEEN=new Set(),SEENAT='';
const hit=()=>{HIT_AT=performance.now()};
const IMPACT=/^(WHAM|BONK|CRACK|CLONK|CHUNK|FOOMP|THUMP|BOOM|SMASH|CRASH|KICK|SLAM|BANG|POKE|CHOMP|CRUNCH|WHACK|BONG|BONNG|SPLAT|CRUMPLE|SHAKE)/i;
const SLAMS=new Set(['verdict26','walls22','bander27','heart21','cardq10','thump']);
const RUNS=new Set(['run','sandblind','charge7','reach21','run28','run10','run27','runb27']);
{const _go=go;go=d=>{FWD=d>0;_go(d)};
 const _word=word;word=(txt,x,y,sz,col,rot=0)=>{if(!KEEP&&!calm17()&&IMPACT.test(txt)&&!SEEN.has(txt)){SEEN.add(txt);hit()}_word(txt,x,y,sz,col,rot)};
 const _hud=hud;hud=()=>{_hud();const s=state,now={ch,hp:s.hp,e:s.enemy?s.enemy.hp:null,n:s.enemy&&s.enemy.n};PAGE_AT=performance.now();
  const bar_=$('enemy');bar_.classList.remove('struck');
  if(FWD&&LAST&&LAST.ch===ch&&!calm17()){const me=now.hp<LAST.hp,foe=now.n&&now.n===LAST.n&&now.e<LAST.e;if(me||foe)hit();if(foe){void bar_.offsetWidth;bar_.classList.add('struck')}}
  LAST=now;FWD=false};}

// Dennis recoils on a page where he gets hurt, and bobs when he is running. The whole figure moves, so nothing comes apart.
let DEPTH=0;
const moveWith=fn=>(...a)=>{if(DEPTH||KEEP||calm17())return fn(...a);DEPTH++;g.save();
 const dt=(performance.now()-PAGE_AT)/1000;if(MOOD==='pain'&&dt<.6){const k=Math.sin(Math.PI*dt/.6);g.translate(-7*k,-3*k)}
 if(RUNS.has(shot))g.translate(0,-Math.abs(Math.sin(performance.now()/95))*3);
 try{return fn(...a)}finally{g.restore();DEPTH--}};
sir=moveWith(sir);D19=moveWith(D19);D25=moveWith(D25);D26=moveWith(D26);kit=moveWith(kit);
let RUNF=null;
{const _d=dennis;dennis=s=>{if(SPR&&RUNS.has(shot)&&(s===SPR.stand||s===SPR.noR)){if(!RUNF){RUNF={};for(const m of MOODKEYS)RUNF[m]={stand:[dStand(false,undefined,m,3),dStand(false,undefined,m,4)],noR:[dStand(false,'R',m,3),dStand(false,'R',m,4)]}}
   return(RUNF[MOOD]||RUNF.calm)[s===SPR.stand?'stand':'noR'][Math.floor(performance.now()/140)&1]}return _d(s)}}

// Sitting: thighs forward, shins down, hands on knees.
const SITS={};
function dSit(mood){return SITS[mood]||(SITS[mood]=sprite(48,74,()=>{const x=23;R(x-20,30,5,43,'#8a5a38');R(x+16,30,5,43,'#8a5a38');R(x-20,32,41,4,'#a8743c');R(x-19,56,39,5,'#a8743c');
 head(x,24,mood);cap(x,16);torso(x,34,false);
 P([[x-10,54],[x,54],[x-2,63],[x-15,63]],'#3b4466');P([[x,54],[x+11,54],[x+16,63],[x+3,63]],'#2d3452');
 R(x-13,62,7,8,'#3b4466');R(x+7,62,7,8,'#2d3452');E(x-9,61,6,5,'#4c5780');E(x+10,61,6,5,'#3b4466');R(x-16,69,11,4,'#d8d2c8');R(x+6,69,11,4,'#bdb6ad');
 for(const s of[-1,1]){P([[x+s*10,35],[x+s*15,40],[x+s*14,57],[x+s*10,57],[x+s*8,42]],s<0?'#7c2b30':'#5c1f26');E(x+s*11,59,3,2,'#eab391')}}))}
function sat(t,x,y,k,{armor=false}={}){const b=Math.sin(t*3)*.6;E(x,y+37*k,20*k,4,'rgba(0,0,0,.3)');big(dSit(MOOD),x,y-b,k);
 if(armor)plate(x,y+9*k-b,k,0,{})}
hero=(t,x=62)=>sir(t,x,146,1.35,{a:.2,lid:false,ladle:false});
SHOTS.offer12=(f=>t=>{const h=hero;hero=(t,x)=>sat(t,x,146,1.35,{armor:true});try{f(t)}finally{hero=h}})(SHOTS.offer12);
// Eleven big moments, drawn over the finished picture.
const spark=(x,y,t,n,col,r=40,sp=1)=>{for(let i=0;i<n;i++){const a=i*2.4,q=mod(t*sp+rnd(i),1);R(x+Math.cos(a)*q*r,y+Math.sin(a)*q*r*.8,q<.5?3:2,q<.5?3:2,col)}};
const rays=(x,y,t,rgb,al,n=9)=>{for(let i=0;i<n;i++){const a=i*6.283/n+t*.25;g.fillStyle=`rgba(${rgb},${al})`;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*190,y+Math.sin(a)*190);g.lineTo(x+Math.cos(a+.14)*190,y+Math.sin(a+.14)*190);g.fill()}};
const flash=(t,rgb,d=.35)=>{if(t<d)R(-10,-10,W+20,H+20,`rgba(${rgb},${.7*(1-t/d)})`)};
const fall=(t,n,sp,draw)=>{for(let i=0;i<n;i++)draw(rnd(i)*W+Math.sin(t*2+i)*7,mod(rnd(i+31)*230+t*(sp+rnd(i+5)*sp),230)-12,i)};
const SHOW={
 thump:t=>{if(t<.9)for(let i=0;i<22;i++){const a=rnd(i)*6.28,r=20+t*(60+rnd(i+1)*90);E(164+Math.cos(a)*r,88+Math.sin(a)*r*.7+t*t*60,2.5,2.5,i%3?'#e8a33a':'#c2243a')}},
 dub7:t=>{rays(108,104,t,'255,236,170',.09*Math.min(1,t));spark(108,112,t,20,'#fff6c8',54,.6)},
 gone8:t=>{R(-10,-10,W+20,H+20,`rgba(30,20,70,${Math.min(.22,t*.05)})`);fall(-t,16,9,(x,y,i)=>R(x,y,2,2,i&1?'rgba(255,255,255,.75)':'rgba(255,220,150,.7)'))},
 cardq10:t=>{flash(t,'255,230,230');fall(t,22,22,(x,y)=>{E(x-2,y,2,2,'#c2243a');E(x+2,y,2,2,'#c2243a');P([[x-4,y],[x+4,y],[x,y+5]],'#c2243a')})},
 alive22:t=>rays(128,104,t*.6,'200,150,255',.07),
 walls22:t=>fall(t,26,55,(x,y,i)=>{g.save();g.translate(x,y);g.rotate(t*3+i);R(-5,-7,10,14,'#140d1c');R(-4,-6,8,12,'#f6f3ea');R(-1,-2,3,3,i&1?'#c2243a':'#23222c');g.restore()}),
 shutit24:t=>{const a=.16+Math.sin(t*2)*.04;P([[201,56],[240,56],[240,172],[150,208],[96,208]],`rgba(255,240,190,${a})`);for(let i=0;i<18;i++){const q=mod(t*.12+rnd(i),1);R(230-q*110+Math.sin(t+i)*5,70+q*100+rnd(i+3)*30,1.5,1.5,'#fff6c8')}},
 verdict26:t=>{flash(t,'255,60,60',.45);R(-10,-10,W+20,H+20,`rgba(190,0,30,${.08+Math.sin(t*5)*.06})`)},
 bander27:t=>{const q=mod(t,1.6);if(q<.5)for(let i=0;i<9;i++){const y=60+i*14;R(W-q*620+rnd(i)*90,y,50,2,'rgba(255,255,255,.7)')}R(-10,-10,W+20,H+20,`rgba(20,0,30,${.12+Math.sin(t*7)*.08})`)},
 heart21:t=>{const q=mod(t,1.4);if(q<.5){spark(121,124,q*1.6,16,'#fff6a0',30);if(q<.1)flash(q,'255,255,220',.1)}},
 eat29:t=>{glow(128,120,70+Math.sin(t*2)*5,'255,190,100',.22);spark(128,120,t,14,'#ffe6a0',62,.25)},
 watch30:t=>{g.lineWidth=2;for(let i=0;i<3;i++){const q=mod(t*.55+i/3,1);g.strokeStyle=`rgba(255,225,130,${.7*(1-q)})`;g.beginPath();g.ellipse(176,118,20+q*76,8+q*30,0,0,6.283);g.stroke()}}
};
// A different level-up backdrop as the book goes on.
{const _v=voidBg;voidBg=(t,a,b)=>{_v(t,a,b);if(calm17()||!/^(level|points|lv|loot)/.test(shot))return;const kind=ch%4;
 if(kind===1){g.lineWidth=3;for(let i=0;i<4;i++){const q=mod(t*.3+i/4,1);g.strokeStyle=`rgba(255,220,120,${.45*(1-q)})`;g.beginPath();g.arc(128,118,14+q*140,0,6.283);g.stroke()}}
 else if(kind===2)fall(-t,16,20,(x,y,i)=>P([[x,y-5],[x+4,y],[x,y+5],[x-4,y]],i&1?'rgba(255,220,120,.6)':'rgba(140,230,255,.5)'));
 else if(kind===3)fall(t,34,24,(x,y,i)=>R(x,y,3,2,['#ffdc6a','#ff6a8a','#7ff4ff','#c8f0a0'][i%4]))}}

// The camera: slow push and pan that never crops a balloon, a face or a word; shake on a hit.
view=(t,now)=>{const still=calm17();
 if(SEENAT!==sc){SEENAT=sc;SEEN=new Set();if(SLAMS.has(shot)&&!still)hit()}
 PX=still?0:Math.sin(t*.23)*4;
 const key=sc+':'+page+':'+cam+':'+(said??'').length;
 if(key!==fitKey){fitKey=key;const all=[.4,.9,1.6,2.6,4.1,9,30].flatMap(q=>measure(q)),box={x0:W,y0:H,x1:0,y1:0};
  for(const b of all){box.x0=Math.min(box.x0,Math.max(0,b.x0-4));box.y0=Math.min(box.y0,Math.max(0,b.y0-4));box.x1=Math.max(box.x1,Math.min(W,b.x1+4));box.y1=Math.max(box.y1,Math.min(H,b.y1+4))}
  const max=box.x1>box.x0?Math.max(1,Math.min(W/(box.x1-box.x0),H/(box.y1-box.y0))):2;
  fit={box,max,base:Math.min(max,!cam?1:FLAT.includes(shot)?1.08:cam===1?1.2:1.12)}}
 const{box,max,base}=fit,z=still?base:Math.min(max,base+.05*(1-Math.exp(-t/6)));
 const ax=(want,len,a,b)=>{const h=len/z/2;let v=Math.max(h,Math.min(len-h,want));if(b>a)v=Math.max(Math.max(h,b-h),Math.min(Math.min(len-h,a+h),v));return v};
 const fx=ax((!cam?128:cam===1?108:150)+(still?0:Math.sin(t*.21)*9),W,box.x0,box.x1),fy=ax(cam?124:104,H,box.y0,box.y1);
 CAMNOW={z,fx,fy};const dt=(now-HIT_AT)/1000;if(now&&!still&&dt>=0&&dt<.45){const a=5*(1-dt/.45);g.translate(W/2,H/2);g.scale(1.045,1.045);g.translate(-W/2+(rnd(now)-.5)*a,-H/2+(rnd(now+7)-.5)*a)}
 g.translate(W/2,H/2);g.scale(z,z);g.translate(-fx,-fy);
 shotT=t;SHOTS[shot](t);if(SHOW[shot]&&!still)SHOW[shot](t)};
