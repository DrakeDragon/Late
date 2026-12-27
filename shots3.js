// ---------- Chapter Three: the Caucus Race ----------
let CR;
function initCrit(){
 const duck=sprite(48,44,()=>{E(21,30,15,10,'#d9b866');E(17,28,10,7,'#b8933f');P([[6,28],[1,18],[13,26]],'#d9b866');E(33,15,9,8,'#e8cd82');R(29,19,9,9,'#e8cd82');
  P([[39,13],[47,17],[40,21]],'#e8862a');E(33,13,4,4,'#4a2350');R(33,12,2,2,'#111');R(17,39,3,4,'#e8862a');R(26,39,3,4,'#e8862a')});
 const crab=sprite(40,30,()=>{E(20,19,11,8,'#c2452f');E(17,16,6,3,'#e0604a');for(const d of[-1,1]){L(20+d*8,22,20+d*17,27,'#a83724',2);L(20+d*9,18,20+d*18,21,'#a83724',2);L(20+d*9,15,20+d*14,9,'#c2452f',3);E(20+d*14,8,5,4,'#e0604a');P([[20+d*14,8],[20+d*19,4],[20+d*19,10]],'#140d1c')}
  for(const x of[16,23]){R(x,8,2,6,'#a83724');E(x+1,7,2,2,'#fff');R(x+1,7,1,1,'#111')}});
 const bill=sprite(46,66,()=>{const c='#6f9a3e',d='#4c7030',belly='#d8d49a';
  L(16,47,7,57,d,8);L(7,57,2,62,d,5);L(2,62,10,65,d,3);
  E(23,34,9,14,c);E(25,36,5,11,belly);for(let y=30;y<43;y+=4)R(22,y,7,1,'#b4ac6a');
  for(const[x,y]of[[15,20],[14,27],[13,34]])P([[x+3,y-3],[x-3,y],[x+3,y+3]],'#d9872c');
  E(20,16,8,9,c);P([[22,9],[40,16],[44,19],[41,22],[21,25]],c);P([[23,21],[43,20],[39,24],[22,26]],belly);L(23,20,43,19,'#2f4a1c',1);R(40,17,2,1,'#2f4a1c');
  E(23,14,4,4,'#f4e85c');R(23,11,2,7,'#111');L(18,9,28,10,d,2);for(const[x,y]of[[15,15],[30,18],[18,31],[17,40]])R(x,y,2,2,d);
  P([[11,8],[21,3],[31,9]],'#c9a34a');R(10,8,23,3,'#c9a34a');
  L(15,30,8,40,c,4);L(31,30,39,38,c,4);for(const[x,y]of[[7,40],[39,38]])for(const q of[-2,0,2])R(x+q,y+1,1,2,d);
  R(13,44,22,6,'#8a5a30');R(16,49,5,8,'#6e4424');R(27,49,5,8,'#6e4424');R(30,40,2,10,'#c9c9d4');R(28,39,6,3,'#c9c9d4');
  R(16,54,6,9,c);R(27,54,6,9,c);R(12,61,11,4,d);R(27,61,11,4,d)});
 const lob=sprite(40,44,()=>{const c='#9a2f4a';E(20,28,8,12,c);for(let i=0;i<3;i++)R(13,26+i*5,14,1,'#6a1f33');P([[12,38],[28,38],[32,43],[8,43]],c);E(20,15,8,7,c);for(const d of[-1,1]){L(20+d*6,22,20+d*15,16,c,3);E(20+d*15,12,4,6,'#b83c58');L(20+d*3,10,20+d*9,0,'#d98aa0')}for(const x of[16,23]){E(x,13,2,2,'#fff');R(x,13,1,1,'#111')}R(15,19,10,3,'#e9e2d0')});
 const pig=sprite(34,28,()=>{E(17,17,13,9,'#a9744a');E(22,13,8,7,'#c48c5e');E(27,7,4,3,'#c48c5e');E(25,13,2,2,'#111');R(29,16,3,2,'#e09a9a');R(8,25,4,3,'#7a5030');R(22,25,4,3,'#7a5030')});
 const mole=sprite(30,32,()=>{E(15,21,11,11,'#4a3f52');E(15,11,8,8,'#4a3f52');E(15,15,4,3,'#e09a9a');R(10,9,3,1,'#111');R(18,9,3,1,'#111');R(5,24,5,3,'#e0b0a0');R(20,24,5,3,'#e0b0a0')});
 const wal=(dry,mood='calm')=>sprite(128,112,()=>{const c=dry?'#9a9088':'#8a5a4a',d=dry?'#7a716a':'#6a4036',h=dry?'#bab2aa':'#a8766a';
  E(64,80,54,30,c);E(64,90,56,18,d);E(30,98,22,9,d);E(98,98,22,9,d);E(64,52,38,36,c);E(58,44,26,24,h);
  E(64,62,30,17,dry?'#c9c2b8':'#c99a86');for(let i=0;i<36;i++){const x=40+rnd(i)*48,y=56+rnd(i+1)*14;R(x,y,1,3,'#3a2420')}
  E(64,52,9,6,'#3a2420');for(const s of[-1,1]){P([[64+s*12,70],[64+s*22,70],[64+s*17,108],[64+s*14,100]],'#f4eedc');if(mood==='smile'){L(64+s*11,39,64+s*17,34,'#1b0f22',3);L(64+s*17,34,64+s*23,39,'#1b0f22',3);E(64+s*27,48,5,3,'#d9806a')}else{E(64+s*17,36,7,6,'#fff');E(64+s*17,38,3,3,'#1b0f22');if(mood==='sad'){R(64+s*17-7,29,15,5,c);E(64+s*20,45,2,4,'#9fd4f4');E(64+s*22,53,2,3,'#9fd4f4')}else E(64+s*18,36,1,1,'#fff')}
  if(mood==='sad')L(64+s*8,23,64+s*27,33,'#3a2420',3);else if(mood==='angry')L(64+s*8,32,64+s*27,24,'#3a2420',4);else if(mood==='smile')L(64+s*9,25,64+s*27,27,'#3a2420',3);else L(64+s*8,26,64+s*27,29,'#3a2420',3)}
  if(mood==='angry'||mood==='shock'){E(64,76,9,6,'#3a1a1a');R(58,72,12,2,'#e8b0a0')}else if(mood==='sad'){E(64,76,7,3,'#3a1a1a')}
  P([[44,78],[84,78],[64,110]],'#f4f2ec');P([[44,78],[64,84],[84,78],[80,74],[48,74]],'#fff');R(58,88,2,2,'#c2452f');R(68,94,3,2,'#e3a84e');
  if(dry){L(40,30,52,44,'#4a403a');L(52,44,46,56,'#4a403a');L(88,62,100,78,'#4a403a');L(100,78,94,90,'#4a403a');L(70,20,74,34,'#4a403a')}});
 WALF=m=>wal(false,m);DRYF=m=>wal(true,m);
 CR={duck,crab,bill,lob,pig,mole,wal:wal(false),dry:wal(true)};
}
function beach(t,off=0){sky(['#161236','#2c1c52','#57306a','#9a4a70','#d98a6a'],112);E(206,74,17,17,'#f6d9a0');E(200,70,14,14,'#d98a6a');
 for(let i=-1;i<6;i++){const x=i*66-mod(off*.15,66);E(x,114,44,13,'#3a2a55')}
 R(0,112,W,26,'#2a5a7a');for(let i=0;i<40;i++){const x=mod(rnd(i)*W-off*.4+Math.sin(t+i)*5,W);R(x,115+rnd(i+1)*20,4+rnd(i+2)*9,1,'rgba(200,235,255,.45)')}
 R(0,136,W,72,'#8f8a9c');R(0,136,W,3,'#c9c4d4');for(let i=0;i<80;i++){const x=mod(rnd(i+5)*W-off,W),y=144+rnd(i+9)*62;R(x,y,2+(i%3),1,i&1?'#6f6a7e':'#aaa5b8')}
 for(let i=0;i<4;i++){const x=mod(i*83+20-off*1.3,340)-40;E(x,196,13,4,'#5f5a70');E(x-3,194,7,3,'#7a7590')}}
const bob=(t,i,a=3)=>Math.abs(Math.sin(t*7+i*1.7))*a;
function animals(t,list){list.forEach(([n,x,y,k=1,r=0,f=false],i)=>{E(x,y+19*k,13*k,3,'rgba(0,0,0,.3)');big(n==='dodo'?SPR2.dodo:CR[n],x,y+(Math.sin(t*3+i)>.6?-1:0),k,r,f)})}
// Dennis with the Rabbit strapped to his back
function carry(t,x,y,k=1,{run=false,chair=false,arm=null,rot=0}={}){const b=run?bob(t,0,4):Math.sin(t*2);
 E(x,y+37*k,22*k,4,'rgba(0,0,0,.3)');
 if(chair){const cx=x-24*k,cy=y-b;L(cx-14*k,cy-30*k,cx-14*k,cy+22*k,'#140d1c',5*k);L(cx-14*k,cy-30*k,cx-14*k,cy+22*k,'#8a5a38',3*k);big(SPR.rabB,cx,cy-14*k,k*.8,rot-.08);L(cx-19*k,cy+5*k,x,cy+3*k,'#140d1c',7*k);L(cx-19*k,cy+5*k,x,cy+3*k,'#a8743c',5*k);L(cx-15*k,cy+7*k,cx-20*k,cy+27*k,'#140d1c',5*k);L(cx-15*k,cy+7*k,cx-20*k,cy+27*k,'#8a5a38',3*k)}else big(SPR.rabD,x-15*k,y-b-9*k,k*.85,rot-.35);
 let h=null;if(arm!==null)h=armR(x,y-b,k,rot+(run?.14:0),arm,.2);else big(SPR.stand,x,y-b,k,rot+(run?.14+Math.sin(t*14)*.04:0));
 if(chair){L(x-6*k,y-b-12*k,x+4*k,y-b+8*k,'#6e4424',3)}else{L(x-8*k,y-b-10*k,x+3*k,y-b-6*k,'#e8c35a',2)}return h}
function rope(a,b,sag=12){let p=a;for(let i=1;i<=14;i++){const k=i/14,q=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+Math.sin(k*3.14)*sag];L(p[0],p[1],q[0],q[1],'#f1ead9',2);p=q}}
function kcarry(t,x,y,k){const cx=x-19*k,cy=y-4*k;L(cx-13*k,cy-26*k,cx-13*k,cy+18*k,'#140d1c',5*k);L(cx-13*k,cy-26*k,cx-13*k,cy+18*k,'#8a5a38',3*k);big(SPR.rabB,cx,cy-12*k,k*.7,-.1);L(cx-17*k,cy+5*k,x,cy+4*k,'#140d1c',7*k);L(cx-17*k,cy+5*k,x,cy+4*k,'#a8743c',5*k);big(SPR.kneel,x,y,k)}
function cottage(x,y,k){at(x,y,k,()=>{R(-44,-30,88,66,'#e9e4d8');R(20,-30,24,66,'#c9c2b0');P([[-54,-28],[0,-70],[54,-28]],'#8a3b4a');P([[0,-70],[54,-28],[30,-28]],'#6a2a38');
 R(16,-78,18,30,'#a5553f');R(14,-81,22,5,'#7a3a2a');for(let i=0;i<4;i++)R(16,-72+i*7,18,1,'#c9a08a');R(-12,-2,24,38,'#4f8a5a');E(7,18,2,2,'#e8c35a');for(const x of[-34,22]){R(x,-14,14,14,'#f2c66a');R(x+6,-14,2,14,'#4a2c24')}
 R(-24,-22,48,13,'#c79a3a');g.font='700 8px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#2a1408';g.fillText('W. RABBIT',0,-13);g.textAlign='left';
 P([[-62,40],[-20,28],[30,38],[64,30],[66,46],[-64,46]],'#8f8a9c')})}
function sweeper(t,x,y,k,{dry=false,rot=0,tears=true,fork=false}={}){E(x,y+52*k,56*k,7*k,'rgba(0,0,0,.35)');big(dry?CR.dry:CR.wal,x,y+Math.sin(t*2)*2,k,rot);
 if(tears&&!rot)for(const s of[-1,1])for(let i=0;i<3;i++){const q=mod(t*1.1+i/3+s*.2,1);R(x+s*(19+q*9)*k,y+(-16+q*q*46)*k,2+k|0,3+k|0,'#aee3ff')}
 if(fork){const fx=x-62*k,fy=y-6*k+Math.sin(t*3)*3;L(fx,fy-34*k,fx,fy+40*k,'#c9cede',4);for(const d of[-7,0,7])L(fx+d*k,fy-52*k,fx+d*k,fy-34*k,'#c9cede',2);L(fx-7*k,fy-34*k,fx+7*k,fy-34*k,'#c9cede',3)}}
function banner(txt,y,col,sz=18){word(txt,128,y,sz,col)}
function statRows(t,title,rows){voidBg(t,'#101c48','#18265a');motes(t,'#7ff4ff',30,14);big(SPR.stand,128,146,1.8);word(title,128,64,17,'#ffdc6a');
 rows.forEach(([n,x,y0,a,b,on])=>{if(x===128){x=48;y0=164}const y=Math.min(y0,164);glow(x,y,34,on?'120,255,170':'120,200,255',.6);R(x-36,y-16,72,36,on?'#7ee08a':'#62e6ff');R(x-34,y-14,68,32,'#0c1830');g.font='700 10px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#f4eee2';g.fillText(n,x,y-2);g.font='700 14px Atkinson, sans-serif';g.fillText(on?`${a} → ${b}`:String(a),x,y+13);g.textAlign='left'})}
function campfire(t,x,y){glow(x,y,70,'255,160,60',.35);L(x-14,y+10,x+12,y+4,'#5a3522',4);L(x-12,y+4,x+14,y+10,'#6e4429',4);for(let i=0;i<9;i++){const q=mod(t*1.4+i/9,1),w=(1-q)*9;E(x+Math.sin(i*2+t*5)*6*(1-q),y+4-q*30,w,w*1.3,q<.3?'#fff2a0':q<.65?'#ffae3a':'#e2542a')}}
function nightBeach(t){beach(t);R(0,0,W,H,'rgba(8,6,30,.55)');for(let i=0;i<40;i++)if(Math.sin(t*2+i)>-.2)R(rnd(i)*W,rnd(i+50)*90,1,1,'#dcd8ff')}
function bubble(x,y,w,h,tx,ty){R(x-1,y-1,w+2,h+2,'#140d1c');P([[tx,ty],[x+w*.35,y+h-2],[x+w*.6,y+h-2]],'#f1ead9');R(x,y,w,h,'#f1ead9')}
function say(txt,x,y,sz=12){g.font=`700 ${sz}px Atkinson, sans-serif`;g.textAlign='center';g.fillStyle='#2a1408';g.fillText(txt,x,y);g.textAlign='left'}

Object.assign(SHOTS,{
beach(t){const k=Math.min(1,t/1.6);beach(t,0);put(SPR2.door,40,168,-.08);R(0,172,70,10,'#8f8a9c');
 big(SPR.kneel,104+k*14,160,1.15,.12);big(SPR.rabD,66+k*14,176,1,1.45);
 animals(t,[['crab',300-k*86,172],['duck',318-k*86,148,1,0,true],['bill',340-k*88,142,1,0,true]]);if(t<1)word('SKRRRCH',62,132,15,'#fff',-.1)},
crowd(t){beach(t,0);big(SPR.kneel,44,156,1.15);const w=1+Math.sin(t*6)*.25;glow(46,168,9*w,'255,200,90',.9);
 animals(t,[['mole',112,128],['lob',144,122],['pig',228,134],['bill',206,140,1,0,true],['duck',146,166,1.25,0,true],['crab',100,170],['crab',190,176]]);
 if(cue(/It's a pager/)>=0)word("IT'S A PAGER.",66,98,13,'#fff');if(cue(/growled/)>=0&&mod(t,1.6)<1)word('GRRR',64,124,15,'#ff9b4a',-.15)},
dodorules(t){beach(t,0);big(SPR2.dodo,160,134+bob(t*.3,0,2),2.1);big(SPR.kneel,46,160,1.1);animals(t,[['crab',228,178],['lob',232,126]]);
 if(cue(/entered/)>=0){bubble(52,56,88,30,142,108);say('ENTERED!',96,76,13)}},
sweeperfar(t){beach(t,0);sweeper(t,206-Math.min(14,t),120,.34,{});for(let i=0;i<7;i++)E(146+i*19+Math.sin(t*.6+i)*6,136+(i&1)*4,19,6,'rgba(190,180,220,.35)');
 big(SPR2.dodo,74,144,1.6);L(92,142,128,130,'#8a93a8',5);big(SPR.kneel,28,164,1);if(cue(/crying/)>=0)word('sniff',214,88,13,'#aee3ff')},
protest(t){beach(t,0);big(SPR2.dodo,214,136,1.6,0,true);big(SPR.stand,74,134,1.6);big(SPR.rabD,128,176,1.3,1.5);
 if(cue(/looked back/)>=0){R(120,58,104,66,'#e8c35a');R(122,60,100,62,'#1b1840');g.save();g.beginPath();g.rect(122,60,100,62);g.clip();rabbitHeadMini(172,104);g.restore()}},
piggyback(t){beach(t,0);animals(t,[['crab',220,176],['pig',232,142]]);if(t<1.4){big(SPR.kneel,112,160,1.4);big(SPR.rabD,86,148,1.2,.5)}else carry(t,128,132,1.6);
 if(cue(/whistle went/)>=0)word('TWEEEET!',180,66,20,'#fff',.1)},
run(t){const off=t*90;beach(t,off);for(let x=-40;x<W+40;x+=24)R(mod(x-off,W+48)-24,182,12,2,'#e8e4f0');
 animals(t,[['duck',218+Math.sin(t)*8,150-bob(t,1),1],['lob',180,140-bob(t,2),.9],['pig',150+Math.sin(t*1.3)*10,166-bob(t,3),.9],['crab',196,180-bob(t,4)]]);
 carry(t,64,140,1.3,{run:true});if(mod(t,.5)<.25)word('slap',52,194,11,'#fff')},
crabs(t){const off=t*90,k=Math.min(1,t/2);beach(t,off);carry(t,124,130,1.35,{run:true});animals(t,[['crab',10+k*66,178-bob(t,1),1.3],['crab',246-k*70,178-bob(t,2),1.3,0,true]]);
 if(cue(/Nothing personal/)>=0)word('NOTHING PERSONAL',128,62,13,'#ffdc6a')},
pinch(t){beach(t,t*70);const j=mod(t,.5)<.25?3:0;carry(t,126,130+j,1.45,{run:true});animals(t,[['crab',104,178+j,1.35,.3],['crab',154,174+j,1.35,-.4]]);
 if(mod(t,1.8)<1)word('OW!',196,80,22,'#ff7a8a',.1);dmg(72,110,'-16',mod(t,2.4),'#ff6a7a')},
whip(t){beach(t,t*70);const h=carry(t,120,126,1.45,{run:true,arm:1.9+Math.sin(t*6)*.25});const k=Math.min(1,t/.9),cx=h[0]+k*16,cy=176;
 animals(t,[['crab',cx-4,cy-bob(t,1),1.1],['crab',cx+24,cy+2-bob(t,2),1.1]]);rope(h,[cx-14,cy],10);if(k>=1){for(let i=0;i<3;i++){L(cx-18,cy-5+i*5,cx+40,cy-7+i*5,'#f1ead9')}}
 if(t>.9&&t<2.4)word('THWIP',190,96,18,'#fff07a',-.1)},
drag(t){beach(t,t*110);const h=carry(t,166,128,1.45,{run:true,arm:2.5});const y=178-bob(t,3,16);animals(t,[['crab',54,y,1.1,t*6%.9],['crab',82,184-bob(t,5,14),1.1,-t*5%.8]]);rope(h,[68,y],14);
 if(mod(t,1)<.6)word('ow',44+mod(t,3)*8,140,13,'#fff');if(cue(/VICTORY/)>=0){word('VICTORY  +80 XP',128,62,17,'#ffdc6a')}},
duck(t){beach(t,t*80);carry(t,56,140,1.3,{run:true});const back=cue(/glanced over/)>=0;big(CR.duck,188,154-bob(t,1),2.1,0,back);
 if(cue(/sand into his eyes/)>=0)for(let i=0;i<60;i++){const q=mod(t*1.6+rnd(i),1);R(170-q*110,172-Math.sin(q*3.14)*(30+rnd(i+1)*40)+rnd(i+2)*8,2,2,i&1?'#d9c9a0':'#b8a478')}},
sandblind(t){beach(t,t*60);const sh=Math.sin(t*16)*3;carry(t,124,132,1.6,{run:true});big(CR.duck,142+sh,84-bob(t,2,3),1.4,sh*.06,true);
 for(let i=0;i<34;i++){const q=mod(t+rnd(i),1);R(60+rnd(i+1)*140+q*20,70+rnd(i+2)*90,2,2,'rgba(217,201,160,.8)')}
 if(mod(t,1.2)<.5)word('CHOMP',188,70,17,'#ffdc6a',.15);if(cue(/slap fight/)>=0&&mod(t,.5)<.25)word('SLAP SLAP',78,68,15,'#fff',-.1);dmg(196,120,'-15',mod(t,2.6),'#ff6a7a')},
trip(t){beach(t,0);const p=Math.min(t,2.5),k=Math.min(1,p/1.2),x=62+k*96,y=122-Math.sin(k*3.14)*40+k*20;
 if(k<1){big(CR.duck,176,154,1.8,0,true);carry(t,x,y,1.35,{rot:k*1.5})}else{g.save();shake(p-1.2,12);big(CR.duck,200,164,1.6,1.6);carry(t,150,148,1.35,{rot:1.45});g.restore();word('BOOF',128,84,32,'#fff07a',-.1)}},
flatduck(t){beach(t,0);E(168,160,54,13,'#6f6a7e');E(168,161,44,9,'#5f5a70');at(168,158,1,()=>{g.scale(1.7,.55);g.drawImage(CR.duck,-24,-30)});
 for(const[x,p]of[[150,0],[172,2]])L(x,158,x+Math.sin(t*7+p)*5,138,'#e8862a',4);carry(t,62,138,1.35);if(cue(/whole race/)>=0){word('my whole race...',174,112,13,'#fff')}},
trophy(t){voidBg(t,'#2a1440','#3c1c58');motes(t,'#ffdc6a',30,10);const k=Math.min(1,t/.6),y=-20+k*96;big(SPR.stand,128,144,1.8);
 const cup=(x,y,s)=>at(x,y,s,()=>{glow(0,0,26,'255,215,100',.6);E(0,-4,14,11,'#e8c35a');R(-14,-13,28,10,'#e8c35a');for(const d of[-1,1])E(d*17,-7,5,5,'#c79a3a');R(-3,6,6,8,'#c79a3a');R(-11,13,22,6,'#8a6420');E(5,-17,4,3,'#ffe9a8');R(-8,-18,12,4,'#ffe9a8')});
 cup(128,y+(k>=1?Math.max(0,8-(t-.6)*30):0),1.3);if(k>=1&&t<1.6)word('BONK',180,92,20,'#fff',.2);banner('PARTICIPATION TROPHY',190,'#ffdc6a',15);if(cue(/GRIT|Grit/)>=0)word('+1 GRIT',204,130,17,'#7ee08a')},
level3(t){const a=cue(/in Muscle/)>=0,c=cue(/third one moved/)>=0;statRows(t,'LEVEL 3!',[['MUSCLE',48,106,5,6,a],['GRIT',208,106,13,14,a],['NONSENSE',128,180,1,2,c]]);if(c)cat(t,214,160,.55,1,false)},
cottage(t){const off=Math.min(t*60,180);beach(t,off);cottage(350-off,140,1);animals(t,[['pig',mod(300-t*80,300)-20,178-bob(t,1),.9],['lob',mod(150-t*70,300)-20,128-bob(t,2),.8]]);
 carry(t,56,148,1.15,{run:off<180});if(cue(/summer house/)>=0){bubble(14,56,124,30,52,118);say('my summer house...',76,75,11)}},
chimney(t){beach(t,0);cottage(146,148,1.25);const kx=146+31,ky=148-98;g.save();g.translate(kx,ky);const w=Math.sin(t*11)*.35;for(const[d,r]of[[-6,w],[6,-w]]){g.save();g.translate(d,0);g.rotate(r);R(-3,-22,6,22,'#5f9a58');E(2,-23,6,3,'#47793f');g.restore()}L(0,0,Math.sin(t*5)*12,-18,'#47793f',4);g.restore();
 carry(t,54,158,1);if(mod(t,2)<1.3)word('LITTLE HELP!',132,62,13,'#fff')},
stuck(t){beach(t,0);cottage(166,148,1.25);const ax=166+31,ay=42;for(const d of[-5,5]){R(ax+d-3,ay,6,18,'#5f9a58');E(ax+d+1,ay,6,3,'#47793f')}
 const h=carry(t,58,142,1.35,{arm:-.75});rope(h,[ax,ay+8],Math.max(2,18-t*6));},
pull(t){beach(t,0);cottage(178,148,1.25);const ax=209,ay=42+Math.sin(t*9)*2;for(const d of[-5,5]){R(ax+d-3,ay,6,18,'#5f9a58')}
 const h=carry(t,66+Math.sin(t*9)*2,146,1.35,{arm:-.5,rot:-.28});L(h[0],h[1],ax,ay+8,'#f1ead9',2);word('HNNNG',62,196,13,'#fff');
 if(cue(/Great big girl/)>=0){g.save();g.translate(52,-16);R(12,52,88,62,'#e8c35a');R(14,54,84,58,'#1b1840');E(50,92,30,13,'#2a1a20');R(26,56,22,34,'#f1ead9');E(68,95,14,9,'#2a1a20');R(30,56,4,30,'#c9c0d8');g.restore();word('how large??',110,93,11,'#fff')}},
midnight(t){voidBg(t,'#120c28','#241448');const six=cue(/COUNTDOWN/)>=0&&t>2.2,p=Math.floor(t*2.4);if(!six){const s=mod(t*2.4,1);big(SPR.watch,128+(s<.2?Math.sin(t*60)*4:0),110,4.2+(s<.2?.15:0));word('BONG',p&1?64:196,70+(p%3)*40,17,'#ffdc6a')}
 else{glow(128,104,90,'255,60,90',.4);word('6',128,136,96,'#ff6a7a');word('DAYS',128,168,26,'#fff')}},
pop(t){beach(t,0);cottage(178,148,1.25);const p=Math.min(t,3.1),k=Math.min(1,p/1.1),bx=209-k*96,by=50-Math.sin(k*3.14)*26+k*108;
 for(let i=0;i<16;i++){const a=i*.4,r=Math.min(1,p/.7)*(10+rnd(i)*34);E(209+Math.cos(a)*r,52+Math.sin(a)*r*.7-p*6,7,6,'rgba(20,16,26,.7)')}
 carry(t,58,158,1.1,{rot:-1.2});big(sooty(CR.bill),bx,by,1.2,k<1?k*6.28:0);if(k<1)R(bx+2,by,1,1,'#000');
 for(let i=0;i<3;i++){const q=Math.min(1,p/1),x=209-(20+i*42)*q,y=48-Math.sin(q*3.14)*(40-i*8)+q*136;R(x,y,13,7,'#a5553f');R(x,y,13,2,'#c9806a')}if(p<.8)word('PLONK!',150,70,22,'#fff',-.1);dmg(92,120,'-14',p-1,'#ff6a7a')},
bill(t){voidBg(t,'#132a1c','#1e3c28');motes(t,'#b8f0a0',18,8);big(CR.bill,128,124,2.5);for(let i=0;i<22;i++)E(100+rnd(i)*56,90+rnd(i+1)*80,2+rnd(i+2)*2,2,'rgba(16,12,18,.6)');
 banner('NEW ALLY: BILL',192,'#7ee08a',19);if(cue(/don't do thatch/)>=0)word('NO THATCH.',212,96,13,'#fff',.1)},
harness(t){beach(t,0);carry(t,104,132,1.65,{chair:true});big(sooty(CR.bill),184,148,1.5,0,true);const q=-2.4+Math.abs(Math.sin(t*7))*.9;L(164,142,164+Math.cos(q)*20,142+Math.sin(q)*20,'#6e4424',3);R(164+Math.cos(q)*20-6,142+Math.sin(q)*20-4,12,8,'#9aa0b0');
 if(mod(t,.9)<.3&&t<4)word('TAK',206,104,13,'#fff');if(cue(/what's behind/)>=0){word('RUN.',52,66,26,'#ff7a8a')}},
caught(t){beach(t,0);R(0,0,W,H,'rgba(30,0,30,.2)');sweeper(t,190-Math.min(18,t*5),122,.95,{fork:true});big(CR.duck,86,172,1.6,Math.sin(t*3)*.08,false);L(70,166,52,158,'#d9b866',5);
 if(cue(/deeply sympathize/)>=0){bubble(72,42,118,30,166,84);say('I sympathize.',131,62,13)}},
duckeyes(t){voidBg(t,'#1a1438','#2c2058');big(CR.duck,120,128,4.6);for(let i=0;i<2;i++){const q=mod(t*.6+i*.5,1);E(166,96+q*42,3,4,'#aee3ff')}
 if(cue(/did not ask/)>=0){word('...',60,66,28,'#fff')}if(cue(/Not my problem/)>=0){word('"NOT MY PROBLEM."',128,196,15,'#ffdc6a')}},
walrus(t){beach(t,0);sweeper(t,188,118,1,{fork:true});big(CR.duck,30,178,1.2);big(SPR.rabD,72,134,1.05,0,true);big(SPR.chair,76,140,1.1,-.1);big(SPR.stand,96,148,1.4,-.04);
 if(cue(/BOSS FIGHT|between the fork/)>=0)word('THE SWEEPER',128,62,21,'#ff7a8a')},
flipper(t){beach(t,0);const p=mod(t,3),k=Math.min(1,p/.55);g.save();if(p>.45)shake(p-.45,12);sweeper(t,190,118,1,{rot:-.1*Math.sin(k*3.14)});
 const q=2.6+k*1.3,fx=150+Math.cos(q)*70,fy=116-Math.sin(q)*40+k*40;L(158,140,fx,fy,'#6a4036',18);E(fx,fy,16,11,'#6a4036');
 const d=Math.max(0,p-.45),x=104-Math.min(56,d*70);carry(t,x,158,1.15,{chair:true,rot:-Math.min(.7,d)});for(let i=0;i<8;i++)if(d>0&&d<1)R(x+10+i*8,190-rnd(i)*14*(1-d),3,3,'#d9c9a0');g.restore();
 if(p>.5&&p<1.4)word('WHAP!',108,82,28,'#fff07a',-.15);dmg(60,110,'-42',p-.6,'#ff6a7a')},
plate(t){beach(t,0);const p=mod(t,2.6);sweeper(t,194,118,.95,{});R(116,178,40,8,'#6e4429');for(const x of[122,150]){E(x,190,6,6,'#3a2216');E(x,190,2,2,'#c9a34a')}for(let i=0;i<5;i++){E(136,176-i*5,19,4,'#c9cede');E(136,175-i*5,17,3,'#f4f6fb')}
 const throwing=p<.35,h=carry(t,54,140,1.4,{chair:true,arm:throwing?2.4-p*8:-.25});
 if(p>=.35&&p<.95){const k=(p-.35)/.6,x=h[0]+k*(188-h[0]),y=h[1]-Math.sin(k*3.14)*30+k*(98-h[1]);for(let i=1;i<7;i++)E(x-i*9,y+i*2,7-i,2,`rgba(120,240,255,${.7-i*.1})`);E(x,y,13,5,'#f4f6fb');E(x,y,7,3,'#8fb0e8')}
 else if(throwing){E(h[0],h[1],13,5,'#f4f6fb');E(h[0],h[1],7,3,'#8fb0e8')}
 if(p>=.95&&p<1.8){const r=(p-.95);for(let i=0;i<14;i++){const a=i*.45;const d=r*70;P([[188+Math.cos(a)*d,98+Math.sin(a)*d+r*r*40],[188+Math.cos(a)*d+7,98+Math.sin(a)*d+r*r*40+2],[188+Math.cos(a)*d+2,98+Math.sin(a)*d+r*r*40+7]],'#f4f6fb')}word('CRASH',196,62,20,'#fff')}
 dmg(188,70,'-30',p-1,'#fff07a')},
flop(t){beach(t,0);const p=mod(t,3),air=p<.8?Math.sin(p/.8*3.14)*62:0;g.save();if(p>.8)shake(p-.8,18);
 if(p>.8){carry(t,66,164,1.15,{chair:true,rot:-1.45})}else carry(t,74,150,1.2,{chair:true});sweeper(t,172-Math.min(1,p/.8)*34,124-air,1,{rot:p<.8?-.15:0,tears:false});g.restore();
 if(p>.8&&p<1.8){for(let i=0;i<20;i++){const d=(p-.8)*120;R(130+(i-10)*d*.12,184-Math.sin(rnd(i)*3)*d*.3*(1.8-p),3,3,'#d9c9a0')}word('WHUMP',128,62,32,'#fff',.05)}
 const s=cue(/fork came down/);if(s>=0){const y=Math.min(132,30+s*400);L(18,y-44,18,y+20,'#c9cede',4);for(const d of[-6,6])L(18+d,y+20,18+d,y+38,'#c9cede',2)}dmg(70,120,'-47',p-1,'#ff6a7a')},
legs(t){beach(t,0);const p=mod(t,3.4),k=Math.min(1,Math.max(0,p-.7)/.8);sweeper(t,166+k*40,116+k*40,.95,{rot:k*1.9,tears:false});
 big(CR.bill,42-k*8,154,1.6,-.25-k*.2);rope([60,154],[150+k*30,176-k*20],p<.7?14:1);
 if(p>.9){for(let i=0;i<8;i++){const d=(p-.9)*60;E(120+rnd(i)*90+d*(rnd(i+1)-.5),170-Math.sin(Math.min(1,p-.9)*3.14)*rnd(i+2)*60,9,3,'#f4f6fb')}word('SMASH',128,66,26,'#fff',-.1)}else word('YANK!',70,96,19,'#fff07a');dmg(150,118,'-20',p-1.3,'#fff07a')},
tusk(t){beach(t,0);const p=mod(t,2.8),k=Math.min(1,p/.5);g.save();if(p>.4)shake(p-.4,14);const d=Math.max(0,p-.4);carry(t,90-Math.min(36,d*44),148,1.3,{chair:true,rot:-Math.min(.55,d*.7)});
 sweeper(t,184-Math.sin(k*3.14)*52,118,1,{rot:-.34*Math.sin(k*3.14)});g.restore();if(p>.4&&p<.9){R(0,0,W,H,`rgba(255,30,60,${(.9-p)*.7})`);for(let i=0;i<3;i++)L(58+i*11,108,92+i*11,164,'#fff',3)}dmg(56,100,'-30',p-.6,'#ff6a7a')},
book(t){voidBg(t,'#241830','#352446');motes(t,'#f1ead9',14,4);face(t,'grim',false);L(44,208,86,182,'#140d1c',20);L(44,208,86,182,'#eab391',15);
 R(70,158,116,46,'#8a5a38');R(75,161,52,39,'#f4ecd8');R(129,161,52,39,'#f4ecd8');for(let i=0;i<5;i++){R(80,167+i*7,42,2,'#8a7a64');R(134,167+i*7,42,2,'#8a7a64')}E(84,184,11,9,'#eab391');E(174,184,11,9,'#d99a76');
 if(cue(/Item seven/)>=0){word('"ITEM SEVEN."',128,208-200+52,16,'#fff')}},
reading(t){beach(t,0);const dry=cue(/Steam|quit first/)>=0;sweeper(t,180,118,1,{dry,tears:!dry});carry(t,62,142,1.4,{chair:true,arm:.15});R(96,132,22,17,'#8a5a38');R(98,134,9,13,'#f4ecd8');R(108,134,8,13,'#f4ecd8');
 for(let i=0;i<5;i++){const q=mod(t*.5+i/5,1);word(['item','saucer','cup','chipped','spoon'][i],100+q*66,128-q*76,10,`rgba(255,244,200,${1-q})`)}
 if(dry)for(let i=0;i<14;i++){const q=mod(t*.7+i/14,1);E(146+rnd(i)*70+Math.sin(q*7+i)*5,110-q*62,2+q*4,2+q*3,`rgba(240,245,255,${.55*(1-q)})`)}},
cracking(t){R(0,0,W,H,'#4a3a2a');burst(170,110,t,'#6a5236');sweeper(t,176+(mod(t,1.5)<.2?3:0),116,1.15,{dry:true,tears:false});big(SPR.stand,40,158,1.25);R(46,146,18,14,'#8a5a38');R(48,148,6,10,'#f4ecd8');R(56,148,6,10,'#f4ecd8');
 for(let i=0;i<12;i++){const q=mod(t*.6+i/12,1);R(150+rnd(i)*60,90+q*80,3,3,'#bab2aa')}
 const eleven=cue(/Item eleven/)>=0,res=cue(/Reserved/)>=0;word(res?'"RESERVED."':eleven?'item... eleven...':'"ITEM TEN."',92,64,res?22:15,res?'#fff07a':'#fff');if(mod(t,2.2)<.7)word('squeak',116,194,12,'#fff')},
feed(t){beach(t,0);sweeper(t,206,126,.9,{dry:true,rot:1.5,tears:false});const shut=cue(/shut the lid/)>=0,pull=shut?0:Math.sin(t*5)*4;carry(t,56,142,1.4,{chair:true});
 const wx=shut?84:132+pull,wy=shut?128:112;rope([64,126],[wx,wy],shut?8:1);glow(wx,wy,22,'255,200,90',.6);big(SPR.watch,wx,wy,shut?1:1.6,shut?0:.2);
 if(!shut&&mod(t,.4)<.2)P([[wx+12,wy-7],[wx+24,wy],[wx+12,wy+7]],'#fff');
 if(cue(/FEED THE WATCH/)>=0&&!shut){R(66,48,124,20,'#e8c35a');R(68,50,120,16,'#140d26');word('FEED?  +300 XP',128,63,13,'#ffdc6a')}if(shut)word('SNAP!',118,100,24,'#fff',-.1);if(cue(/patient/)>=0)word('HUNGER 25',128,62,18,'#ff9b4a')},
victory3(t){const lv=cue(/You are now Level 4/)>=0,pts=cue(/bobbing/)>=0;if(pts){const m=cue(/MUSCLE: 7/)>=0;statRows(t,'LEVEL 4!',[['MUSCLE',48,106,6,7,true],['GRIT',208,106,14,15,true],['NONSENSE',128,180,2,3,m]]);if(m)cat(t,214,160,.55,1,false);return}
 beach(t,0);sweeper(t,198,128,.95,{dry:t<1.2,tears:false});big(CR.bill,34,152,1.3);R(48,166,20,18,'#8a5a38');R(48,166,20,4,'#c9cede');
 const h=carry(t,106,140,1.55,{chair:true,arm:-.62});g.save();g.translate(h[0]+4,h[1]-2);g.rotate(1.9);R(-12,-11,24,22,'#8a5a38');R(-12,-11,24,4,'#c9cede');g.restore();
 for(let i=0;i<40;i++){const q=mod(t*1.7+rnd(i),1);R(h[0]+12+q*(182-h[0])+rnd(i+1)*14,h[1]+2-Math.sin(q*3.14)*14+q*q*20,3,4,'#aee3ff')}
 if(cue(/VICTORY/)>=0)word('VICTORY  +300 XP',128,40,17,'#ffdc6a');if(lv)word('LEVEL UP!',128,66,21,'#7ff4ff')},
napkin(t){beach(t,0);sweeper(t,178,110,.95,{tears:false});const n=Math.min(3,Math.floor(t)+1);E(118,182,66,9,'rgba(0,0,0,.25)');
 if(n>0){L(72,182,96,176,'#c9cede',4);L(66,184,74,181,'#6e4429',5)}if(n>1){P([[106,172],[132,170],[136,184],[108,186]],'#fff');R(112,176,4,3,'#c2452f')}if(n>2){R(146,170,24,15,'#3f6a9e');R(146,170,24,4,'#c9cede')}
 carry(t,30,152,1.15,{chair:true})},
loot3:t=>lootCards(t,[['knife','Oyster|Knife'],['napkin',"Walrus's|Napkin"],['comfits','Comfits|x6']]),
whistle(t){beach(t,0);big(SPR2.dodo,128,128,2.3);const k=cue(/fell over/)>=0||t>.8;animals(t,[['duck',40,178,1.1,k?1.6:0],['crab',84,188,1,k?3.14:0],['lob',212,172,1,k?-1.6:0],['pig',176,188,1,k?2.6:0],['bill',236,154,1,k?1.5:0]]);
 if(cue(/Everybody has won/)>=0)word('EVERYBODY WON!',128,62,17,'#ffdc6a');else if(t<1.4)word('TWEEEEET!',128,62,22,'#fff');if(cue(/must have prizes/)>=0)word('PRIZES!',128,196,22,'#ff9bd8')},
hungryeyes(t){beach(t,0);carry(t,128,138,1.5,{chair:true});big(SPR.box,150,160,1.5);
 animals(t,[['duck',46,164,1.3],['crab',72,188,1.1],['lob',30,118,1],['pig',208,182,1.2,0,true],['bill',222,128,1.1,0,true],['mole',196,150,1]]);
 if(cue(/I live at/)>=0){bubble(30,44,124,32,88,100);say('I live at number 14.',92,65,11)}},
sharepizza(t){beach(t,0);big(SPR.kneel,116,154,1.5);E(120,184,20,8,'#e3c496');E(120,184,6,3,'#b9363a');
 const list=[['crab',52,184,1.1],['lob',40,138,1.1],['pig',200,184,1.2,0,true],['bill',216,140,1.15,0,true],['duck',160,168,1.25,0,true]];animals(t,list);
 [[64,176],[56,130],[186,176],[200,130],[144,166]].forEach(([x,y],i)=>{if(t>i*.5){P([[x,y-6],[x+13,y-2],[x+2,y+8]],'#f4cf6a');L(x,y-6,x+13,y-2,'#c98a3a',3);R(x+3,y,3,3,'#b9363a')}});
 big(SPR.rabD,84,150,1,.2);if(cue(/leg|sat against/)>=0)word('<3',168,136,14,'#ff9bd8')},
thimble(t){voidBg(t,'#101c48','#1c2c62');motes(t,'#dcd8ff',36,12);big(SPR2.dodo,56,142,2,0);big(SPR.stand,200,142,1.7);
 const x=128,y=104+Math.sin(t*2)*4;glow(x,y,38,'200,230,255',.6);at(x,y,1.5,()=>{P([[-12,14],[-9,-10],[9,-10],[12,14]],'#c9cede');E(0,-10,9,6,'#e4e8f4');R(-13,11,26,5,'#9aa0b0');for(let i=0;i<14;i++)R(-7+(i%5)*3.5,-8+Math.floor(i/5)*5,1,1,'#6d7390');R(-6,-6,2,16,'#fff')});
 animals(t,[['crab',96,190-bob(t,1,5),.9],['pig',150,190-bob(t,2,5),.9],['duck',126,176-bob(t,3,5),.9]]);if(mod(t,.8)<.4)word('clap clap',128,62,14,'#fff')},
campfire(t){nightBeach(t);campfire(t,128,162);big(SPR.kneel,62,154,1.3);big(CR.bill,196,146,1.35,0,true);big(SPR.rabD,66,178,1,1.5);
 if(cue(/four walls/)>=0){R(92,48,76,56,'#e8c35a');R(94,50,72,52,'#140d26');P([[104,68],[130,54],[156,68]],'#8a3b4a');R(108,68,44,28,'#c9c0ae');R(124,76,12,20,'#4a2c24');R(112,74,8,8,'#f2c66a');R(140,74,8,8,'#f2c66a')}
 if(cue(/dungeon/i)>=0)word('DUNGEON',130,120,19,'#d976c9',-.06)},
gary(t){nightBeach(t);campfire(t,66,172);big(SPR.kneel,66,134,1.25);big(SPR.watch,116,142,1.6,Math.sin(t*2)*.1);
 R(140,44,100,118,'#e8c35a');R(142,46,96,114,'#2a2448');at(190,108,1,()=>{R(-22,-4,44,56,'#2f6b4a');E(0,-24,19,21,'#eab391');E(0,-38,20,11,'#c9842c');L(-10,-2,0,16,'#222',2);L(10,-2,0,16,'#222',2);R(-9,16,19,14,'#f4f4f4');
  if(cue(/snapped his fingers/)<0){E(-7,-25,2,2,'#222');E(7,-25,2,2,'#222');R(-7,-13,14,3,'#7a3b36');say('GARY',0,26,8)}else{E(0,-22,15,15,'#eab391');word('?',0,-12,26,'#fff')}});
 if(cue(/burped/)>=0)word('BURP.',112,110,17,'#ffdc6a',.1);if(cue(/HUNGER: 30/)>=0)word('HUNGER 30',76,62,17,'#ff9b4a')},
forget(t){nightBeach(t);campfire(t,200,168);big(SPR.kneel,72,148,1.7);big(SPR.rabD,150,178,1.1,1.5);
 if(cue(/write things down/)>=0){R(116,44,104,108,'#e8c35a');R(118,46,100,104,'#f4ecd8');const n=Math.floor(t*1.2);['MOM - her name','my car: hatchback','Ohio magnet','Alder Street','the Rabbit'].forEach((s,i)=>{if(n>=i)say(s,168,66+i*19,11)})}
 else if(cue(/laughed/)>=0)word('...',140,80,28,'#fff')},
smell(t){beach(t,0);R(0,0,W,H,'rgba(90,40,10,.18)');R(184,92,50,34,'#2a1a20');P([[180,92],[209,72],[238,92]],'#3a2024');R(214,62,8,20,'#2a1a20');R(192,100,9,9,mod(t,.6)<.3?'#ffae3a':'#ffd27a');R(216,100,9,9,'#ffae3a');
 for(let i=0;i<70;i++){const q=mod(t*.16+rnd(i),1),x=218-q*240+Math.sin(t+i)*6,y=64+q*70+rnd(i+1)*50*q;E(x,y,2+q*5,2+q*4,`rgba(150,92,40,${.55*(1-q*.6)})`)}
 big(SPR.stand,52,148,1.4);big(CR.bill,108,160,1.35,.25);R(96,184,26,12,'#8a5a30');
 if(cue(/sneezed/)>=0&&mod(t,1.8)<.6)word('ACHOO!',80,96,17,'#fff',-.1);if(cue(/SMASH|smashed/i)>=0&&mod(t,2.4)<.7)word('smash',210,52,14,'#fff');if(cue(/cook's still/)>=0)word('THE COOK.',122,70,20,'#ff7a8a')}
});
function rabbitHeadMini(x,y){R(x-24,y-58,11,34,'#e6e1ea');R(x+12,y-52,11,28,'#d3cdda');E(x,y-12,28,24,'#e6e1ea');E(x-11,y-16,6,6,'#b02a4e');R(x-13,y-19,3,3,'#fff');L(x+6,y-16,x+18,y-15,'#5a1f33',2);E(x,y-4,4,3,'#c96a82');for(const s of[-1,1]){L(x+s*8,y-2,x+s*34,y-6,'#fff');L(x+s*8,y+1,x+s*32,y+7,'#fff')}}
