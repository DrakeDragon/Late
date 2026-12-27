// Four animated scenes. t = seconds in scene, ev = events reached with their start times.
function rain(t,n,speed,len,col,seed){for(let i=0;i<n;i++){const y=mod(rnd(i+seed)*H+t*speed,H),x=mod(rnd(i*3+seed)*W-t*speed*.25,W);L(x,y,x-len*.25,y+len,col)}}
function city(off,base,col,win,seed,hmin,hvar,wd){for(let i=-1;i<W/wd+2;i++){const k=i+Math.floor(off/wd),x=i*wd-mod(off,wd),h=hmin+rnd(k+seed)*hvar|0;
 R(x,base-h,wd-2,h,col);if(rnd(k+seed+1)>.6){R(x+5,base-h-7,2,7,col);E(x+6,base-h-8,3,2,col)}
 for(let y=base-h+4;y<base-5;y+=7)for(let wx=x+3;wx<x+wd-6;wx+=6)if(rnd(k*31+y*7+wx-x+seed)>.66)R(wx,y,2,3,win)}}
function lamp(x){R(x,70,3,92,'#161225');R(x,68,16,3,'#161225');E(x+16,73,4,2,'#ffe9a8');
 P([[x+12,74],[x+20,74],[x+44,166],[x-12,166]],'rgba(255,214,120,.09)');glow(x+16,74,14,'255,220,130',.35)}
function street(t,off){
 sky(['#0b0a24','#141238','#221a4e','#3a2362','#5b2f6c'],130);
 for(let i=0;i<50;i++)if(rnd(i+2)+Math.sin(t*2+i)*.2>.5)R(rnd(i)*W,rnd(i+50)*60,1,1,'#cfd2ff');
 // a grin-shaped moon
 E(204,30,17,17,'#f6efc8');E(204,22,18,16,'#141238');for(let i=-12;i<=12;i+=5)R(204+i,39,1,7,'#b9a86a');
 city(off*.12,134,'#24164a','#7a5aa8',11,28,44,22);
 city(off*.35,148,'#1b1338','#ffcf6e',47,22,38,34);
 const s=mod(150-off*.7,520)-120;
 R(s,92,96,62,'#2b1c3f');R(s+4,96,88,14,'#120c20');R(s+8,116,36,26,'#f2b95a');R(s+52,116,36,26,'#f2b95a');for(const d of[25,69]){R(s+d,116,2,26,'#7c4a2c');E(s+d-9,134,5,8,'#5a2f3c')}
 for(let i=0;i<12;i++)R(s+4+i*7.5,110,7,6,i&1?'#e9d9c0':'#b9363a');
 g.font='700 10px Pixelify, monospace';g.fillStyle=(Math.sin(t*9)>-.92)?'#ff5fd2':'#6b2a5c';g.fillText('SLICE OF LIFE',s+9,106);
 R(0,150,W,14,'#3b3150');for(let i=0;i<14;i++)R(mod(i*22-off,308)-20,150,1,14,'#2a2240');R(0,163,W,3,'#665a7c');
 R(0,166,W,42,'#17121f');for(let i=0;i<7;i++)R(mod(i*48-off*1.4,336)-30,188,22,3,'#c9a84e');
 for(let i=0;i<70;i++){const y=168+rnd(i)*38,x=mod(rnd(i+9)*W-off*1.4,W);R(x+Math.sin(t*3+i),y,3+rnd(i+3)*9,1,['#3a2d5e','#4d3a6e','#2c2448','#6a4a6a'][i%4])}
 for(let i=0;i<3;i++)lamp(mod(i*140-off,420)-60)}
function car(t,x,y,moving){const b=moving?Math.round(Math.sin(t*11)):0;
 E(x,y+31,60,4,'rgba(0,0,0,.45)');put(SPR.car,x,y+b);
 for(const wx of[-36,32]){put(SPR.wheel,x+wx,y+19,moving?Math.floor(t*14)*Math.PI/4:0)}
 P([[x+56,y+4],[x+130,y-8],[x+130,y+34],[x+56,y+9]],'rgba(255,240,170,.13)');
 for(let i=0;i<4;i++){R(x+56+i*3,y+30+i*4,30-i*6,1,'rgba(255,230,150,.35)')}
 if(moving)for(let i=0;i<8;i++){const k=mod(t*2+i/8,1);R(x-48-k*30,y+28-Math.sin(k*3)*9,2,1,'#8f86b8')}}
function near(t,off){for(let i=0;i<3;i++){const x=mod(i*150-off*2.2,450)-70;R(x,188,9,20,'#0a0712');E(x+4,188,7,4,'#0a0712');R(x-30,198,70,3,'#0a0712')}}

function sc1(t,ev){const off=t*46;street(t,off);car(t,112,150,true);near(t,off);
 rain(t,90,190,5,'rgba(150,170,255,.35)',1);rain(t,35,300,10,'rgba(200,215,255,.55)',5);
 if(t>3)grin(52,40,Math.sin((t-3)*.7)*.5)}

function sc2(t,ev){const hit=ev.thump??99,k=t-hit;const off=k<0?t*46:hit*46;
 g.save();if(k>0&&k<.6)g.translate((rnd(t*90)-.5)*9*(1-k/.6),(rnd(t*91)-.5)*7*(1-k/.6));
 street(t,off);
 if(k<0){car(t,100,150,true);put(SPR.rab,mod(250-k*5,400),126,0,true)}
 else{car(t,96,150,false);
  const cx=166,cy=122;for(let i=0;i<9;i++){const a=i*.75;L(cx,cy+6,cx+Math.cos(a)*(8+rnd(i)*10),cy+6+Math.sin(a)*(6+rnd(i+1)*8),'rgba(220,235,255,.8)')}
  const fly=Math.min(1,k/.5);put((k>6&&!ev.enemydown)||ev.enemydown!==undefined?SPR.rab:SPR.rabD,200-fly*32,118-Math.sin(fly*3.14)*46,fly<1?-fly*7.5:1.35+Math.sin(t*2)*.02);
  R(178,134,1,6+Math.sin(t*3),'#e8c35a');E(178+Math.round(Math.sin(t*3)*3),143,2,2,'#e8c35a');
  if(k>2.2&&!ev.alone)put(SPR.stand,212,150,0,true);
  put(SPR.box,60+Math.min(40,k*60),Math.min(183,124+k*k*160),Math.min(k,.8)*4);
  if(k<.12){R(0,0,W,H,'#fff')}
  if(k<1.4){g.font='700 22px Pixelify, monospace';g.fillStyle='#140d1c';g.fillText('THUMP',130,70-k*8);g.fillStyle='#ffe37a';g.fillText('THUMP',128,68-k*8)}}
 near(t,off);g.restore();
 rain(t,90,190,5,'rgba(150,170,255,.35)',1);rain(t,30,300,10,'rgba(200,215,255,.5)',5)}

function walls(off,inset,col,hi,seed){for(const side of[0,1]){g.fillStyle=col;for(let y=0;y<H;y+=2){const v=y+off,w=inset+Math.sin(v*.045+seed+side*2)*9+Math.sin(v*.13+seed)*4|0;g.fillRect(side?W-w:0,y,w,2)}
 for(let i=0;i<7;i++){const y=mod(i*47+seed*13+side*23-off,H+60)-30,x=side?W-inset+4:inset-4,d=side?-1:1;L(x,y,x+d*(12+rnd(i+seed)*14),y+8+rnd(i)*10,hi,2);L(x+d*9,y+5,x+d*14,y-4,hi)}}}
function sc3(t,ev){sky(['#05030c','#0e0820','#1c0f33','#2c1545','#43205a'],H);
 glow(128,H+10,110,'255,120,170',.3);
 for(let i=0;i<40;i++){const y=mod(rnd(i)*H-t*(30+rnd(i+1)*40),H);R(rnd(i+5)*W,y,1,2+rnd(i+2)*5,'rgba(190,150,255,.35)')}
 walls(t*45,48,'#1f1234','#38204e',3);
 for(let i=0;i<6;i++){const y=mod(i*71-t*55,430)-60,x=i&1?190:44;R(x,y,30,3,'#4a2c3a');for(let b=0;b<8;b++)R(x+2+b*3,y-6-rnd(b+i)*6,2,6+rnd(b+i)*6,['#8a3b4a','#3f6a6e','#b08a3a','#5a4a8a'][(b+i)%4])}
 const items=[['chair',66,40,70,.5],['cup',186,0,95,1.9],['piano',196,190,62,-.3],['skel',62,230,76,.2],['jar',172,330,88,.8],['chair',190,300,66,-.6],['cup',80,150,100,-2],['skel',192,110,72,-.15]];
 for(const[n,x,y0,v,r]of items){const y=mod(y0-t*v,H+200)-60;put(SPR[n],x+Math.sin(t+y0)*5,y,t*r)}
 put(SPR.rab,160+Math.sin(t*1.1)*14,70+Math.sin(t*1.7)*9,t*1.3);
 put(SPR.stand,108+Math.sin(t*.9)*10,112+Math.sin(t*1.4)*7,Math.sin(t*.8)*2.2);
 put(SPR.box,132+Math.sin(t*2)*20,50+Math.cos(t*2)*8,t*3);
 walls(t*130,22,'#08050f','#160c22',9);
 for(let i=0;i<26;i++){const y=mod(rnd(i+30)*H-t*260,H);R(rnd(i+60)*W,y,1,9,'rgba(255,255,255,.22)')}
 grin(128,34,Math.max(0,Math.sin(t*.55-1.2))*.85)}

function gear(x,y,r,n,a,c){for(let i=0;i<n;i++){const q=a+i*6.283/n;R(x+Math.cos(q)*r-3,y+Math.sin(q)*r-3,6,6,c)}E(x,y,r,r,c);E(x,y,r*.6|0,r*.6|0,'#160f26');for(let i=0;i<4;i++)L(x,y,x+Math.cos(a+i*1.57)*r*.7,y+Math.sin(a+i*1.57)*r*.7,c,3);E(x,y,4,4,c)}
function shroom(x,y,s,c,t){glow(x,y-s,s*2,c,.28+Math.sin(t*2+x)*.08);R(x-s/4,y-s,s/2+1,s,'#c9bfd8');E(x,y-s,s,s*.55|0,`rgb(${c})`);E(x,y-s+2,s,1,'#2a1c3a');R(x-s*.5,y-s-s*.3,2,2,'#fff');R(x+s*.3,y-s-1,2,2,'#fff')}
function sc4(t,ev){const w=ev.watch!==undefined?t-ev.watch:-1;
 g.save();if(w>.7&&w<1.6)g.translate((rnd(t*70)-.5)*6,(rnd(t*71)-.5)*6);
 sky(['#0a0716','#140d26','#1d1335','#281a44'],H);
 const tick=Math.floor(t*2)*.13;gear(40,52,28,12,tick,'#2c2146');gear(92,34,16,9,-tick*1.7,'#372a55');gear(214,66,36,14,-tick*.8,'#2c2146');gear(170,28,13,8,tick*2,'#372a55');
 E(128,0,9,6,ev.land!==undefined&&t-ev.land>2?'#140d26':'#c8d8ff');
 for(let i=0;i<9;i++){const x=i*32+rnd(i)*14-8,sw=Math.sin(t*.4+i)*3;P([[x,0],[x+13,0],[x+8+sw,44+rnd(i+4)*56],[x+4+sw,44+rnd(i+4)*56]],i&1?'#24152e':'#1a1024')}
 E(20,150,30,56,'#21142c');E(240,146,34,62,'#21142c');
 R(188,104,30,58,'#4a2c24');E(203,104,15,12,'#4a2c24');for(let i=1;i<4;i++)R(188+i*7,98,1,64,'#321d18');E(211,134,2,2,'#e8c35a');R(186,160,34,3,'#6fb6d8');
 R(0,162,W,46,'#2a1d36');for(let y=166;y<H;y+=9)for(let x=(y&1)*8-8;x<W;x+=26)R(x,y,23,1,'#3c2a4c');
 for(let i=0;i<36;i++){const x=92+rnd(i)*84,y=164+rnd(i+1)*12;E(x,y,5,3,['#e9e4d8','#b9363a','#3f6a6e','#c9a84e'][i%4]);R(x+4,y-2,3,1,'#ddd')}
 shroom(30,166,15,'90,220,230',t);shroom(52,170,8,'255,95,210',t);shroom(231,172,18,'255,95,210',t);shroom(213,170,7,'90,220,230',t);
 E(150,170,30,4,'rgba(0,0,0,.45)');E(82,172,26,4,'rgba(0,0,0,.45)');
 const booted=ev.boot!==undefined;
 put(SPR.rabD,158,162,1.48+Math.sin(t*1.5)*.02);
 if(ev.count!==undefined&&t-ev.count>1)R(146,160,28,8,'#2f5d6b');
 put(SPR.kneel,82,144+(w>.7&&w<2?-3:0)+Math.round(Math.sin(t*2)*.6));
 if(w<0){put(SPR.watch,152,146+Math.sin(t*5));glow(152,146,13,'255,215,100',.4)}
 else if(w<.7){const k=w/.7,x=152+(82-152)*k,y=146-Math.sin(k*3.14)*44;for(let i=1;i<6;i++)E(x+i*9,y+i*2,4-i/2,4-i/2,`rgba(255,215,100,${.5-i*.08})`);put(SPR.watch,x,y,k*12)}
 else{const k=w-.7;glow(82,142,18+Math.sin(t*4)*3,'255,215,100',.55);put(SPR.watch,82,141);
  if(k<2.5)for(let i=0;i<3;i++){const r=(k*70+i*22)%120;for(let a=0;a<40;a++){const q=a*.157+k;R(82+Math.cos(q)*r,142+Math.sin(q)*r*.75,2,2,`rgba(255,220,110,${1-r/120})`)}}
  if(k<.15)R(0,0,W,H,'#fff6d0')}
 if(booted)for(let i=0;i<16;i++){const y=mod(170-t*14-i*19,150)+20;R(60+Math.sin(t+i*2)*30+i%3*8,y,2,2,'#7ff4ff')}
 if(ev.end!==undefined){const k=Math.min(1,(t-ev.end)/4);R(0,208-k*40,W,40,'rgba(90,170,230,.55)');for(let x=0;x<W;x+=8)R(x,208-k*40+Math.sin(t*3+x)*2,6,2,'#bfe6ff')}
 g.restore();
 grin(128,66,ev.ach!==undefined?.9:0)}
const SCENES=[sc1,sc2,sc3,sc4];