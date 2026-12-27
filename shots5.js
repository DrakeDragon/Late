// ---------- Chapter Five: first defense of the Kitchen ----------
function soldier(t,x,y,rank,k=1,{rot=0,wet=0,hat=true,spear=true,flat=0,mad=true,tash=false,walk=0,face=true}={}){
 const hop=walk?Math.abs(Math.sin(t*9+x*.3))*4:0;g.save();g.translate(x,y-hop);g.rotate(rot);g.scale(k*(1+flat*.35),k*(1-flat*.75));
 if(!flat){R(-8,16,4,13,'#140d1c');R(4,16,4,13,'#140d1c');R(-11,28,8,4,'#140d1c');R(4,28,8,4,'#140d1c')}
 const sag=wet*5;P([[-15,-24+sag],[15,-24+wet*2],[14+wet*2,18],[-14-wet*3,18]],'#140d1c');P([[-13,-22+sag],[13,-22+wet*2],[12+wet*2,16],[-12-wet*3,16]],wet?'#d8c9a8':'#f6f3ea');
 g.fillStyle='#1b1020';g.font='700 10px Atkinson, sans-serif';g.textAlign='center';g.fillText(rank,-7,-11+sag);g.textAlign='left';E(6,9,2,2,'#1b1020');E(3,12,2,2,'#1b1020');E(9,12,2,2,'#1b1020');
 if(face){E(-4,-4,2,2,'#1b1020');E(6,-4,2,2,'#1b1020');if(mad){L(-8,-9,-2,-7,'#1b1020');L(10,-9,4,-7,'#1b1020')}R(-2,3,7,2,'#1b1020');if(tash){L(1,1,-9,wet?12:0,'#1b1020',2);L(3,1,12,wet?12:0,'#1b1020',2);if(wet)E(1,10,7,5,'rgba(27,16,32,.55)')}}
 if(hat){E(0,-25+sag,13,7,'#9aa0b0');R(-16,-24+sag,32,3,'#c9cede');R(-10,2,8,5,'#9aa0b0')}
 if(spear){L(-17,28,-17,-32,'#8a5a30',2);P([[-20,-31],[-14,-31],[-17,-43]],'#e4e8f4')}g.restore()}
function mousetrap(t,x,y,sprung){at(x,y,1.25,()=>trap_(t,0,-3,sprung))}
function billWindow(x,y){R(x-26,y-36,52,62,'#8a6a5a');R(x-23,y-33,46,56,'#0a0810');big(CR.bill,x,y,.8);R(x-28,y+22,56,6,'#8a6a5a')}
function trap_(t,x,y,sprung){R(x-44,y,88,9,'#8a5a38');R(x-44,y,88,3,'#b07c50');for(let i=0;i<5;i++)R(x-36+i*18,y+2,2,6,'#5a3522');
 for(let i=0;i<7;i++)E(x+14+i*3,y-3,3,6,'#9aa0b0');
 if(!sprung){L(x-4,y-2,x-42,y-4,'#c9cede',3);L(x-42,y-4,x-42,y-14+Math.sin(t*20),'#c9cede',3);L(x-4,y-2,x-4,y-14+Math.sin(t*20),'#c9cede',3);L(x-42,y-14,x-4,y-14,'#c9cede',3)}
 else{L(x+10,y-2,x+44,y,'#c9cede',3);L(x+10,y-6,x+46,y-4,'#c9cede',3)}}
function lid_(x,y,r){E(x,y,r+2,r+2,'#140d1c');E(x,y,r,r,'#4a4858');E(x,y,r-4,r-4,'#5e5c70');E(x-r*.3,y-r*.35,r*.3,r*.2,'#8a92a8');E(x,y,4,4,'#c79a3a')}
function ladle_(x,y,a){const ex=x+Math.cos(a)*24,ey=y+Math.sin(a)*24;L(x,y,ex,ey,'#c9cede',3);E(ex,ey,7,6,'#9aa0b0');E(ex,ey-2,5,3,'#4a4858')}
// Dennis kitted out: mitts, lid on his arm, ladle
function kit(t,x,y,k,{a=-.5,lid=true,ladle=true,knife=false,rot=0,kneel=false,tied=false}={}){const b=Math.sin(t*3);E(x,y+37*k,22*k,4,'rgba(0,0,0,.3)');let h;
 if(kneel){big(SPR.kneel,x,y+8*k,k,rot);return[x+20*k,y]}
 if(tied){big(SPR.noR,x,y-b,k,rot);if(lid)lid_(x-13*k,y+3*k-b,13*k);return[x,y]}
 h=armR(x,y-b,k,rot,a,.2);if(ladle)ladle_(h[0],h[1],a-.5);if(knife){R(h[0]-2,h[1]-14,4,14,'#e4e8f4');R(h[0]-4,h[1]-1,8,3,'#c79a3a')}mitt(h[0],h[1],k*.75);
 if(lid)lid_(x-13*k,y+3*k-b,13*k);return h}
function doorway(t,open=0){R(196,72,48,92,'#4a2c24');R(200,76,40,86,'#140a10');R(200,76,40,83-open*20,'#5a3a2a');E(234,120,2,2,'#e8c35a');R(196,161,48,3,'#ffd27a')}
function bed_(t,x,y,{rabbit=true,towel=false}={}){const o='#140d1c',br=Math.sin(t*2)*.6;
 R(x-34,y-26,9,44,o);R(x-32,y-24,5,40,'#8a5a38');R(x+27,y-10,8,28,o);R(x+29,y-8,4,24,'#8a5a38');R(x-27,y-1,56,12,o);R(x-27,y+1,56,8,'#8a5a38');
 E(x-16,y-4,14,8,o);E(x-16,y-4,12,6,'#f1ead9');
 if(rabbit){g.save();g.translate(x-12,y-12);
  for(const[ex,a]of[[-4,-.85],[5,-.35]]){g.save();g.translate(ex,-5);g.rotate(a);E(0,-11,5.5,14,o);E(0,-11,4,12.5,'#f4f1f6');E(0,-10,1.8,8,'#e79aac');g.restore()}
  E(0,0,11,10,o);E(0,0,9.5,8.5,'#f4f1f6');L(-5,-2,-1,-1,o,1.2);L(3,-1,7,-2,o,1.2);E(2,2,1.6,1.3,'#d86a84');L(2,3,2,5,o,.8);g.restore();
  P([[x-6,y-2],[x-1,y-11-br],[x+20,y-10-br],[x+29,y-1],[x+29,y+4],[x-6,y+4]],o);P([[x-4,y-2],[x,y-9-br],[x+19,y-8-br],[x+27,y-1],[x+27,y+2],[x-4,y+2]],'#9ab0d8');R(x-4,y-3,31,3,'#f1ead9');
  for(const d of[1,9]){E(x+d,y-4-br,3.6,3,o);E(x+d,y-4-br,2.6,2,'#f4f1f6')}}
 else{R(x-6,y-4,33,7,o);R(x-4,y-3,30,5,'#9ab0d8')}}
function wallWriting(){g.font='700 8px Atkinson, sans-serif';g.fillStyle='rgba(235,228,208,.8)';['MOM','Alder St','hatchback'].forEach((s,i)=>g.fillText(s,152,74+i*10))}
function soupflood(t,w=1){R(14,180,228*w,28,'rgba(168,128,58,.85)');for(let i=0;i<14;i++){const x=mod(rnd(i)*220+t*30,228*w)+14;R(x,182+rnd(i+1)*20,9,1,'#e3c48a')}for(let i=0;i<6;i++)E(30+rnd(i+3)*190*w,186+rnd(i+4)*16,4,2,i&1?'#e9e2d0':'#c2702f')}
function room5(t,fn,o={}){roomInHole(t,()=>{if(o.wall!==false)wallWriting();if(o.door!==false)doorway(t,o.open||0);fn()})}
function potNow(t,x,y,tip=0){g.save();g.translate(x,y);g.rotate(tip*1.9);E(0,0,22,19,'#23222c');E(0,-12,21,6,'#4a4858');E(0,-12,16,3,'#a8803a');g.restore()}

Object.assign(SHOTS,{
evening(t){room5(t,()=>{potNow(t,80,150);big(SPR.stand,120,138,1.35);big(K4.pig,100,184,1);const s=cue(/shoulders went up/)>=0;soldier(t,192,148-(s?Math.min(4,t*4):0),'2',1.3,{hat:false})});
 if(cue(/face cards/)>=0){bubble(108,48,130,28,190,104);say("We can't all be face cards.",173,66,10)}},
offer(t){room5(t,()=>{const s=cue(/set it on the floor/)>=0;big(SPR.kneel,88,146,1.5);soldier(t,184,148,'2',1.3,{hat:false});const bx=s?148:112,by=s?178:142;E(bx,by,15,7,'#c9d0e0');E(bx,by-3,12,3,'#a8803a');for(let i=0;i<3;i++){const q=mod(t*.7+i/3,1);E(bx-6+i*6,by-8-q*20,2+q*3,2+q*3,`rgba(240,240,255,${.6*(1-q)})`)}
  big(K4.pig,56,182,1.1);if(cue(/woke up/)>=0)word('!',56,150,24,'#fff07a')});if(cue(/pig is to be/)>=0){bubble(120,46,112,28,184,108);say('AND THE PIG.',176,64,12)}},
spear(t){room5(t,()=>{const p=mod(t,2.4),k=Math.min(1,p/.6);const hit=p>.6;g.save();if(hit)shake(p-.6,14);big(SPR.stand,104,134,1.45);L(116,152,142,176,'#140d1c',11);L(116,152,142,176,'#2c3a5a',8);R(138,174,13,7,'#e9e4d8');big(K4.pig,64,182,1.1,0,true);
  const x=216-k*44;soldier(t,x,152,'2',1.25,{hat:false,spear:false});L(x-8,156,x-36,168,'#8a5a30',3);P([[x-36,164],[x-36,172],[x-48,171]],'#e4e8f4');g.restore();if(hit&&p<1.5)word('POKE',150,120,19,'#fff07a');dmg(100,96,'-14',p-.65,'#ff6a7a')})},
knife(t){room5(t,()=>{const p=mod(t,2.6),cut=cue(/scored it/)>=0;const h=kit(t,118,132,1.45,{a:cut&&p<.8?-.9+p*1.8:-.5,lid:false,ladle:false,knife:true});soldier(t,188,148,'2',1.35,{hat:false});
  if(cut&&p>.55){L(168,146,210,146,'#c2243a',2);if(p<1.4){L(164,140,214,152,'#fff',3);word('SNIK',190,104,19,'#fff')}}big(K4.pig,62,182,1)});if(cue(/BOX CUTTER/)>=0)word('BOX CUTTER  -40',110,66,16,'#ffdc6a')},
foldcard(t){room5(t,()=>{const n=Math.min(3,Math.floor(t/.9));big(SPR.stand,128,132,1.9);const s=[1,.72,.5,.34][n],x=128,y=160,w=28*s;R(x-w,y-34*s,w*2,n&1?34*s:64*s,'#140d1c');R(x-w+2,y-34*s+2,w*2-4,n&1?34*s-4:64*s-4,'#f6f3ea');E(x,y-18*s,3*s,3*s,'#1b1020');E(x-4*s,y-13*s,3*s,3*s,'#1b1020');E(x+4*s,y-13*s,3*s,3*s,'#1b1020');
  for(const d of[-1,1]){const sx=x+d*23,hx=x+d*(w+1),hy=y-10*s,ex=x+d*44,ey=152;L(sx,126,ex,ey,'#140d1c',13);L(ex,ey,hx,hy,'#140d1c',11);L(sx,126,ex,ey,'#7c2b30',10);L(ex,ey,hx,hy,'#eab391',7);E(hx,hy,6,6,'#eab391')}},{door:false});
 if(cue(/treason/)>=0&&mod(t,1.6)<1)word('mmf! treason!',176,84,12,'#fff');if(cue(/VICTORY/)>=0)word('+150 XP',128,64,18,'#ffdc6a')},
flee(t){const half=cue(/slid half back/)>=0,out=cue(/slid out/)>=0;room5(t,()=>{big(SPR.stand,92,134,1.4);big(K4.pig,54,182,1.1);
  if(!out)soldier(t,184,150,'2',1.3,{hat:false,rot:.12,wet:.2,walk:1});else{R(half?178:206,160,34,3,'#f6f3ea');if(half){E(184,159,2,2,'#1b1020');E(191,159,2,2,'#1b1020')}}},{open:.6});if(cue(/fifty-one/i)>=0){bubble(96,48,140,30,188,148);say('51 MORE OF ME.',166,68,13)}},
map(t){voidBg(t,'#101c38','#1a2a52');motes(t,'#ffdc6a',26,8);big(SPR.watch,128,178,2.2);const k=Math.min(1,t/.9);g.save();g.translate(128,112);g.scale(k,k);const G='#ffd66a';
 for(const[a,b,c,d]of[[-70,10,0,-24],[0,-24,70,10],[70,10,0,44],[0,44,-70,10],[-70,10,-70,-26],[0,-24,0,-60],[70,10,70,-26],[-70,-26,0,-60],[0,-60,70,-26]])L(a,b,c,d,G,1.5);
 R(30,-12,16,22,'rgba(255,214,106,.35)');R(-48,-18,14,12,'rgba(120,230,255,.5)');R(-14,-4,20,14,'rgba(255,214,106,.5)');E(14,20,3,6,G);E(14,12,3,3,G);E(-22,26,6,3,'#ff9bb0');g.restore();glow(128,116,70,'255,214,106',.25);
 word('YOUR DUNGEON',128,62,17,'#ffdc6a');if(cue(/studio apartment/)>=0){bubble(30,156,110,30,90,198);say("It's a studio.",85,176,12)}},
rules(t){room5(t,()=>{big(SPR.stand,110,136,1.35);big(CR.bill,54,104,.9);R(30,74,52,4,'#8a6a5a');R(30,126,52,6,'#8a6a5a');bed_(t,56,164);
  if(cue(/by the door/)>=0){const q=mod(t,1.4)/1.4;P([[196-q*26,108],[208-q*26,98],[208-q*26,118]],'#ff6a7a');R(208-q*26,104,16,8,'#ff6a7a')}});
 word('BUILD MODE',174,64,15,'#7ee08a');if(cue(/always in the window/)>=0){bubble(14,48,100,28,54,88);say('Always in it.',64,66,11)}},
closing(t){room5(t,()=>{const walk=Math.sin(t*1.4)*30;big(SPR.stand,118+walk,136,1.35,0,Math.cos(t*1.4)<0);big(K4.pig,196,184,1);
  R(40,156,28,30,'#c9a878');R(40,156,28,5,'#a88858');potNow(t,190,152);for(let i=0;i<3;i++)lid_(84+i*5,180-i*5,11);L(150,186,176,176,'#8a5a38',4);L(150,176,174,188,'#8a5a38',4)});
 [[/Flour/,'FLOUR x1',52,64],[/Soup, one/,'SOUP x1',196,70],[/Pan lids/,'LIDS: many',60,86],[/whisker/,'WHISKER x1',192,92],[/broken chair/,'CHAIR: lots',128,64]].forEach(([re,s,x,y])=>{if(cue(re)>=0)word(s,x,y,12,'#7ff4ff')})},
coins(t){room5(t,()=>{R(20,58,54,70,'#2a1c30');R(20,58,54,3,'#8a6a5a');R(20,126,54,5,'#8a6a5a');big(CR.bill,46,100,.9);const paid=cue(/A small hand/)>=0;big(SPR.kneel,128,148,1.45);
  if(!paid)for(let i=0;i<5;i++){E(154+i*11,178,5,3,'#e8c35a');E(154+i*11,177,3,2,'#c2243a')}else{const up=Math.max(0,1-Math.abs(mod(t,3)-1));const y=140-up*44;L(68,150,68,y,'#d9a890',6);E(68,y,6,6,'#d9a890');for(const d of[-4,0,4])L(68+d,y-3,68+d,y-10,'#d9a890',2);R(84,110,24,28,'#c9a878');R(84,110,24,5,'#a88858');for(let i=0;i<3;i++)L(88+i*7,110,90+i*7,100,'#c9cede',2)}});
 if(cue(/Don't ask/)>=0){bubble(14,46,96,28,44,84);say("Don't ask.",62,64,12)}},
trap(t){room5(t,()=>{const k=Math.min(1,t/1.4);big(CR.bill,58,138,1.1);const q=-2.3+Math.abs(Math.sin(t*9))*1;if(t<3.5){L(80,132,80+Math.cos(q)*20,132+Math.sin(q)*20,'#6e4429',3);R(80+Math.cos(q)*20-6,132+Math.sin(q)*20-4,12,8,'#9aa0b0')}
  mousetrap(t,154,176,false);big(SPR.stand,110,128,1.15);if(mod(t,.7)<.25&&t<3)word('TAK',118,106,13,'#fff')});if(cue(/lot of mouse/)>=0){bubble(20,48,116,28,100,98);say("That's a lot of mouse.",78,66,11)}},
bait(t){room5(t,()=>{mousetrap(t,142,178,false);const lower=cue(/lowered it/)>=0;const y=lower?176:171;L(150,172,198,y,'#f1ead9',1);L(198,y,240,y,'#f1ead9',1);E(198,y,2,2,'#c79a3a');E(240,y,2,2,'#c79a3a');big(SPR.kneel,70,148,1.45);billWindow(214,104);
  if(Math.sin(t*6)>.6)R(214,y-1,4,2,'#fff')});if(cue(/TRAP BUILT/)>=0)word('THE BIG SNAP',128,64,20,'#ffdc6a')},
bed(t){room5(t,()=>{potNow(t,180,150);big(SPR.stand,128,134,1.35);bed_(t,66,160)});
 if(cue(/second towel/)>=0){bubble(20,48,130,30,60,124);say('A second towel... how?',85,68,11)}},
midnight5(t){const s=cue(/COUNTDOWN/)>=0&&t>3,h=cue(/HUNGER: 55/)>=0&&t>5;if(!s){voidBg(t,'#120c28','#241448');big(SPR.watch,128+(mod(t,.45)<.1?3:0),112,4.2);word('BONG',(t*2.2|0)&1?60:196,70+((t*2.2|0)%3)*40,17,'#ffdc6a')}
 else if(!h){voidBg(t,'#120c28','#3a1838');word('7',128,136,96,'#ff6a7a');word('DAYS',128,168,26,'#fff')}else{hole(t);R(52,110,152,80,'#0a0608');for(let i=0;i<9;i++){P([[58+i*16,110],[72+i*16,110],[65+i*16,132]],'#e9e2d0');P([[58+i*16,190],[72+i*16,190],[65+i*16,168]],'#e9e2d0')}glow(128,150,60,'255,80,40',.5);word('HUNGER 55',128,70,22,'#ff9b4a')}},
drums(t){const eq=cue(/pulled on the oven/)>=0;room5(t,()=>{kit(t,112,132,1.55,{a:eq?-.7:.9,lid:cue(/cauldron lid/)>=0,ladle:cue(/found the ladle/)>=0});big(K4.pig,56,182,1)},{open:Math.abs(Math.sin(t*11))*.12});
 if(cue(/POT LID SHIELD/)>=0)word('POT LID SHIELD',128,62,17,'#ffdc6a');else if(mod(t,.6)<.35)word('fffrrrip',206,66,13,'#fff')},
slipin(t){room5(t,()=>{[['3',168,0],['5',192,.5],['7',214,1],['4',178,1.5],['6',224,2]].forEach(([r,x,d])=>{if(t<d)return;const k=Math.min(1,(t-d)*2.5);k<1?R(230-k*(230-x),160,26,3,'#f6f3ea'):soldier(t,x,150+(x%3)*6,r,1.05,{mad:true})});
  if(t>2.6)soldier(t,208,136,'9',1.35,{tash:true});kit(t,62,134,1.3,{a:-.3})},{open:.5});if(cue(/mustache/)>=0)word('SERGEANT',190,64,15,'#ff7a8a')},
army(t){room5(t,()=>{['3','5','7','4','6'].forEach((r,i)=>soldier(t,132+i*19,152+(i&1)*12,r,.95,{walk:cue(/did not watch/)>=0}));soldier(t,216,118,'9',1.2,{tash:true});mousetrap(t,148,184,false);kit(t,58,134,1.35,{a:-.3})},{open:.5});
 if(cue(/Surrender/)>=0&&cue(/Watch your step/)<0){bubble(132,46,104,28,214,86);say('SURRENDER!',184,64,12)}if(cue(/Watch your step/)>=0){bubble(20,48,116,28,62,90);say('Watch your step.',78,66,11)}if(t<2.2&&cue(/Watch your step/)<0)word('CLUB PATROL',128,64,19,'#ff7a8a')},
snap(t){room5(t,()=>{const go=t>.7;g.save();if(go)shake(t-.7,18);mousetrap(t,142,178,go);if(!go)['3','5','4','6'].forEach((r,i)=>soldier(t,196-t*50+i*14,148,r,.95,{walk:1}));
  else['3','5','4','6'].forEach((r,i)=>soldier(t,128+i*22,173,r,1,{flat:1,hat:false,spear:false,face:true}));kit(t,56,134,1.3,{a:-.6});soldier(t,222,136,'9',1.2,{tash:true});g.restore()});
 if(t>.7&&t<2.4){word('SNAP!!',128,92,36,'#fff07a',-.08)}if(t>1.2)word('-120',176,66,20,'#fff07a')},
level6(t){const s=cue(/slapped Muscle/)>=0;statRows(t,'LEVEL 6!',[['MUSCLE',48,106,8,9,s],['GRIT',208,106,16,17,s],['NONSENSE',128,180,4,5,s]]);for(let i=0;i<3;i++){const q=mod(t*1.1+i/3,1),x=250-q*270,y=84+i*44;L(x,y,x+26,y-2,'#8a5a30',2);P([[x,y-4],[x,y+4],[x-10,y+1]],'#e4e8f4')}},
volley(t){room5(t,()=>{mousetrap(t,142,178,true);soldier(t,222,134,'9',1.2,{tash:true,spear:false});soldier(t,206,162,'7',1.05,{spear:false});const p=mod(t,2.4),n=p<.8?0:p<1.6?1:2,q=(p%.8)/.8;kit(t,70,132,1.45,{a:-.9,lid:true});
  const tx=n<2?54:76,ty=n<2?140:116;const x=200+(tx-200)*q,y=130+(ty-130)*q-Math.sin(q*3.14)*(n<2?14:42);L(x,y,x+24,y-4,'#8a5a30',3);P([[x,y-4],[x,y+4],[x-11,y+1]],'#e4e8f4');
  if(n<2&&q>.86)word('TANK',64,100,18,'#fff');if(n===2&&q>.86){L(76,116,104,108,'#8a5a30',3);dmg(84,90,'-40',.1,'#ff6a7a')}})},
hurt(t){room5(t,()=>{mousetrap(t,150,180,true);const k=Math.min(1,t/1.4);[0,1,2,3].forEach(i=>{const x=226-k*(i===3?190:90+i*14),y=150-Math.sin(k*3.14)*(34+i*6)+i*5;soldier(t,x,y,['8','4','2','6'][i],1,{rot:k<1?-.3:0,walk:k>=1})});
  kit(t,86,130,1.45,{a:-.3+Math.sin(t*12)*1});soldier(t,224,130,'9',1.15,{tash:true})},{open:.7});if(mod(t,.9)<.4)word('THWACK',130,94,16,'#fff',.1);dmg(60,96,'-38',mod(t,2.8)-1.4,'#ff6a7a');if(cue(/deck one card/)>=0)word('TOO MANY',128,64,19,'#ff7a8a')},
soup(t){const kick=cue(/kicked the cauldron/)>=0;room5(t,()=>{[0,1,2].forEach(i=>soldier(t,176+i*24,150+(i&1)*10,['8','4','9'][i],1,{tash:i===2,walk:!kick}));const k=kick?Math.min(1,t*1.4):0;kit(t,66,130,1.4,{a:-.2});potNow(t,122+k*16,156+k*10,k);
  if(kick){L(80,160,104+Math.sin(Math.min(1,t*3)*3.14)*14,168,'#140d1c',11);L(80,160,104+Math.sin(Math.min(1,t*3)*3.14)*14,168,'#2c3a5a',8);soupflood(t,.55+k*.45)}});
 if(cue(/I'm sorry/)>=0&&!kick){bubble(20,48,124,28,70,92);say("I'm sorry, soup.",82,66,12)}if(kick&&t<2)word('SPLOOSH',140,96,24,'#fff')},
soggy(t){room5(t,()=>{const k=Math.min(1,t/1.8);mousetrap(t,142,170,true);[['8',116],['4',150],['6',184],['9',218]].forEach(([r,x],i)=>soldier(t,x,154+Math.sin(t*3+i)*2+k*10,r,1.15,{wet:k,tash:r==='9',hat:true,spear:false,rot:Math.sin(t*2+i*2)*.28*k}));kit(t,54,128,1.3,{a:-.8,ladle:true});soupflood(t)});
 if(cue(/SOGGY/)>=0)word('SOGGY  -40',128,64,21,'#7ff4ff')},
sevenspear(t){const th=cue(/aimed it past/)>=0,lean=cue(/leaned his whole/)>=0;room5(t,()=>{bed_(t,56,160);L(206,190,206,128,'#6e4429',7);const p=Math.min(1,Math.max(0,t-.4)*1.2);soldier(t,200,116,'7',1.15,{spear:!lean});
  const x=lean?102:142;big(SPR.stand,x,134,1.45,lean?-.22:0);if(th){const sx=lean?x+16:196-p*40,sy=lean?122:112+p*10;L(sx,sy,sx+30,sy-10,'#8a5a30',3);P([[sx-1,sy-4],[sx+2,sy+4],[sx-11,sy+4]],'#e4e8f4')}soupflood(t)});if(lean){word('THUD',128,66,22,'#ff7a8a');dmg(140,92,'-55',mod(t,3)-.3,'#ff6a7a')}},
candy(t){room5(t,()=>{bed_(t,58,158);big(SPR.kneel,142,142,1.9);L(160,126,206,104,'#8a5a30',4);P([[160,122],[160,130],[150,128]],'#e4e8f4');const s=cue(/Two sweets/)>=0;if(s){E(124,112+Math.sin(t*4)*2,5,5,'#ff7ab0');E(138,118+Math.sin(t*4+2)*2,5,5,'#8a7a60')}soupflood(t)});
 if(cue(/great fool/)>=0&&!(cue(/Hand me/)>=0)){bubble(14,48,108,28,56,120);say('A great fool.',68,66,12)}if(cue(/HEALTH: 87/)>=0)word('+50 HEALTH',128,66,19,'#7ee08a')},
pigrun(t){room5(t,()=>{soupflood(t);const k=Math.min(1,t/1.3),px=20+k*190;const fell=k>.82;L(fell?196:204,190,fell?232:204,fell?186:134,'#6e4429',7);soldier(t,fell?182:200,fell?172:122,'7',1.1,{rot:fell?-1.3:0,wet:fell?.8:0,spear:false});big(K4.pig,px,178-bob(t,1,5),1.4);for(let i=0;i<8;i++)R(px-30-i*8,184-rnd(i)*14*Math.abs(Math.sin(t*9+i)),3,3,'#c9a04a');big(SPR.kneel,56,146,1.3);soldier(t,230,146,'9',1.1,{tash:true,wet:.6})});
 if(cue(/ASSIST/)>=0)word('ASSIST: PIG  -10',128,64,17,'#ff9bd8')},
duel(t){room5(t,()=>{soupflood(t);const up=cue(/came up off the knee/)>=0||cue(/My room/)>=0;if(up)kit(t,74,130,1.5,{a:-.2,ladle:false});else{big(SPR.kneel,74,148,1.5);lid_(96,160,16)}soldier(t,188,146,'9',1.6,{tash:true,wet:.8,hat:true,rot:.08+Math.sin(t*2)*.05})});
 if(cue(/One man/)>=0&&cue(/My room/)<0){bubble(120,46,112,28,184,88);say('One man. One room.',176,64,10)}if(cue(/My room/)>=0){bubble(20,46,90,30,74,86);say('MY room.',65,66,14)}},
lidtoss5(t){const p=mod(t,2.8);room5(t,()=>{soupflood(t);const h=kit(t,68,128,1.45,{a:p<.4?2.6-p*7:-.1,lid:false,ladle:false});const hit=p>1.05;soldier(t,188,148,'9',1.5,{tash:true,wet:.8,hat:!hit,spear:!hit,rot:hit?.3:0});
  if(p<.4)lid_(h[0],h[1],15);else if(p<1.05){const k=(p-.4)/.65,x=h[0]+k*(188-h[0]),y=h[1]+k*(106-h[1]);for(let i=1;i<8;i++)E(x-i*10,y+i*2,10-i,4,`rgba(90,200,255,${.8-i*.1})`);lid_(x,y,15)}
  else if(p<1.9){const k=(p-1.05)/.85;E(188+k*30,106-k*30,12,7,'#9aa0b0');const x=226-k*170,y=96-Math.sin(k*3.14)*40;for(let i=1;i<6;i++)E(x+i*10,y+i,9-i,3,`rgba(90,200,255,${.7-i*.1})`);lid_(x,y,14)}});
 if(p>1.05&&p<1.8)word('CLANG!',170,70,26,'#7ff4ff',.08);if(cue(/part Dennis's hair/)>=0&&p>1.9)word('whew',76,68,13,'#fff')},
victory5(t){const lv=cue(/LEVEL UP/)>=0;room5(t,()=>{soupflood(t);soldier(t,180,176,'9',1.4,{tash:true,wet:1,spear:false,hat:false,rot:.25});[0,1,2,3].forEach(i=>soldier(t,48+i*26,188+(i&1)*6,['3','5','4','6'][i],.9,{flat:1,hat:false,spear:false,face:false,wet:1}));kit(t,84,150,1.35,{a:-1.2,lid:false});big(K4.pig,222,188,1)});
 word('VICTORY  +600 XP',128,66,18,'#ffdc6a');if(lv)word('LEVEL UP!',128,92,22,'#7ff4ff')},
points5(t){const s=cue(/hand flat/)>=0;statRows(t,'LEVEL 7!',[['MUSCLE',48,106,9,10,true],['GRIT',208,106,17,18,true],['NONSENSE',128,180,5,6,s]]);cat(t,214,160,.55,1,false)},
heap(t){const open=cue(/trap opened/)>=0;room5(t,()=>{const slide=open?Math.min(40,t*16):0;R(34+slide,176,70,24,open?'#0a0608':'#5a4a4a');if(open)for(let i=0;i<6;i++)P([[36+slide+i*11,176],[46+slide+i*11,176],[41+slide+i*11,186]],'#e9e2d0');
  ['3','5','4','9','6','8'].forEach((r,i)=>soldier(t,140+i*15+(open?Math.sin(t*20+i)*2:0),172+(i%3)*9,r,.85,{wet:1,rot:i*1.1-2,spear:false,hat:false,tash:r==='9'}));for(let i=0;i<5;i++){E(208+rnd(i)*28,180+i*3,10,6,'#9aa0b0')}big(SPR.stand,80,122,1.2)},{door:false});
 if(cue(/began, in very small/)>=0||cue(/scream/)>=0)word('eeeek',190,140,13,'#fff');if(cue(/FEED THE WATCH/)>=0){R(56,48,144,22,'#e8c35a');R(58,50,140,18,'#140d26');word('FEED CARDS? y / n',128,64,12,'#ffdc6a')}},
refuse5(t){const no=cue(/planted his/)>=0;room5(t,()=>{R(58,178,62,22,'#0a0608');for(let i=0;i<5;i++)P([[60+i*12,178],[70+i*12,178],[65+i*12,188]],'#e9e2d0');['3','4','9'].forEach((r,i)=>soldier(t,180+i*22,172,r,.85,{wet:1,spear:false,hat:false,rot:i-1,tash:r==='9'}));
  big(SPR.stand,no?138:110,146,1.5);if(no){L(134,174,118,192,'#140d1c',15);L(118,192,118,198,'#140d1c',13);L(134,174,118,192,'#2c3a5a',11);L(118,192,118,198,'#2c3a5a',9);R(104,197,24,9,'#e9e4d8');R(104,203,24,3,'#9aa0b0')}},{door:false});if(cue(/Tin,/)>=0){bubble(96,44,90,32,134,88);say('TIN.',141,66,17)}if(cue(/nothing that talks/)>=0)word('NOTHING THAT TALKS',128,90,13,'#7ee08a')},
armor(t){room5(t,()=>{R(130,170,78,28,'#0a0608');const ch=Math.abs(Math.sin(t*7))*6;for(let i=0;i<6;i++){P([[132+i*13,170+ch],[143+i*13,170+ch],[137+i*13,182+ch]],'#e9e2d0');P([[132+i*13,198-ch],[143+i*13,198-ch],[137+i*13,186-ch]],'#e9e2d0')}
  const h=kit(t,86,134,1.45,{a:-.2,lid:false,ladle:false});const q=mod(t*.9,1),x=h[0]+q*(170-h[0]),y=h[1]-Math.sin(q*3.14)*30+q*(182-h[1]);const n=(t*.9|0)%3;if(n===0){E(x,y,11,6,'#9aa0b0');R(x-13,y,26,3,'#c9cede')}else if(n===1){R(x-9,y-8,18,15,'#9aa0b0')}else{L(x-14,y+8,x+14,y-8,'#8a5a30',3);P([[x+12,y-11],[x+17,y-6],[x+22,y-15]],'#e4e8f4')}
  for(let i=0;i<4;i++)E(36+i*9,182-(i&1)*5,9,6,'#9aa0b0')},{door:false});if(cue(/HUNGER: 35/)>=0)word('HUNGER 35',180,66,17,'#7ee08a');else if(mod(t,1.1)<.5)word('CRUNCH',180,150,13,'#fff')},
hang(t){room5(t,()=>{L(18,92,238,100,'#f1ead9',1);const r=['3','5','7','4','6','8','2','10','J','9'].slice(0,10);['3','5','7','4','6','8','4','5','6','9'].forEach((v,i)=>{const x=30+i*21.5,y=114+i*.8;soldier(t,x,y,v,.62,{rot:Math.sin(t*1.5+i)*.07+(i===9?Math.PI:0),wet:.7,spear:false,hat:false,mad:false,tash:i===9});R(x-2,y-24,4,8,'#a8743c');const q=mod(t*.8+rnd(i),1);R(x+rnd(i+2)*12-6,y+16+q*44,2,3,'#c9a04a')});potNow(t,180,158);big(SPR.stand,86,148,1.2)},{door:false});
 if(cue(/sparing us/)>=0&&cue(/walk out/)<0){bubble(130,46,100,28,222,96);say("You're sparing us.",180,64,10)}if(cue(/soup was good/)>=0){bubble(20,48,140,28,84,116);say('Tell her the soup was good.',90,66,10)}},
report(t){const gone=cue(/under the door he went/)>=0;room5(t,()=>{bed_(t,56,160);big(SPR.stand,120,136,1.35);big(K4.pig,96,186,1);if(!gone)soldier(t,192,154,'9',1.3,{wet:.25,tash:true,hat:false,spear:false});else R(204,160,30,3,'#e8dcc0')},{open:.6});
 if(cue(/table when you/)>=0&&!gone){R(84,44,148,44,'#e8c35a');R(86,46,144,40,'#2a0a18');say('',0,0);word('"a place at her table"',158,64,11,'#ff9bb0');word('- Her Majesty',180,80,10,'#fff')}},
quiet(t){room5(t,()=>{bed_(t,56,160);potNow(t,184,166);big(K4.pig,186,152,.85);R(162,162,44,24,'#23222c');E(184,162,22,6,'#4a4858');big(SPR.kneel,116,148,1.45);billWindow(44,94);R(0,0,W,H,'rgba(10,6,30,.4)')},{door:false});
 word('z',60+mod(t*8,20),72-mod(t*8,20),13,'#dcd8ff');if(cue(/before I even/)>=0){bubble(110,46,128,28,122,108);say('How did she know?',174,64,11)}if(cue(/nothing at all/)>=0)cat(t,222,96,.55,.85,false)},
morning(t){room5(t,()=>{R(70,50,120,76,'#2a2028');const s=[['MOM - her name',0],['Alder Street',1],['hatchback',2]];s.forEach(([w,i])=>chalk([w],0,130,66+i*15));if(cue(/doors, question/)>=0)chalk(['doors: ?'],0,130,114);
  if(cue(/got up and wrote/)>=0){big(SPR.stand,56,134,1.4);L(66,128,88,112,'#140d1c',8);L(66,128,88,112,'#7c2b30',5);E(88,112,4,4,'#eab391')}else{big(SPR.rabD,0,0,.01);big(SPR.kneel,70,150,1.4);R(34,184,34,14,'#c9a878')}big(K4.pig,190,184,1)},{door:false});
 if(cue(/what color the doors/)>=0&&cue(/doors, question/)<0)word('what color?',128,188,14,'#ffdc6a')},
newdoor(t){room5(t,()=>{const k=Math.min(1,t/1.6);const x=190,y=164,h=82*k;R(x-22,y-h+20,44,Math.max(0,h-20),'#3a2030');E(x,y-h+22,22,22*k,'#3a2030');R(x-17,y-h+24,34,Math.max(0,h-24),'#d9c2a8');E(x,y-h+24,17,17*k,'#d9c2a8');for(let i=0;i<9;i++)L(x,y-h+10,x-16+i*4,y-h+34,'#a8886a');E(x+9,y-30,3,3,'#e8c35a');glow(x,y-40,50,'150,120,255',.3);
  big(SPR.stand,76,134,1.45);big(CR.bill,122,142,1,0,false);big(K4.pig,46,186,1)},{door:false});if(cue(/A DOOR HAS APPEARED/)>=0)word('A DOOR HAS APPEARED',128,62,14,'#c9a0ff')},
smoke(t){room5(t,()=>{const x=190,y=164;R(x-22,y-62,44,62,'#3a2030');E(x,y-60,22,22,'#3a2030');R(x-17,y-58,34,58,'#d9c2a8');E(x,y-58,17,17,'#d9c2a8');E(x+9,y-30,3,3,'#e8c35a');for(let i=0;i<10;i++){const q=mod(t*.4+i/10,1);E(x-q*120,162-q*40,4+q*8,3+q*5,`rgba(120,160,255,${.45*(1-q)})`)}
  big(SPR.stand,44,138,1.35);if(cue(/picked up his ladle/)>=0)ladle_(62,146,-.9)},{door:false});
 const ring=(x,y,r)=>{for(let i=0;i<20;i++){const a=i*.314+t;E(x+Math.cos(a)*r,y+Math.sin(a)*r*.7,3,3,'rgba(150,190,255,.85)')}};
 if(cue(/made a ring/)>=0&&cue(/W\. H\. O/)<0)ring(122,96,22);if(cue(/W\. H\. O/)>=0){ring(128,96,46);['W','H','O'].forEach((c,i)=>{if(t>i*.6)word(c,84+i*44,104+Math.sin(t*2+i)*4,30,'#bcd4ff')})}},
snap5(t){room5(t,()=>{soupflood(t);kit(t,84,134,1.5,{a:-1.1,ladle:false});mousetrap(t,86,174,true);big(CR.bill,36,170,1);soldier(t,208,146,'9',1.4,{tash:true,wet:.8,hat:true})});if(t>.1&&t<2.4)word('SNAP',128,70,24,'#fff07a');if(cue(/re-set it/)>=0){bubble(8,44,118,30,36,152);say('I re-set it',67,58,10);say('for you!',67,69,10)}}
});
