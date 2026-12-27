function win4(bill){R(6,60,56,58,'#140d1c');R(9,63,50,52,'#a8743c');R(13,67,42,44,'#7a8ab8');R(13,95,42,16,'#4a6a48');if(bill)big(CR.bill,34,98,.72);R(33,67,2,44,'#a8743c');R(13,87,42,2,'#a8743c');R(5,114,58,6,'#8a5a38')}
// ---------- Chapter Four: Too Much Pepper ----------
let K4;
function initK4(){
 const frog=sprite(44,58,()=>{const gr='#6da84e';E(22,14,13,10,gr);E(14,7,6,6,gr);E(30,7,6,6,gr);E(14,7,3,3,'#fff');E(30,7,3,3,'#fff');R(13,7,3,2,'#111');R(29,7,3,2,'#111');L(13,19,31,19,'#2f5a2c',2);
  E(9,16,5,8,'#e9e4d8');E(35,16,5,8,'#e9e4d8');E(9,23,4,4,'#d8d0c0');E(35,23,4,4,'#d8d0c0');
  P([[11,24],[33,24],[37,46],[7,46]],'#3f5a9e');R(20,24,4,14,'#fff');for(let i=0;i<4;i++){R(17,28+i*5,2,2,'#e8c35a');R(25,28+i*5,2,2,'#e8c35a')}R(12,46,8,8,'#c9c2b0');R(24,46,8,8,'#c9c2b0');R(9,53,13,4,gr);R(22,53,13,4,gr)});
 const duchF=(mood='calm')=>sprite(70,78,()=>{P([[14,42],[56,42],[68,77],[2,77]],'#7a2f6a');E(35,48,20,13,'#8d3a7c');P([[14,66],[56,66],[60,77],[10,77]],'#5e2250');
  E(35,27,19,17,'#e3a888');P([[24,36],[46,36],[35,55]],'#e3a888');E(35,26,4,7,'#c9826a');E(27,21,4,3,'#fff');E(43,21,4,3,'#fff');R(27,20,2,3,'#111');R(43,20,2,3,'#111');if(mood==='angry'){L(21,13,32,19,'#4a2a20',3);L(49,13,38,19,'#4a2a20',3);E(35,40,7,4,'#5a1520');R(30,37,10,2,'#fff')}
  else if(mood==='smile'){L(22,15,32,14,'#4a2a20',2);L(48,15,38,14,'#4a2a20',2);R(25,35,3,2,'#8a2f3a');R(27,37,16,3,'#8a2f3a');R(42,35,3,2,'#8a2f3a');R(30,37,10,1,'#fff');E(20,30,4,3,'#d9806a');E(50,30,4,3,'#d9806a')}
  else if(mood==='shock'){L(22,13,32,12,'#4a2a20',2);L(48,13,38,12,'#4a2a20',2);E(35,39,4,4,'#5a1520')}
  else if(mood==='sad'){L(22,18,32,14,'#4a2a20',2);L(48,18,38,14,'#4a2a20',2);R(30,38,10,2,'#8a2f3a');R(28,39,2,2,'#8a2f3a');R(40,39,2,2,'#8a2f3a')}
  else{L(22,15,32,18,'#4a2a20',2);L(48,15,38,18,'#4a2a20',2);L(28,37,42,37,'#8a2f3a',3)}R(45,31,3,3,'#8a4a3a');
  P([[17,20],[2,0],[24,10]],'#e8d9a8');P([[53,20],[68,0],[46,10]],'#e8d9a8');R(16,8,38,7,'#8a2f5a');for(let i=0;i<6;i++)R(19+i*6,10,3,3,'#e8c35a')});
 const cook=(white,mood='angry')=>sprite(56,72,()=>{const sk=white?'#f4f2ec':'#d96a5a',dr=white?'#e4e1da':'#6a7288',ap=white?'#fbfaf6':'#d9d4c4';
  E(28,46,19,19,dr);R(13,38,30,26,ap);if(!white){R(18,48,5,4,'#8a5a30');R(33,56,6,3,'#a5403a')}R(17,63,8,7,'#3a2a2a');R(31,63,8,7,'#3a2a2a');
  L(12,34,5,50,sk,9);L(44,34,51,50,sk,9);E(5,52,5,5,sk);E(51,52,5,5,sk);
  E(28,24,14,13,sk);E(22,22,3,3,'#fff');E(34,22,3,3,'#fff');R(22,21,2,3,'#111');R(34,21,2,3,'#111');if(mood==='angry'){L(17,16,26,19,'#3a1a14',3);L(39,16,30,19,'#3a1a14',3);R(21,30,14,4,'#4a1a1a');R(23,30,10,1,'#fff')}
  else if(mood==='sad'){L(17,19,26,16,'#3a1a14',2);L(39,19,30,16,'#3a1a14',2);R(24,31,8,1,'#4a1a1a');R(22,32,2,1,'#4a1a1a');R(32,32,2,1,'#4a1a1a')}
  else if(mood==='smile'){L(18,16,26,15,'#3a1a14',2);L(38,16,30,15,'#3a1a14',2);R(21,29,2,2,'#4a1a1a');R(23,31,10,3,'#4a1a1a');R(33,29,2,2,'#4a1a1a');R(24,31,8,1,'#fff');E(17,28,3,2,'#e88a7a');E(39,28,3,2,'#e88a7a')}
  else if(mood==='shock'){L(17,15,26,14,'#3a1a14',2);L(39,15,30,14,'#3a1a14',2);E(28,32,4,4,'#4a1a1a')}
  else{L(17,17,26,17,'#3a1a14',3);L(39,17,30,17,'#3a1a14',3);R(23,31,10,2,'#4a1a1a')}
  L(28,26,26,29,'#b84a40',2);
  R(15,8,26,7,'#f4f2ec');E(20,6,8,6,'#fff');E(31,4,9,6,'#fff');E(38,8,6,5,'#fff')});
 const duch=duchF();
 const baby=sprite(26,28,()=>{P([[3,12],[23,12],[18,27],[8,27]],'#e9e2d0');E(13,11,9,9,'#f0c4a4');R(9,9,2,2,'#111');R(15,9,2,2,'#111');R(12,12,2,2,'#d9987c');E(13,16,3,2,'#7a2a30');E(8,13,2,1,'#e89a90');E(18,13,2,1,'#e89a90');E(13,3,10,4,'#fff');L(4,4,7,17,'#fff');L(22,4,19,17,'#fff')});
 const pig=sprite(38,30,()=>{E(17,18,13,9,'#f0a0a8');E(28,13,8,8,'#f4b0b6');E(34,15,4,4,'#d97a88');R(33,14,1,2,'#6a2a3a');R(36,14,1,2,'#6a2a3a');R(26,10,2,2,'#111');R(31,10,2,2,'#111');P([[22,8],[25,0],[29,7]],'#e8909a');
  for(const x of[8,13,21,25])R(x,25,3,5,'#d97a88');L(4,16,1,11,'#e8909a',2);E(26,5,7,3,'#fff');L(21,6,24,21,'#fff')});
 const cardS=sprite(30,54,()=>{R(3,2,24,36,'#f6f3ea');g.font='700 9px Atkinson, sans-serif';g.fillStyle='#1b1020';g.fillText('2',5,11);g.fillText('2',20,35);
  for(const y of[14,27]){E(15,y,2,2,'#1b1020');E(12,y+3,2,2,'#1b1020');E(18,y+3,2,2,'#1b1020');R(14,y+3,2,4,'#1b1020')}
  R(9,38,3,11,'#1b1020');R(18,38,3,11,'#1b1020');R(6,48,8,4,'#1b1020');R(17,48,8,4,'#1b1020')});
 K4F={duch:duchF,cook:m=>cook(false,m),cookW:m=>cook(true,m)};
 K4={frog,duch,cook:cook(false),cookW:cook(true),baby,pig,card:cardS};
}
function kitchen(t,{smoke=1,cheshire=false,mitts=false,wall=null,dark=false}={}){
 R(0,0,W,160,dark?'#2a1c22':'#4a3030');for(let y=10;y<160;y+=16)for(let x=-8+((y/16|0)%2)*14;x<W;x+=28)R(x,y,26,14,dark?'#332228':'#573838');
 R(14,58,66,4,'#6e4429');for(let i=0;i<4;i++){E(22+i*17,72,7,7,i&1?'#8a92a8':'#b06a3a');R(21+i*17,61,2,6,'#c9cede')}
 R(178,86,66,74,'#2a1a1c');R(172,80,78,8,'#8a6a5a');for(let i=0;i<6;i++){const q=mod(t*1.6+i/6,1);E(192+i*8,156-q*16,5*(1-q),9*(1-q),q<.5?'#ffd23a':'#e2542a')}
 glow(210,146,46,'255,140,50',.35);
 R(0,160,W,48,'#6a5a5a');for(let x=0;x<W;x+=32)R(x,160,1,48,'#4a3c40');R(0,176,W,1,'#4a3c40');R(0,160,W,3,'#8a7870');
 if(cheshire)cat(t,226,84,.6,1,true);
 if(mitts){for(const d of[0,16]){R(206+d,88,2,6,'#c9cede');P([[200+d,94],[214+d,94],[216+d,120],[198+d,120]],'#b06a3a');E(198+d,108,4,7,'#b06a3a');R(200+d,94,14,4,'#8a4a2a')}}
 if(smoke)for(let i=0;i<16*smoke;i++){const q=mod(t*.12+rnd(i),1);E(mod(rnd(i+3)*W+t*9,W+60)-30,150-q*120+Math.sin(t+i)*4,9+q*12,6+q*7,`rgba(160,120,80,${.2*(1-q*.6)})`)}}
function cauldron(t,x,y){E(x,y+20,26,5,'rgba(0,0,0,.35)');E(x,y,24,21,'#23222c');E(x,y-13,23,7,'#4a4858');E(x,y-13,18,4,'#a8803a');for(let i=0;i<5;i++){const q=mod(t*.8+i/5,1);E(x-14+i*7,y-16-q*20,2+q*4,2+q*3,`rgba(180,140,90,${.7*(1-q)})`)}}
function peppermill(x,y,k,rot=0){at(x,y,k,()=>{g.rotate(rot);R(-7,-28,14,54,'#7a4a28');E(0,-28,9,6,'#8d5a32');E(0,27,11,5,'#5a3418');R(-8,-6,16,4,'#e8c35a');E(0,-35,4,4,'#e8c35a');L(0,-34,13,-38,'#c9cede',3);E(14,-39,3,3,'#7a4a28')})}
const flat_=(x,y,r,col='#2a2a34')=>{E(x,y,r,r*.55,'#140d1c');E(x,y,r-2,r*.55-2,col);E(x-r*.2,y-r*.1,r*.45,r*.2,'#6a6a7c')};
function skilletPix(x,y,a,k=1){at(x,y,k,()=>{g.rotate(a);R(10,-3,22,6,'#3a2a22');E(0,0,14,14,'#23222c');E(0,0,10,10,'#4a4858')})}
function mitt(x,y,k=1){at(x,y,k,()=>{E(0,0,8,9,'#140d1c');E(0,0,7,8,'#b06a3a');E(-7,3,3,5,'#b06a3a');R(-6,7,12,4,'#8a4a2a')})}
// Dennis, still wearing the Rabbit, with oven mitts on
function mittman(t,x,y,a=-.3,{rot=0,colander=false,k=1.4}={}){const h=carry(t,x,y,k,{chair:true,arm:a,rot});mitt(h[0],h[1],k*.8);if(colander){const b=Math.sin(t*2);E(x+2,y-b-31*k,11*k,7*k,'#9aa0b0');for(let i=0;i<5;i++)R(x-9*k+i*5*k,y-b-32*k,2,2,'#4a4858');R(x-10*k,y-b-29*k,24*k,3,'#c9cede')}return h}
function cook_(t,x,y,k=1.6,{white=false,rot=0,mill=false}={}){const h=K4[white?'cookW':'cook'].height;E(x,y+h*k/2,24*k,5,'rgba(0,0,0,.35)');big(white?K4.cookW:K4.cook,x,y+Math.sin(t*5),k,rot);if(mill)peppermill(x-22*k,y+6*k,k*.75,-1.2)}
function pcloud(t,x0,y0,dir,n=60,a=.6){for(let i=0;i<n;i++){const q=mod(t*.9+rnd(i),1);E(x0+dir*q*150+Math.sin(t*3+i)*4,y0+(rnd(i+7)-.5)*90*q,3+q*9,3+q*7,`rgba(${130+i%3*20},${80+i%3*12},40,${a*(1-q*.5)})`)}}
function hollow(t){sky(['#1d3a3a','#3a6a52','#8a9a58','#c9a860'],150);for(let i=0;i<4;i++)E(i*80-10,156,60,34,'#3a4a3a');R(0,156,W,52,'#4a5a36');for(let i=0;i<60;i++)R(rnd(i)*W,160+rnd(i+4)*46,1,3,'#6a7a46')}
function house(t,x,y,k){const s=Math.sin(t*4)*.035;at(x,y,k,()=>{E(0,42,62,6,'rgba(0,0,0,.3)');g.scale(1+s,1-s);R(-42,-22,84,64,'#c9b498');P([[-52,-20],[-6,-62],[52,-20]],'#5a3a3a');R(16,-70,16,30,'#8a4a3a');R(-10,4,20,38,'#4a2c24');E(5,24,2,2,'#e8c35a');for(const wx of[-32,22]){E(wx+6,0,10+s*40,10-s*30,'#f2a03a');R(wx+5,-8,2,16,'#4a2c24')}});
 for(let i=0;i<7;i++){const q=mod(t*.35+i/7,1);E(x+24*k+q*34,y-72*k-q*50,5+q*13,5+q*10,`rgba(120,80,45,${.85*(1-q)})`)}}
function plateFly(x,y,a){at(x,y,1,()=>{g.rotate(a);E(0,0,11,4,'#f4f6fb');E(0,0,6,2,'#8fb0e8')})}
function hole(t){R(0,0,W,H,'#120c10');for(const[x,y,r,d]of[[30,50,40,1],[214,40,52,-1],[240,150,30,1]]){at(x,y,1,()=>{g.rotate(t*.25*d);E(0,0,r*.7,r*.7,'#a8822f');for(let i=0;i<10;i++){const q=i*.628;R(Math.cos(q)*r*.8-4,Math.sin(q)*r*.8-4,9,9,'#a8822f')}E(0,0,r*.3,r*.3,'#120c10')})}}
function roomInHole(t,fn){hole(t);g.save();g.beginPath();g.rect(14,46,228,162);g.clip();kitchen(t,{smoke:0,dark:true});fn();g.restore();R(14,44,228,3,'#e8c35a')}
function chalk(list,n,x,y){list.forEach((s,i)=>{if(i<=n){g.font='700 11px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#e9e2d0';g.fillText(s,x,y+i*15);g.textAlign='left'}})}

Object.assign(SHOTS,{
dunes(t){const off=t*30;sky(['#14343a','#2f6a55','#8a9a50','#d0a050'],140);E(208,70,15,15,'#e8f0a0');for(let i=-1;i<5;i++){E(mod(i*90-off*.4,360)-40,150,70,36,'#7a5a40')}
 P([[0,176],[256,140],[256,208],[0,208]],'#9a7a50');for(let i=0;i<60;i++){const x=mod(rnd(i)*W-t*130,W),y=50+rnd(i+1)*140;R(x,y,6+rnd(i+2)*8,1,'rgba(150,80,30,.8)')}
 big(CR.bill,190,126-bob(t,2,2),1.2,.08);carry(t,88,140,1.25,{run:true,chair:true,rot:.12});if(cue(/sneezed/)>=0&&mod(t,1.6)<.6)word('ACHOO!',130,66,18,'#fff',-.1)},
lesson(t){hollow(t);carry(t,110,128,1.8,{chair:true});if(mod(t,2)<.6&&t>.8)word('achoo',178,108,13,'#fff',.1);
 if(cue(/First you claim/)>=0&&cue(/Watch to the floor/)<0){bubble(24,54,98,30,66,98);say('CLAIM it.',73,74,13)}if(cue(/Watch to the floor/)>=0){bubble(24,34,110,30,86,82);say('Watch. Floor.',79,54,12)}},
diagram(t){voidBg(t,'#101c38','#1a2a52');motes(t,'#ffdc6a',24,8);
 [['1. CLAIM',58,0],['2. BUILD',94,/Second/],['3. FEED',130,/Third/]].forEach(([s,y,re],i)=>{if(!re||cue(re)>=0){R(63,y,130,28,'#e8c35a');R(65,y+2,126,24,'#140d26');word(s,128,y+20,17,['#7ff4ff','#7ee08a','#ff9b4a'][i])}});
 if(cue(/rooms are days/i)>=0||cue(/Rooms are days/)>=0)word('ROOMS = DAYS',128,180,18,'#ffdc6a');if(cue(/growled/)>=0){big(SPR.watch,222,170,1.6,Math.sin(t*30)*.15);word('GRRR',36,162,17,'#ff6a7a',-.15)}},
house(t){hollow(t);house(t,166,128,1.05);
 [[/A plate/,-1],[/a ladle/,-2],[/stove lid/,-3]].forEach(([re,i],n)=>{const s=cue(re);if(s<0)return;const q=Math.min(1,s*1.2),x=140-q*(38+n*30),y=120-Math.sin(q*3.14)*60+q*52;
  if(n===0)plateFly(x,y,q*9);else if(n===1){L(x,y,x+20,y-14*(1-q)-8,'#c9cede',3);E(x,y,6,5,'#9aa0b0')}else flat_(x,y,12)});
 big(SPR.kneel,36,160,.9);if(cue(/lay down/)>=0)big(CR.bill,78,186,.85,1.55);else big(CR.bill,78,154,.9)},
footman(t){hollow(t);R(120,40,136,136,'#c9b498');R(178,66,54,110,'#4a2c24');E(188,122,3,3,'#e8c35a');R(130,70,34,34,'#f2a03a');R(146,70,2,34,'#4a2c24');R(120,172,136,8,'#8a7a70');
 big(K4.frog,148,144,1.15);if(cue(/knocked/)<0||t<1.6){const h=armR(62,132,1.4,0,-.1,.5);if(mod(t,.6)<.3)word('knock',188,60,13,'#fff')}else carry(t,62,132,1.4,{chair:true});
 if(cue(/same side/)>=0){bubble(64,46,122,30,140,106);say('Same side of the door.',125,66,11)}},
footman2(t){hollow(t);R(120,40,136,136,'#c9b498');R(178,66,54,110,'#4a2c24');R(120,172,136,8,'#8a7a70');R(130,70,34,34,'#f2a03a');
 const p=mod(t,2.6),k=Math.min(1,p/.55),up=cue(/got up at once/)>=0;big(K4.frog,148,144-(up?6:0),1.15);carry(t,62,132,1.4,{chair:true});
 if(k<1)plateFly(204-k*190,112+Math.sin(k*3.14)*-20,k*11);else if(p<1.3){for(let i=0;i<9;i++){const d=(p-.55)*60;P([[14+Math.cos(i*.7)*d,112+Math.sin(i*.7)*d],[19+Math.cos(i*.7)*d,115+Math.sin(i*.7)*d],[14+Math.cos(i*.7)*d,119+Math.sin(i*.7)*d]],'#f4f6fb')}word('SMASH',46,72,17,'#fff')}
 if(cue(/I got a delivery/)>=0&&!up){bubble(20,48,92,28,56,98);say('I got a delivery.',66,66,11)}if(up){bubble(116,50,108,28,146,100);say('Go right in!',170,68,12)}},
kitchen(t){kitchen(t,{smoke:1.4});big(K4.duch,92,128,1.15);big(K4.baby,94,146+Math.sin(t*9)*2,1.1,Math.sin(t*7)*.15);cauldron(t,186,150);cook_(t,152,128,1.1);L(160,128,184+Math.sin(t*4)*10,136,'#8a5a38',3);
 if(mod(t,1.4)<.7)word('WAAAH',60,70,14,'#fff',-.12);const c=cue(/was me/);if(c>=0)cat(t,226,84,.55,Math.min(1,c),true)},
cathearth(t){kitchen(t,{smoke:.6});const g1=cue(/Teeth first/),a=cue(/rest of me|filled in/);const al=a>=0?Math.max(0,Math.min(1,(a-1.4)*.8)):0;if(al>0)cat(t,150,116,1.45,al,true);if(al<.9)grin(150,126,1.7);
 big(SPR.kneel,46,154,1.15);if(cue(/You\./)>=0&&a<0.1){}if(cue(/wonderful chapter/)>=0){bubble(20,48,104,30,104,96);say('Lovely chapter.',72,68,12)}},
duchess(t){kitchen(t,{smoke:1});const m=cue(/moral/)>=0;big(K4.duch,142,120+Math.sin(t*2)*2,1.75);big(K4.baby,144,150+Math.sin(t*(cue(/shook/)>=0?18:6))*(cue(/shook/)>=0?7:2),1.6,Math.sin(t*8)*.2);carry(t,48,132,1.4,{chair:true});
 if(m){bubble(14,38,108,40,108,86);say('And the moral',68,55,11);say('of that is...',68,69,11)}},
sneeze(t){kitchen(t,{smoke:1.4});R(28,60,60,4,'#6e4429');const s=cue(/took him off/);const p=mod(t,3),k=s>=0?Math.min(1,p/.6):0;
 carry(t,154-k*84,130+k*22,1.35,{chair:true,rot:-k*1.1});
 if(k<1)word('AH...',170,66,16,'#fff');else{if(p<1.6)word('CHOO!!',164,70,30,'#fff07a',.1);for(let i=0;i<7;i++){const q=Math.min(1,(p-.6)*1.4);flat_(30+i*12+Math.sin(i)*q*30,64+q*q*(100+rnd(i)*20),9,i&1?'#8a92a8':'#b06a3a')}dmg(86,110,'-6',p-.7,'#ff6a7a')}},
babytoss(t){kitchen(t,{smoke:.8});const th=cue(/threw the baby/),card=cue(/card slid/)>=0;big(K4.duch,70,122,1.45,th>=0?-.1:0);
 if(th<0){big(K4.baby,72,146,1.3);if(card){const s=Math.min(1,t);R(104,84-s*8,30,42,'#e8c35a');R(106,86-s*8,26,38,'#f6f3ea');at(119,102-s*8,1,()=>{E(-4,0,5,5,'#c2243a');E(4,0,5,5,'#c2243a');P([[-9,2],[9,2],[0,12]],'#c2243a')})}}
 else{const q=Math.min(.86,th*.55),x=92+q*110,y=110-Math.sin(q*3.14)*56;big(K4.baby,x,y,1.3,q*7);word('WAAAH',x,y-20,11,'#fff')}carry(t,212,134,1.3,{chair:true})},
catch(t){kitchen(t,{smoke:.6});const k=Math.min(1,t/1.1);const x=206-k*84,y=112+k*42,rot=-k*1.5;E(130,176,54,6,'rgba(0,0,0,.35)');
 g.save();g.translate(x,y);g.rotate(rot);big(SPR.chair,14,-2,1.1);big(SPR.rabD,18,-8,1);g.restore();
 // arm keeps its own length; the baby comes to the hand
 const h=armR(x,y,1.35,rot,Math.PI+.5-k*.3,.15);big(K4.baby,h[0]+(1-k)*-96+(k<1?0:-4),h[1]-4-(1-k)*46,1.3,(1-k)*5);
 if(k>=1&&t<2.6)word('GOT HIM',70,70,19,'#7ee08a',-.1);if(cue(/CLEAN CATCH|without a mark/)>=0)word('+50 XP',190,70,18,'#ffdc6a')},
hush(t){kitchen(t,{smoke:.5,dark:true});const b=Math.sin(t*5)*3;big(SPR.kneel,120,130-b*.3,2.6);big(K4.baby,142,142-b,2.2,-.25);L(108,138,146,160-b,'#140d1c',13);L(108,138,146,160-b,'#7c2b30',10);E(150,160-b,6,6,'#eab391');
 if(cue(/grumble/)<0&&mod(t,1.2)<.6)word('waaah',192,90,15,'#fff');else if(cue(/So am I/)>=0)word('<3',192,110,22,'#ff9bd8')},
noise(t){kitchen(t,{smoke:.3});cauldron(t,150,150);const turn=cue(/calming/)>=0;big(K4.cook,108,118,1.7,0,!turn);if(!turn)L(128,118,148,136,'#8a5a38',4);
 kcarry(t,42,156,1);big(K4.baby,48,152,1);if(cue(/crept back out/)<0){win4(true)}else{win4(false)}
 if(cue(/gone quiet/)>=0&&!turn)word('...',128,62,28,'#fff')},
cook(t){kitchen(t,{smoke:.7});cauldron(t,224,150);cook_(t,170,118,1.75);R(186,128,3,26,'#6e4429');P([[180,110],[198,116],[196,132],[182,130]],'#c9cede');
 big(SPR.stand,56,130,1.45);big(SPR.rabD,36,118,1.05,0,true);big(SPR.chair,40,124,1.1,-.1);big(SPR.stand,56,130,1.45);big(K4.baby,70,136,1.2);
 if(cue(/took down a skillet/)>=0)skilletPix(136,76,-2.3+Math.sin(t*6)*.12,1.2);if(t<2.4||cue(/BOSS/)>=0)word('THE COOK',100,66,21,'#ff7a8a')},
skillet(t){kitchen(t,{smoke:.5});cook_(t,208,122,1.4);const p=Math.min(t,2.5),k=Math.min(1,p/.7);g.save();if(p>.7)shake(p-.7,16);
 const d=Math.max(0,p-.7),x=88-Math.min(22,d*44);big(SPR.stand,x,130,1.45,-Math.min(.4,d*.8),true);big(K4.baby,x-22,138,1.2);big(SPR.rabD,x+22,116,1.05,d>0?.5:0);big(SPR.chair,x+16,128,1.1,.1);
 if(k<1)skilletPix(196-k*86,100+k*16,t*22);else if(p<1.5){burst(x+18,122,t,'rgba(255,240,120,.0)','255,240,120');word('CLANG!',122,70,27,'#fff07a',-.1)}g.restore();dmg(52,100,'-48',p-.75,'#ff6a7a')},
hide(t){kitchen(t,{smoke:.5,cheshire:true,mitts:true});cook_(t,190,108,1);
 R(30,124,120,16,'#8a5a38');R(30,124,120,4,'#a87048');R(36,140,8,36,'#6e4429');R(136,140,8,36,'#6e4429');R(30,140,120,24,'#5a3522');
 big(SPR.kneel,72,168,1.15);big(K4.baby,92,164,1);
 for(let i=0;i<6;i++){const q=mod(t*.9+i/6,1),x=190-q*150,y=96-Math.sin(q*3.14)*54+q*20;if(q>.85){for(let j=0;j<4;j++)R(x+j*7-10,116+rnd(i*4+j)*8,4,3,'#f4f6fb')}else plateFly(x,y,q*12+i)}},
mitts(t){kitchen(t,{smoke:.3,cheshire:true});const got=cue(/pulled them on/)>=0;
 if(!got){const sw=Math.sin(t*3)*.08;at(176,112,1,()=>{g.rotate(sw);for(const d of[-16,16]){P([[d-11,-16],[d+11,-16],[d+14,30],[d-14,30]],'#b06a3a');E(d-14*(d<0?1:-1),10,6,11,'#b06a3a');R(d-11,-16,22,7,'#8a4a2a');R(d-1,-26,2,10,'#c9cede')}});big(SPR.kneel,66,148,1.5)}
 else{carry(t,100,128,1.9,{chair:true});for(const[x,y]of[[62,118+Math.sin(t*4)*3],[138,118-Math.sin(t*4)*3]]){L(x<100?82:118,112,x,y,'#140d1c',10);L(x<100?82:118,112,x,y,'#7c2b30',7);mitt(x,y,1.7)}word('OVEN MITTS!',120,64,18,'#ffdc6a')}
 if(cue(/bread basket/)>=0){R(182,160,40,18,'#8a5a30');for(let i=0;i<5;i++)R(184+i*8,160,3,18,'#a8743c');big(K4.baby,202,156,.9)}},
catchpot(t){kitchen(t,{smoke:.3});cook_(t,200,120,1.5);const p=mod(t,3);
 const pot=(x,y,a)=>at(x,y,1,()=>{g.rotate(a);R(-14,-10,28,22,'#4a4858');E(0,-10,14,4,'#a8803a');R(-20,-5,7,4,'#8a92a8');R(13,-5,7,4,'#8a92a8')});
 const spin=p>.7&&p<1.5?(p-.7)/.8*6.28:0;mittman(t,64,126,p<.7?0:p<1.5?spin:0,{rot:p>.7&&p<1.5?Math.sin(spin)*.18:0});
 if(p<.7){const k=p/.7;pot(180-k*80,104+k*8,-k*3)}else if(p<1.5){pot(68+Math.cos(spin)*40,108+Math.sin(spin)*22,spin)}else if(p<2){const k=(p-1.5)/.5;pot(104+k*92,104-Math.sin(k*3.14)*20,k*9)}
 else if(p<2.7){for(let i=0;i<40;i++){const q=(p-2)*1.4;R(200+(rnd(i)-.5)*90*q,86+(rnd(i+1)-.3)*70*q+q*q*30,3,4,'#c9a04a')}word('SPLOOSH',176,64,19,'#fff')}dmg(220,90,'-40',p-2,'#fff07a')},
angry(t){kitchen(t,{smoke:.6});cauldron(t,40,150);const k=cue(/taking down/)>=0;cook_(t,128,118,2);
 if(k){[[46,80],[76,62],[186,64],[214,84],[198,110]].forEach(([x,y],i)=>{const w=Math.sin(t*5+i)*3;if(i===2){E(x,y+w,14,7,'#6ad0d0');P([[x+12,y+w],[x+22,y+w-8],[x+22,y+w+8]],'#6ad0d0');E(x-6,y+w-2,3,3,'#fff');R(x-7,y+w-2,1,2,'#111')}else if(i&1){R(x-14,y+w-10,28,20,'#8a92a8');g.fillStyle='#4a4858';for(let a=0;a<3;a++)for(let b=0;b<2;b++)R(x-10+a*8,y+w-6+b*8,5,5,'#4a4858')}else skilletPix(x,y+w,i+Math.sin(t*3)*.2)})}},
barrage(t){kitchen(t,{smoke:.4});cook_(t,210,122,1.35);const col=cue(/colander/)>=0;mittman(t,82,128,-.3+Math.sin(t*16)*.9,{colander:col&&cue(/settled/)>=0});mitt(116+Math.sin(t*19)*8,122+Math.cos(t*17)*16,1.1);
 for(let i=0;i<8;i++){const q=mod(t*1.1+i/8,1),x=200-q*150,y=110-Math.sin(q*3.14)*(20+rnd(i)*40)+rnd(i+1)*30;if(x>104)i&1?flat_(x,y,11,'#8a92a8'):skilletPix(x,y,q*14+i,.7);else{const d=(q-.6)*180;flat_(104+d*.4,y-d,9,'#b06a3a')}}
 if(mod(t,1.1)<.4)word(mod(t,2.2)<1.1?'BONK':'CLANG',140,66,19,'#fff07a',.12);dmg(52,100,'-30',mod(t,2.8)-.5,'#ff6a7a')},
lidtoss(t){kitchen(t,{smoke:.3});const p=mod(t,2.6);cook_(t,200,120,1.6,{rot:p>1&&p<2?.25*Math.sin((p-1)*3.14):0});const h=mittman(t,66,126,p<.45?2.6-p*6.5:-.2);
 if(p<.45)flat_(h[0],h[1],17);else if(p<1){const k=(p-.45)/.55,x=h[0]+k*(196-h[0]),y=h[1]-Math.sin(k*3.14)*22+k*(98-h[1]);for(let i=1;i<9;i++)E(x-i*10,y+i,10-i,4,`rgba(90,200,255,${.8-i*.09})`);flat_(x,y,17)}
 else if(p<1.8){burst(198,96,t,'rgba(0,0,0,0)','120,240,255');word('BWANG!',150,66,26,'#7ff4ff',-.1);for(let i=0;i<5;i++){const q=t*6+i*1.26;word('*',198+Math.cos(q)*30,80+Math.sin(q)*10,18,'#ffdc6a')}}
 if(cue(/second floor/)>=0&&p<.9){R(100,26,58,42,'#e8c35a');R(102,28,54,38,'#141a3a');R(110,36,16,30,'#3a3448');R(132,34,16,14,'#f2c66a');glow(140,40,18,'255,220,120',.7)}dmg(206,70,'-90',p-1,'#fff07a')},
mill(t){kitchen(t,{smoke:.3});const sit=cue(/reached for the mill/)<0;if(sit){cook_(t,160,142,1.5,{rot:.3});for(let i=0;i<5;i++){const q=t*4+i*1.26;word('*',160+Math.cos(q)*28,82+Math.sin(q)*9,17,'#ffdc6a')}}
 else{cook_(t,190,118,1.6);peppermill(132,126,1.35,-1.35+Math.sin(t*12)*.05);const g2=cue(/and ground/)>=0;if(g2){pcloud(t,100,116,-1,40,.55);word('GRRRRIND',160,62,17,'#ff9b4a',.08)}}
 mittman(t,44,132,-.4,{k:1.2})},
cloud(t){kitchen(t,{smoke:1});const x=92+Math.sin(t*2.2)*28;mittman(t,x,132,Math.sin(t*8)*.8,{rot:Math.sin(t*4.4)*.14,k:1.3});pcloud(t,240,120,-1,90,.6);R(0,0,W,H,'rgba(130,75,30,.34)');
 if(mod(t,1.7)<.5)word('BUMP',x+52,150,16,'#fff',.2);const s=cue(/cook was laughing/);if(s>=0){E(212,100,8,6,'#fff');E(232,100,8,6,'#fff');R(210,99,4,4,'#111');R(230,99,4,4,'#111');word('heh heh heh',180,70,13,'#fff')}dmg(x,94,'-32',mod(t,3)-.3,'#ff6a7a')},
comfits(t){R(0,0,W,H,'#4a2e18');pcloud(t,256,104,-1,60,.5);face(t,'hurt',true);
 R(76,152,104,30,'#3f6a9e');R(72,148,112,7,'#c9cede');for(let i=0;i<4;i++)E(94+i*23,148,7,6,['#8a5ad0','#c9c2b0','#ff7ab0','#ffe37a'][i]);mitt(62,170,2.6);mitt(194,170,2.6);
 if(cue(/two sweets|tipped/)>=0){const k=Math.min(1,mod(t,2)/.7);E(100+k*24,146-k*22,6,6,'#8a5ad0');E(152-k*22,146-k*22,6,6,'#c9c2b0')}if(cue(/HEALTH: 84/)>=0)word('+50 HEALTH',128,200,19,'#7ee08a')},
wipe(t){R(0,0,W,H,'#4a2e18');pcloud(t,256,104,-1,50,.45);const on=cue(/over his face/)>=0;face(t,on?'soft':'grim',false);
 if(on){const b=Math.sin(t*2)*2;P([[66,88+b],[190,82+b],[198,176+b],[60,182+b]],'#f4f2ec');P([[66,88+b],[128,130+b],[190,82+b]],'#d8d4cc');R(100,148,10,7,'#c2452f');mitt(66,178,3);mitt(192,174,3)}
 [[/debts/,'DEBTS',52,70],[/knees/,'KNEES',204,66],[/Gary\./,'GARY',196,190]].forEach(([re,s,x,y])=>{if(cue(re)>=0&&cue(/Just the pepper/)<0)word(s,x,y+Math.sin(t*3+x)*3,15,'#ffdc6a')});if(cue(/Just the pepper/)>=0)word('JUST THE PEPPER',128,200,17,'#7ff4ff')},
clear(t){const k=Math.min(1,t/.5);kitchen(t,{smoke:0});if(k<1){R(0,0,W,H,`rgba(130,75,30,${.7*(1-k)})`)}cook_(t,142,122,1.75);const y=66+Math.sin(t*9)*2;L(164,108,172,y+8,'#d96a5a',10);R(168,y-6,5,18,'#6e4429');P([[154,y-34],[182,y-30],[180,y-6],[158,y-8]],'#e4e8f4');
 big(SPR.stand,62,130,1.5);mitt(88,146,1.2);mitt(36,146,1.2);if(t<1.4)word('SWIPE',66,70,19,'#7ff4ff',-.15);if(cue(/He could\./)>=0){word('!?',128,66,30,'#fff07a')}},
cleaver(t){kitchen(t,{smoke:.2});const p=mod(t,2.8),k=Math.min(1,Math.max(0,p-.2)/.4);cook_(t,184,116,1.7);R(40,156,150,10,'#8a5a38');R(50,166,8,20,'#6e4429');R(170,166,8,20,'#6e4429');
 g.save();if(p>.6)shake(p-.6,14);mittman(t,62,118,-.15,{k:1.25});const x=170-k*56,y=54+k*96;R(x+8,y-22,6,22,'#6e4429');P([[x-18,y-2],[x+18,y],[x+16,y+18],[x-16,y+16]],'#e4e8f4');g.restore();
 if(p>.6&&p<1.2){R(0,0,W,H,`rgba(255,30,60,${(1.2-p)*.8})`);word('THUNK',128,66,27,'#fff',-.08)}if(cue(/did not care to come/)>=0)word('STUCK',150,98,14,'#ffdc6a');dmg(62,80,'-22',p-.7,'#ff6a7a')},
pigout(t){kitchen(t,{smoke:.3});R(40,100,170,12,'#8a5a38');R(48,112,8,50,'#6e4429');R(196,112,8,50,'#6e4429');
 const out=cue(/Out came/)>=0;R(70,156,54,20,'#8a5a30');for(let i=0;i<6;i++)R(73+i*9,156,3,20,'#a8743c');
 if(!out){g.save();shake(mod(t,.8),3);big(K4.baby,97,152,1.3);g.restore();if(mod(t,1.2)<.6)word('SQUEEE',128,84,18,'#ff9bd8')}else{const x=130+Math.min(34,t*22);big(K4.pig,x,160-bob(t,1,4),1.7);P([[x-44,160],[x-20,156],[x-22,174],[x-46,172]],'#e9e2d0')}
 big(SPR.kneel,34,150,1.05);if(cue(/Oh, buddy/)>=0){bubble(16,46,80,28,36,100);say('Oh, buddy.',56,64,12)}},
pigchaos(t){kitchen(t,{smoke:.3});cauldron(t,128,150);const up=cue(/She went up/)>=0||t>1.8;R(196,130,48,46,'#c9a878');R(196,130,48,6,'#a88858');say('FLOUR',220,160,11);
 const q=t*3.2,px=128+Math.cos(q)*70,py=164+Math.sin(q)*9;big(K4.pig,px,py,1.3,0,Math.sin(q)>0);
 if(!up){cook_(t,168,112,1.4,{rot:Math.sin(t*9)*.2})}else{const k=Math.min(1,(t%3)/.9),x=168+k*52,y=112-Math.sin(k*3.14)*56+k*30;big(K4.cook,x,y,1.35,k*3.14);big(K4.cook,x,y-k*4,.01);if(k>=1){for(let i=0;i<22;i++){const d=mod(t,3)-.9;E(220+(rnd(i)-.5)*90*d,132-rnd(i+1)*50*d,4+d*7,3+d*5,`rgba(255,255,255,${Math.max(0,.9-d*.6)})`)}word('PFFF!',190,66,22,'#fff')}}
 big(SPR.stand,30,134,1.15);if(cue(/ASSIST/)>=0)word('ASSIST: PIG  -60',96,64,15,'#ff9bd8')},
fan(t){kitchen(t,{smoke:.6});cook_(t,188,118,1.7,{white:true});peppermill(140,94+Math.sin(t*7)*14,1.1,-.6+Math.sin(t*7)*.7);
 const h=carry(t,66,128,1.45,{chair:true,arm:-.55});at(h[0],h[1],1,()=>{for(let i=0;i<9;i++){const q=-2.5+i*.23;L(0,0,Math.cos(q)*30,Math.sin(q)*30,i&1?'#fff':'#e4e1ea',5)}E(0,0,3,3,'#e8c35a')});
 if(cue(/go small/)>=0){bubble(14,46,100,28,40,100);say("You'll go small!",64,64,11)}},
shrink(t){kitchen(t,{smoke:.3});const n=cue(/sneezes|sneezed twice/)>=0?1:0,s=cue(/salt cellar/)>=0;const d=Math.min(1,t/2.6),k=s?.3:1.6-d*.9;const y=172-36*k;cook_(t,184,y,k,{white:true});peppermill(150,174-36*.9,.9);
 const h=mittman(t,58,128,-.3+Math.sin(t*9)*.6,{k:1.35});at(h[0],h[1],1,()=>{for(let i=0;i<9;i++){const q=-2.3+i*.23+Math.sin(t*9)*.4;L(0,0,Math.cos(q)*28,Math.sin(q)*28,i&1?'#fff':'#e4e1ea',5)}});
 pcloud(t*1.6,96,108,1,50,.5);if(mod(t,1.3)<.5)word(s?'#@!%':'ah-CHOO',190,s?120:66,s?12:18,'#fff');dmg(146,76,'-50',mod(t,3)-.6,'#fff07a')},
tiny(t){kitchen(t,{smoke:0,dark:true});big(SPR.kneel,92,126,2.6);E(180,174,18,4,'rgba(0,0,0,.4)');big(K4.cookW,180,162,.34);glow(180,160,24,'255,240,200',.35);
 if(cue(/Twelve years\?/)>=0&&cue(/not once/)<0){bubble(22,46,96,28,74,82);say('Twelve years?',70,64,12)}if(cue(/not once/)>=0&&cue(/too much pepper/)<0){bubble(140,100,104,42,180,154);say('Nobody said it',192,118,11);say('was good.',192,132,11)}
 if(cue(/too much pepper/)>=0){bubble(102,104,150,42,180,154);say('Too much pepper.',177,122,11);say('Good soup under it, though.',177,137,10)}},
givesup(t){voidBg(t,'#241830','#342244');E(128,176,66,9,'rgba(0,0,0,.45)');big(K4.cookW,128,126,1.5);for(const s of[-1,1])for(let i=0;i<5;i++){const q=mod(t*1.2+i/5+s*.1,1);R(128+s*(12+q*34),102+q*q*66,2,2,'#aee3ff')}
 if(cue(/untied/)>=0){R(184,166,26,18,'#fbfaf6');L(184,166,178,158,'#fbfaf6',2);L(210,166,216,158,'#fbfaf6',2)}if(cue(/my sister/)>=0)word("MY SISTER'S.",128,66,17,'#fff')},
victory4(t){kitchen(t,{smoke:0});R(196,64,52,112,'#4a2c24');R(200,68,44,104,'#2a1a1c');R(196,162,52,4,'#ffd27a');const x=110+Math.min(96,t*34);big(K4.cookW,x,170,.36,Math.sin(t*9)*.1);R(x+10,170,9,9,'#8a5a38');
 big(K4.frog,222,142,1,0,true);R(196,128,18,6,'#e9e4d8');big(SPR.stand,56,130,1.5);big(K4.pig,108,188,1);word('VICTORY  +350 XP',120,66,17,'#ffdc6a');if(cue(/LEVEL UP/)>=0)word('LEVEL UP!',120,92,22,'#7ff4ff')},
points4(t){const s=cue(/landed in Nonsense/)>=0;statRows(t,'LEVEL 5!',[['MUSCLE',48,106,7,8,true],['GRIT',208,106,15,16,true],['NONSENSE',128,180,3,4,s]]);cat(t,214,160,.55,1,false)},
claim(t){kitchen(t,{smoke:.2,dark:true});const down=cue(/laid the watch/)>=0;big(SPR.kneel,86,138,1.8);const wx=down?150:130,wy=down?176:128;if(down){glow(wx,wy,70,'255,215,100',.6+Math.sin(t*5)*.2);for(let i=0;i<3;i++){const q=mod(t*.8+i/3,1),w=14+q*70;L(wx-w,wy,wx,wy-w*.22,'rgba(255,220,110,'+(1-q)+')',2);L(wx,wy-w*.22,wx+w,wy,'rgba(255,220,110,'+(1-q)+')',2);L(wx+w,wy,wx,wy+w*.22,'rgba(255,220,110,'+(1-q)+')',2);L(wx,wy+w*.22,wx-w,wy,'rgba(255,220,110,'+(1-q)+')',2)}}
 L(98,126,wx,wy,'#e8c35a',2);big(SPR.watch,wx,wy,1.5,0);if(cue(/This one/)>=0){bubble(120,46,124,28,112,88);say("This one's mine.",182,64,12)}},
fold(t){hole(t);const k=Math.min(1,t/3.2);g.save();g.translate(128,120);g.rotate(k*k*7);g.scale(1-k*.82,1-k*.82);g.translate(-128,-120);kitchen(t,{smoke:0});cauldron(t,190,150);big(CR.bill,34,100,.8);g.restore();
 for(let i=0;i<3;i++){const q=mod(t*.9+i/3,1);at(128,120,1,()=>{g.rotate(t*3+i*2);L(0,110*(1-q),60*(1-q),80*(1-q),'rgba(255,220,110,.8)',3)})}glow(128,120,40+k*30,'255,215,100',.7);big(SPR.stand,128+Math.cos(t*4)*70*(1-k*.7),120+Math.sin(t*4)*42*(1-k*.7),1.1*(1-k*.6),t*5);
 if(cue(/ROOM CLAIMED/)>=0)word('ROOM CLAIMED',128,66,21,'#ffdc6a')},
inside(t){hole(t);g.save();g.beginPath();g.rect(34,66,188,120);g.clip();kitchen(t,{smoke:0,dark:true});g.restore();R(30,62,196,4,'#8a6a5a');R(30,186,196,5,'#8a6a5a');R(30,62,4,129,'#8a6a5a');R(222,62,4,129,'#8a6a5a');
 big(SPR.stand,82,142,1.2);big(SPR.rabD,66,130,.9,0,true);big(CR.bill,170,148,1.1,0,true);big(K4.pig,130,172,1);if(cue(/breathing/)>=0&&mod(t,3)<1.6)word('hhhhHHHH',128,204,15,'#ff9b4a')},
skill(t){voidBg(t,'#1a1008','#2e1c0c');pcloud(t,20,112,1,30,.5);pcloud(t,236,112,-1,30,.5);const y=106+Math.sin(t*3)*4;glow(128,y,50,'255,150,60',.6);peppermill(128,y+8,1.15,.25);word('NEW SKILL',128,62,19,'#ffdc6a');word('PEPPER CLOUD',128,170,19,'#ff9b4a');if(cue(/will wait/)>=0)word('(on the bench)',128,190,13,'#c9c0d8')},
winding(t){voidBg(t,'#120c28','#241448');const c=Math.min(8,6+Math.floor(t/.8)),done=cue(/COUNTDOWN/)>=0&&t>1.6;if(!done){big(SPR.watch,128,112,4.2+(mod(t,.8)<.15?.15:0),mod(t,.8)<.15?.08:0);word('CLICK',mod(t,1.6)<.8?60:196,74,16,'#ffdc6a');word(String(c),128,190,24,'#fff')}else{glow(128,104,90,'110,255,150',.4);word('8',128,136,96,'#7ee08a');word('DAYS',128,168,26,'#fff')}},
feeding(t){roomInHole(t,()=>{const open=cue(/square trap/)>=0;const no=cue(/put himself between/)>=0;
  if(open){R(96,166,70,26,'#0a0608');for(let i=0;i<6;i++){P([[98+i*11,166],[104+i*11,166],[101+i*11,174]],'#e9e2d0');P([[98+i*11,192],[104+i*11,192],[101+i*11,184]],'#e9e2d0')}
   for(let i=0;i<3;i++){const q=mod(t*.6+i/3,1),x=80+q*50,y=96+q*q*84;if(i===0){R(x,y-10,5,14,'#6e4429');P([[x-10,y+4],[x+14,y+4],[x+12,y+16],[x-8,y+15]],'#e4e8f4')}else if(i===1)plateFly(x,y,q*8);else peppermill(x,y,.7,q*5)}}
  big(SPR.stand,open?54:104,136,1.35);big(K4.pig,open?26:64,176,1.3);if(!open){glow(176,170,26,'255,200,90',.5);big(SPR.watch,176,164,1.6,Math.sin(t*5)*.15);if(no)word('NO.',104,76,24,'#ff7a8a')}});
 if(cue(/HUNGER: 15/)>=0)word('HUNGER 15',180,66,17,'#7ee08a')},
supper(t){roomInHole(t,()=>{cauldron(t,128,146);big(CR.bill,194,146,1.1,0,true);big(K4.pig,168,180,1.1,0,true);big(SPR.kneel,56,150,1.3);L(70,148,112+Math.sin(t*3)*10,136,'#8a5a38',3);
  big(SPR.rabD,100,178,1,.0);R(90,172,24,16,'#c9d0e0');R(96,170,12,7,'#e9e2d0');for(const[x,y]of[[100,168],[168,170],[196,168]]){E(x,y,6,3,'#c9a878');E(x,y-1,4,1,'#8a5a30')}
  if(cue(/one pinch/)>=0&&cue(/two bowls/)<0){for(let i=0;i<6;i++){const q=mod(t+i/6,1);R(116+rnd(i)*12,110+q*24,2,2,'#8a5a30')}word('one pinch',128,80,14,'#fff')}});if(cue(/very long time/)>=0)word('<3',98,66,20,'#ff9bd8')},
list(t){roomInHole(t,()=>{R(94,52,148,112,'#3a2a30');const n=cue(/everybody who was eating/)>=0?5:cue(/hatchback/)>=0?2:cue(/Alder/)>=0?1:cue(/name first/)>=0?0:-1;
  chalk(["MOM - her name",'Alder Street','hatchback','Bill   Rabbit'],n>=5?3:n,168,70);if(cue(/one for the pig/)>=0)chalk(['(the pig)'],0,168,130);if(cue(/Large Pepperoni/)>=0){R(120,122,96,13,'#3a2a30');chalk(['Large Pepperoni'],0,168,132)}
  const w=Math.sin(t*9)*3;big(SPR.stand,52,132,1.4);L(62,126,96,110+w,'#140d1c',8);L(62,126,96,110+w,'#7c2b30',5);E(96,110+w,4,4,'#eab391');R(96,106+w,7,4,'#111');big(K4.pig,76,182,1.1)})},
knock(t){roomInHole(t,()=>{R(176,70,48,94,'#4a2c24');R(180,74,40,86,'#3a221c');R(176,160,48,4,'#ffd27a');
  const s1=cue(/sideways/)>=0,up=cue(/stood itself/)>=0;if(!s1){const q=Math.min(1,t/2);R(196-q*30,161,34,2,'#f6f3ea')}else if(!up){at(160,156,1,()=>{g.scale(1,.45);g.drawImage(K4.card,-15,-27)})}else{big(K4.card,140,136-bob(t,1,2),1.35);L(114,108,114,172,'#8a92a8',3);P([[108,110],[120,110],[114,92]],'#e4e8f4')}
  if(cue(/Another one/)>=0){R(168,160,30,3,'#f6f3ea');big(K4.card,196,150,.9,.1)}big(SPR.stand,52,134,1.35);big(K4.pig,74,182,1,0,false);cauldron(t,26,150)});
 if(cue(/having both/)>=0)word("WE'LL BE HAVING BOTH.",128,66,14,'#ff7a8a')}
});
