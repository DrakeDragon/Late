// Chapter 2: Cry Me a River
let SPR2;
function initSprites2(){SPR2={
 mouse:sprite(112,112,()=>{
  E(56,82,40,30,'#6e4a38');E(62,86,30,24,'#5b3b2e');E(52,90,20,22,'#b99a82');
  E(24,26,17,17,'#6e4a38');E(24,27,11,11,'#c77d86');E(88,26,17,17,'#5b3b2e');E(88,27,11,11,'#a8626c');
  E(56,46,30,28,'#7d5642');E(50,40,20,18,'#8d644c');
  P([[36,52],[76,52],[64,74],[48,74]],'#a98a74');E(56,58,7,5,'#d67a8a');R(53,55,3,2,'#ffd2da');
  for(const x of[42,70]){E(x,41,6,7,'#f4eee2');E(x,42,4,5,'#c22b45');R(x-1,40,2,5,'#2a0b12');R(x-2,39,2,2,'#fff')}
  L(32,29,50,35,'#2e1c16',3);L(80,29,62,35,'#2e1c16',3);
  P([[46,68],[66,68],[62,80],[50,80]],'#3a1420');R(50,68,5,9,'#f7f1dc');R(57,68,5,9,'#f7f1dc');
  for(const d of[-1,1])for(let i=0;i<3;i++)L(56+d*14,60+i*4,56+d*52,52+i*11,'#d8cfc4');
  E(30,96,9,6,'#c77d86');E(82,96,9,6,'#a8626c');
  for(let i=0;i<60;i++){const x=24+rnd(i)*64,y=62+rnd(i+90)*40;R(x,y,1,3+rnd(i+4)*4,'#4a2f24')}}),
 door:sprite(104,20,()=>{P([[10,3],[94,3],[101,15],[3,15]],'#8a5a38');R(3,15,99,3,'#5a3522');P([[20,6],[45,6],[43,12],[15,12]],'#6e4429');P([[57,6],[84,6],[89,12],[59,12]],'#6e4429');E(51,10,2,2,'#e8c35a')}),
 clock:sprite(24,60,()=>{R(4,10,16,46,'#5a3522');E(12,11,10,10,'#6e4429');E(12,12,7,7,'#f1ead9');L(12,12,12,7,'#222');L(12,12,16,13,'#222');R(8,25,8,20,'#2a1a20');E(12,40,3,3,'#e8c35a');R(2,55,20,3,'#3a2216')}),
 dodo:sprite(44,50,()=>{E(20,30,15,13,'#8a93a8');E(24,32,9,8,'#6d768c');E(28,13,9,9,'#9aa3b8');P([[33,9],[43,16],[41,23],[37,17],[31,18]],'#e8b04a');R(29,9,3,3,'#111');P([[3,24],[9,30],[3,37]],'#f1ead9');R(14,42,3,7,'#e8b04a');R(25,42,3,7,'#e8b04a');R(38,25,5,3,'#d8d8e0')})}}

function hall(t,off){
 sky(['#0c1430','#132048','#1b2f63','#27457a','#3a628e'],132);
 // far wall of locked doors, then nearer doors
 for(const[sp,w,h,y,a,b,k]of[[.2,30,44,74,'#1d2c58','#2b4070',.5],[.55,52,74,52,'#3a2450','#56356e',1]]){
  for(let i=-1;i<W/(w+18*k)+2;i++){const step=w+18*k,x=i*step-mod(off*sp,step);R(x,y,w,132-y+10,a);R(x+3,y+4,w-6,132-y,b);R(x+6,y+8,w-12,h*.35,a);R(x+6,y+h*.55,w-12,h*.3,a);E(x+w-8,y+h*.5,2*k+1,2*k+1,'#c9a34a')}}
 for(let i=0;i<3;i++){const x=mod(i*120-off*.8,360)-50,sw=Math.round(Math.sin(t*1.4+i)*4);L(x,0,x+sw,26,'#8a7a40');const cx=x+sw;glow(cx,36,24,'255,215,130',.35);
  R(cx-14,32,28,2,'#d9b85a');E(cx,28,5,5,'#d9b85a');for(const d of[-14,-7,7,14]){R(cx+d-1,27,2,5,'#f1ead9');R(cx+d-1,23+((t*8+d)&1),2,3,'#ffcf5a');R(cx+d,35,1,3+Math.abs(d)%3,'#aee3ff')}}}
function wave(t,y,amp,col,crest,sp){for(let x=0;x<W;x+=2){const v=y+Math.sin(x*.07+t*sp)*amp+Math.sin(x*.19-t*sp*1.7)*amp*.4|0;R(x,v,2,H-v,col);R(x,v,2,1,crest)}}
function sea(t,off){hall(t,off);wave(t,134,2,'#1d4a72','#5f9fc4',1.3);
 for(let i=0;i<3;i++){const x=mod(i*170+40-off*.9,480)-60;put(i===1?SPR.cup:i?SPR.chair:SPR2.clock,x,134+Math.sin(t*2+i)*3,Math.sin(t+i)*.25)}
 wave(t,150,3,'#17406a','#4f8fb8',1.8)}
function front(t,off){wave(t,180,4,'rgba(14,48,86,.93)','#79c4e0',2.4);
 for(let i=0;i<50;i++){const x=mod(rnd(i)*W-off*1.6,W),y=184+rnd(i+7)*22;R(x+Math.sin(t*3+i)*2,y,2+rnd(i+1)*8,1,'rgba(150,215,240,.4)')}}
function raft(t,x,y,swimming,punch=0){const b=Math.round(Math.sin(t*2)*2),lean=Math.sin(t*1.6)*.04;
 put(SPR.rabD,x+22,y-4+b,1.52);
 const dy=y+b+4+(swimming?Math.round(Math.sin(t*5)*3):0);if(punch>0)armR(x-30+punch*8,dy,1,.2*punch,-.35,.9*(1-punch),13+punch*3);else if(punch>=0)put(SPR.stand,x-30,dy,lean*3);
 put(SPR2.door,x,y+6+b,lean);
 for(let i=0;i<3;i++){const k=mod(t*.7+i/3,1),w=54+k*20,al=.7*(1-k);R(x-w,y+17+i,14,1,`rgba(200,235,255,${al})`);R(x+w-14,y+17+i,14,1,`rgba(200,235,255,${al})`)}}
const since=(t,ev,k)=>ev[k]===undefined?-1:t-ev[k];
function splash(x,y,k){if(k<0||k>1)return;for(let i=0;i<26;i++){const q=rnd(i)*3.14,v=18+rnd(i+1)*38;R(x+Math.cos(q)*v*k,y-Math.sin(q)*v*k*1.7+k*k*60,2,2,i&1?'#dff6ff':'#8fd0ee')}}
function dmg(x,y,txt,k,col){if(k<0||k>1.8)return;g.font='700 17px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#10081a';g.fillText(txt,x+1,y-k*18+1);g.fillStyle=col;g.fillText(txt,x,y-k*18);g.textAlign='left'}

function c2a(t,ev){const off=t*16,s=since(t,ev,'swim');sea(t,off);
 if(s<0){const rise=Math.min(30,t*4);raft(t,112,150,false);wave(t,196-rise,3,'rgba(29,74,114,.9)','#79c4e0',2)}
 else{raft(t,112,148,true);splash(70,160,mod(t,1.4))}
 front(t,off);grin(192,58,s>6?Math.max(0,Math.sin((s-6)*.8)):0)}

function c2fight(t,ev,third){const off=t*6;
 const bite=since(t,ev,'bite'),tail=since(t,ev,'tail'),punch=since(t,ev,'punch'),lunge=since(t,ev,'lunge'),kill=since(t,ev,'kill'),lid=since(t,ev,'lid'),hit=since(t,ev,'hit'),lv=since(t,ev,'level'),win=since(t,ev,'win'),shore=since(t,ev,'shore');
 const shake=[bite,tail,kill,hit].find(k=>k>=0&&k<.5);
 g.save();if(shake!==undefined)g.translate((rnd(t*80)-.5)*10*(1-shake*2),(rnd(t*81)-.5)*8*(1-shake*2));
 sea(t,off);
 const rage=ev.rage!==undefined||third;
 // mouse position: rise, lunge, fall
 const m=since(t,ev,'mouse');let mx=188,my=112,rot=Math.sin(t*1.3)*.05;
 if(!third){if(m<0)my=240;else my=112+Math.max(0,1-m*1.4)*110}
 const l=[bite,kill].find(k=>k>=0&&k<.7);
 if(l!==undefined){const a=Math.sin(Math.min(1,l/.7)*3.14);mx-=a*84;my+=a*8;rot=-a*.35}
 if(lunge>=0&&kill<0){const a=Math.min(1,lunge/.6);mx-=a*56;my-=a*30;rot=-a*.45}
 if(hit>=0){const a=Math.min(1,hit/.8);mx=188+a*24;my=112+a*40;rot=a*2.6}
 const pk=punch>=0&&punch<1?Math.sin(punch*3.14):0;mx-=pk*66;my+=pk*10;
 if(shore>=0){mx=270+shore*10}
 if(rage&&hit<0&&m>.8){glow(mx,my-10,54,'255,40,70',.22+Math.sin(t*8)*.08)}
 if(!(third===false&&m<0))put(SPR2.mouse,mx,my+Math.sin(t*2.2)*2,rot);
 if(!third&&m>=0)splash(188,152,m);
 raft(t,76+(tail>=0&&tail<.6?-Math.sin(tail*5)*14:0),150,false,pk);
 if(tail>=0&&tail<.8){const a=Math.sin(tail/.8*3.14);let px=190,py=160;for(let i=1;i<=14;i++){const k=i/14*a,nx=190-k*140,ny=160-Math.sin(k*3.14)*56;L(px,py,nx,ny,'#c77d86',Math.round(7-i*.35));px=nx;py=ny}}
 if(pk>.8){const hx=91,hy=136;for(let i=0;i<8;i++){const q=i*.785;L(hx+Math.cos(q)*5,hy+Math.sin(q)*5,hx+Math.cos(q)*13,hy+Math.sin(q)*13,'#fff07a',2)}}
 if(lid>=0&&hit<0){const k=Math.min(1,lid/1.2);if(lid>.2){E(56+k*26,118-k*20,11,4,'#e3c496');E(56+k*26,118-k*20,4,2,'#b9363a')}else put(SPR.box,56,118)}
 if(hit>=0&&hit<.35){const k=hit/.35,x=84+k*104,y=98+k*4;for(let i=1;i<7;i++)E(x-i*9,y,8-i,3,`rgba(120,240,255,${.7-i*.1})`);E(x,y,11,4,'#e3c496')}
 if(hit>=.35&&hit<.75){const r=(hit-.35)*120;for(let a=0;a<12;a++){const q=a*.524;L(188+Math.cos(q)*8,100+Math.sin(q)*8,188+Math.cos(q)*r,100+Math.sin(q)*r,'#fff7c0',2)}}
 front(t,off);
 if(shore>=0){const k=Math.min(1,shore/2.5),x=W-k*110;P([[x,176],[x+30,160],[W+4,156],[W+4,H],[x-10,H]],'#8b8798');P([[x+30,160],[W+4,156],[W+4,166],[x+34,168]],'#b7b2c2');put(SPR2.dodo,x+52,142+(Math.floor(t*4)&1));for(let i=0;i<3;i++)E(x+80+i*14,160-(Math.floor(t*5+i)&1)*3,6,7,['#a5673f','#4f8a5a','#c9a84e'][i])}
 dmg(62,104,'-38',bite,'#ff6a7a');dmg(62,104,'-38',tail,'#ff6a7a');dmg(62,104,'-12',kill,'#ff6a7a');dmg(184,70,'-12',punch,'#fff07a');dmg(188,66,'-52',hit-.35,'#fff07a');dmg(128,60,'+100 XP',win,'#7ff4ff');
 if(lv>=0){if(lv<2.5){for(let i=0;i<22;i++){const x=26+rnd(i)*56,y=170-mod(lv*60+i*17,110);R(x,y,2,6,'#ffe37a')}}}
 g.restore();
 if(kill>=0&&kill<.18)R(0,0,W,H,'#fff');
 if(since(t,ev,'steal')>=0)grin(150,56,.95)}
