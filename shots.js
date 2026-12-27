// One picture per story beat. Each shot: t = seconds since it appeared.
const MOODKEYS=['calm','shock','angry','sad','smile','shut','pain'];
let FACES=null,MOOD='calm',WALK=0;
let K4F=null,WALF=null,DRYF=null,NPC={};const NPCF={};
// Other people's faces, also read from the words on the page.
function npc(s){const pick=(key,base,make)=>{const m=NPC[key];if(s!==base||!m||!make)return null;return NPCF[key+m]||(NPCF[key+m]=make(m))};
 return (typeof CR!=='undefined'&&CR&&(pick('wal',CR.wal,WALF)||pick('wal',CR.dry,DRYF)))||(typeof K4!=='undefined'&&K4&&K4F&&(pick('duch',K4.duch,K4F.duch)||pick('cook',K4.cook,K4F.cook)||pick('cook',K4.cookW,K4F.cookW)))||s}
function dennis(s){if(!SPR)return s;s=npc(s);
 if(!FACES)FACES={};const FK=(GLOVED?1:0)+(PEAKLESS?2:0);if(!FACES[FK]){FACES[FK]={};for(const m of MOODKEYS)FACES[FK][m]={stand:dStand(false,undefined,m),walk1:dStand(false,undefined,m,1),walk2:dStand(false,undefined,m,2),noR:dStand(false,'R',m),noL:dStand(false,'L',m),kneel:dKneel(undefined,m),kneelNoL:dKneel('L',m)}}
 const f=FACES[FK][MOOD]||FACES[FK].calm;
 for(const k of['stand','noR','noL','kneel','kneelNoL'])if(s===SPR[k]){if(WALK&&k!=='kneel'&&k!=='kneelNoL')return WALK===1?f.walk1:f.walk2;return f[k]}
 return s}
let WPOS=null,WUNTIL=0;
// Dennis steps his legs while the picture is moving him.
function stepping(x,y){if(KEEP)return 0;const m=g.getTransform(),px=m.a*x+m.c*y+m.e,now=performance.now();
 if(WPOS&&WPOS.shot===shot){const dt=now-WPOS.now,dx=Math.abs(px-WPOS.x);if(dt>0&&dt<200&&dx>.5&&dx<30)WUNTIL=now+150}else WUNTIL=0;
 WPOS={x:px,now,shot};return now<WUNTIL?1+(Math.floor(now/170)&1):0}
function big(s,x,y,k,rot=0,flip=false){WALK=SPR&&s===SPR.stand&&!rot?stepping(x,y):0;s=dennis(s);WALK=0;g.save();g.translate(x|0,y|0);g.rotate(rot);g.scale(flip?-k:k,k);g.drawImage(s,-s.width>>1,-s.height>>1);g.restore()}
// A body with one jointed arm growing from its shoulder. a = arm direction on screen. Returns the hand's position.
function armed(spr,x,y,k,rot,sx,sy,a,bend=.3,len=12){spr=dennis(spr);g.save();g.translate(x|0,y|0);g.rotate(rot);g.scale(k,k);g.drawImage(spr,-spr.width>>1,-spr.height>>1);
 const q=a-rot,ex=sx+Math.cos(q+bend)*len,ey=sy+Math.sin(q+bend)*len,hx=ex+Math.cos(q-bend)*len,hy=ey+Math.sin(q-bend)*len,mx=(ex+hx)/2,my=(ey+hy)/2;
 L(sx,sy,ex,ey,'#140d1c',8);L(ex,ey,hx,hy,'#140d1c',6);E(hx,hy,4,4,'#140d1c');E(sx,sy,3,3,'#7c2b30');
 L(sx,sy,ex,ey,'#7c2b30',6);E(ex,ey,3,3,'#7c2b30');L(ex,ey,mx,my,'#7c2b30',5);L(mx,my,hx,hy,'#eab391',4);E(hx,hy,3,3,GLOVED?'#fbf7ee':'#eab391');g.restore();
 const c=Math.cos(rot),s=Math.sin(rot);return[x+(c*hx-s*hy)*k,y+(s*hx+c*hy)*k]}
const armR=(x,y,k,rot,a,bend,len)=>armed(SPR.noR,x,y,k,rot,9,-9,a,bend,len);
// flat rings on the water, instead of spray that looked like a fountain
function ripple(x,y,t){for(let i=0;i<3;i++){const k=mod(t*.7+i/3,1),w=8+k*24,al=.8*(1-k);R(x-w,y+i,w*.6,1,`rgba(200,235,255,${al})`);R(x+w*.4,y+i,w*.6,1,`rgba(200,235,255,${al})`)}}
function at(x,y,k,fn){g.save();g.translate(x|0,y|0);g.scale(k,k);fn();g.restore()}
function shake(t,n){if(t<.6)g.translate((rnd(t*80)-.5)*n*(1-t/.6),(rnd(t*81)-.5)*n*(1-t/.6))}
function word(txt,x,y,sz,col,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.font=`700 ${sz}px Atkinson, sans-serif`;g.textAlign='center';g.fillStyle='#140d1c';for(const[a,b]of[[2,2],[-1,0],[1,0],[0,-1],[0,1]])g.fillText(txt,a,b);g.fillStyle=col;g.fillText(txt,0,0);g.restore()}
const pop_=(t,d=0)=>{const k=Math.max(0,Math.min(1,(t-d)*4));return k<1?k*1.25:1+Math.max(0,.25-(t-d-.25))};
function burst(x,y,t,c1,c2,n=14){for(let i=0;i<n;i++){const q=i*6.283/n+t*.15;P([[x,y],[x+Math.cos(q)*260,y+Math.sin(q)*260],[x+Math.cos(q+3.14/n)*260,y+Math.sin(q+3.14/n)*260]],c1)}if(c2)glow(x,y,90,c2,.5)}
function motes(t,col,n=30,sp=10){for(let i=0;i<n;i++)R(rnd(i)*W+Math.sin(t+i)*5,mod(rnd(i+40)*H-t*(sp+rnd(i+1)*sp),H),1+(i%5===0),1+(i%5===0),col)}
function streaks(t,x,y){for(let i=0;i<36;i++){const q=i*.1745+rnd(i)*.1,r=80+mod(rnd(i+3)*90+t*120,90);L(x+Math.cos(q)*r,y+Math.sin(q)*r,x+Math.cos(q)*(r+22),y+Math.sin(q)*(r+22),'rgba(255,255,255,.35)')}}

// Dennis, close up. e: tired wide scream grim smile sigh hurt soft
function face(t,e='tired',wet=false){
 const br=Math.sin(t*2)*1,o='#140d1c';
 P([[34,208],[52,168],[92,154],[164,154],[204,168],[222,208]],o);P([[37,208],[55,170],[92,157],[164,157],[201,170],[219,208]],'#7c2b30');
 P([[140,157],[164,157],[201,170],[219,208],[160,208]],'#5c1f26');P([[104,156],[152,156],[128,186]],'#e9d9c0');R(56,180,34,15,'#e8c35a');R(60,184,26,3,'#7c2b30');R(60,190,18,2,'#7c2b30');
 at(0,br,1,()=>{
 R(108,132,40,30,'#c98a68');
 E(128,88,54,62,o);E(128,88,52,60,'#d99a76');E(123,84,46,54,'#eab391');
 E(75,94,8,13,o);E(75,94,6,11,'#d99a76');E(181,94,8,13,o);E(181,94,6,11,'#c98a68');
 P([[74,92],[74,56],[92,40],[90,62],[84,70],[82,92]],'#4a3527');P([[182,92],[182,56],[164,40],[168,62],[173,70],[174,92]],'#3a281e');
 P([[92,44],[120,30],[150,32],[170,46],[140,40],[110,42]],'#4a3527');for(let i=0;i<9;i++)L(104+i*6,42,110+i*6,34,'#4a3527');
 R(106,52,44,2,'#d99a76');R(100,60,56,2,'#d99a76');
 E(128,34,50,19,o);E(128,33,48,17,'#b9363a');R(80,34,97,11,'#b9363a');R(80,42,97,3,'#8a272d');P([[150,40],[206,44],[204,52],[156,47]],'#8a272d');E(128,30,9,8,'#e8c35a');P([[123,28],[134,28],[129,37]],'#b9363a');
 const brow=e==='wide'||e==='scream'?-7:e==='grim'?3:0,tilt=e==='grim'?5:e==='hurt'||e==='soft'?-5:0;
 L(92,70+brow-tilt,116,70+brow+tilt,'#3a281e',4);L(140,70+brow+tilt,164,70+brow-tilt,'#3a281e',4);
 const blink=mod(t,3.4)<.12;
 for(const x of[104,152]){
  if(e==='hurt'||(e==='sigh')){L(x-10,85,x,89,o,2);L(x,89,x+10,85,o,2)}
  else if(e==='wide'||e==='scream'){E(x,85,12,11,o);E(x,85,11,10,'#fff');E(x+(e==='scream'?0:Math.round(Math.sin(t*9))),86,3,3,'#3a281e');R(x-1,83,2,2,'#fff')}
  else if(blink){R(x-10,86,21,2,o)}
  else{E(x,86,11,6,'#f1e6da');E(x+1,87,4,4,'#4a3527');R(x-1,85,2,2,'#fff');R(x-12,79,25,e==='soft'?2:e==='grim'?4:6,'#d99a76');R(x-11,e==='soft'?80:e==='grim'?83:85,23,2,o)}
  L(x-11,96,x,99,'#b97d63',2);L(x,99,x+10,97,'#b97d63',2)}
 P([[124,86],[132,86],[140,112],[128,117],[118,112]],'#dc9e7a');R(118,112,6,3,'#b97d63');R(133,112,6,3,'#b97d63');
 for(let i=0;i<190;i++){const x=88+rnd(i)*80,y=110+rnd(i+9)*34;if((x-128)**2/1600+(y-106)**2/1600<1)R(x,y,1,2,'#8a6654')}
 if(e==='scream'){E(128,132,15,15,o);E(128,135,11,9,'#8a2f3a');R(119,119,18,4,'#eee')}
 else if(e==='wide'){E(128,130,8,7,o);E(128,131,5,4,'#4b1f22')}
 else if(e==='grim'){R(108,126,40,9,o);R(110,128,36,5,'#e9e4d8');for(let x=116;x<146;x+=8)R(x,128,1,5,'#888')}
 else if(e==='smile'){L(108,125,120,132,'#7a3b36',3);L(120,132,136,132,'#7a3b36',3);L(136,132,148,123,'#7a3b36',3)}
 else if(e==='sigh'){E(128,129,9,5,'#7a3b36');for(let i=0;i<5;i++){const k=mod(t*.6+i/5,1);E(150+k*60,130+Math.sin(k*6)*5+k*10,3+k*9,2+k*6,`rgba(230,235,255,${.45*(1-k)})`)}}
 else if(e==='soft'){L(112,129,128,131,'#7a3b36',2);L(128,131,144,129,'#7a3b36',2)}
 else{L(110,133,122,128,'#7a3b36',3);R(122,127,14,3,'#7a3b36');L(136,128,147,133,'#7a3b36',3)}
 if(wet)for(let i=0;i<22;i++){const x=80+rnd(i)*96,y=44+mod(rnd(i+5)*110+t*26,110);R(x,y,2,4,'#bfe6ff')}})}

function cat(t,x,y,k,a=1,body=true){if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);g.translate(x,y);g.scale(k,k);
 const c='#8a3f9e',d='#5e2a74',hi='#d976c9';
 if(body){let px=22,py=40;for(let i=1;i<=24;i++){const nx=22+i*2.6,ny=40-Math.sin(i*.17)*22+Math.sin(i*.3+t*1.6)*5*(i/24);L(px,py,nx,ny,i%4<2?c:hi,Math.max(4,10-i/5|0));px=nx;py=ny}
  E(2,30,30,28,c);E(-20,42,16,17,d);E(24,42,16,17,d);E(1,26,15,21,'#a455b4');
  for(let i=0;i<3;i++){P([[-28,16+i*11],[-13,20+i*11],[-28,22+i*11]],d);P([[32,16+i*11],[17,20+i*11],[32,22+i*11]],d)}
  for(const s of[-9,11]){R(s-5,34,10,22,c);E(s,56,8,5,hi);R(s-3,55,1,4,d);R(s+2,55,1,4,d)}}
 P([[-25,-16],[-22,-41],[-7,-27]],c);P([[-21,-20],[-20,-34],[-12,-25]],hi);P([[9,-27],[24,-41],[27,-16]],c);P([[14,-25],[22,-34],[23,-20]],hi);
 E(1,-10,27,21,c);for(let i=-1;i<=1;i++)P([[i*9-2,-31],[i*9+4,-31],[i*9+1,-22]],d);
 for(const s of[-1,1]){P([[1+s*20,-6],[1+s*36,-10],[1+s*23,0]],c);L(1+s*18,-2,1+s*40,-4,'#e8d8f0');L(1+s*18,1,1+s*39,6,'#e8d8f0')}
 g.translate(1,-3);g.scale(.82,.82);grin(0,0,1);g.restore()}
function rabbitHead(t,mood){const ear=Math.sin(t*1.3)*2,o='#140d1c';
 P([[78,78],[52+ear,6],[68+ear,-4],[92,20],[112,70]],o);P([[82,76],[56+ear,8],[68+ear,0],[89,22],[108,70]],'#e6e1ea');P([[88,64],[66+ear,14],[76,12],[100,64]],'#d78a9c');
 P([[140,70],[150,30],[178,14],[196,22],[186,30],[200,40],[176,80]],o);P([[144,68],[153,32],[178,18],[190,23],[176,32],[194,40],[172,78]],'#d3cdda');
 E(128,120,70,58,o);E(128,120,68,56,'#e6e1ea');E(142,128,48,40,'#d3cdda');E(122,146,36,22,'#f5f2f7');
 P([[116,132],[140,132],[128,144]],'#c96a82');L(128,144,128,158,'#77687f',2);L(128,158,114,164,'#77687f',2);L(128,158,142,164,'#77687f',2);R(121,160,7,12,'#fff');R(130,160,7,12,'#eee');
 for(const s of[-1,1])for(let i=0;i<3;i++)L(128+s*30,142+i*5,128+s*92,128+i*16,'#fff');
 if(mood==='shut'){L(86,110,100,116,o,3);L(100,116,114,108,o,3);L(144,108,158,116,o,3);L(158,116,172,110,o,3)}
 else{E(100,110,15,mood==='open1'?12:14,o);E(100,110,13,mood==='open1'?10:12,'#e8708c');E(101,111,6,7,'#6a0f2c');R(94,104,5,5,'#fff');
  if(mood==='open1'){L(144,108,158,116,o,3);L(158,116,172,108,o,3)}else{E(158,110,15,14,o);E(158,110,13,12,'#e8708c');E(157,111,6,7,'#6a0f2c');R(152,104,5,5,'#fff')}}
 P([[70,176],[100,168],[128,190],[156,168],[186,176],[196,208],[60,208]],'#a3243b');P([[108,172],[148,172],[128,196]],'#f1ead9')}

// Backgrounds
function flatBg(t){R(0,0,W,H,'#2a2438');for(let x=0;x<W;x+=22)R(x,0,10,160,'#2f2940');R(0,160,W,48,'#3b2a26');for(let y=170;y<H;y+=12)R(0,y,W,1,'#2a1d1a')}
function rootBg(t){sky(['#0a0716','#140d26','#1d1335','#281a44'],H);const tick=Math.floor(t*2)*.13;gear(40,52,28,12,tick,'#2c2146');gear(214,66,36,14,-tick*.8,'#2c2146');gear(170,28,13,8,tick*2,'#372a55');
 for(let i=0;i<9;i++){const x=i*32+rnd(i)*14-8,sw=Math.sin(t*.4+i)*3;P([[x,0],[x+13,0],[x+8+sw,44+rnd(i+4)*56],[x+4+sw,44+rnd(i+4)*56]],i&1?'#24152e':'#1a1024')}
 E(20,150,30,56,'#21142c');E(240,146,34,62,'#21142c');R(0,162,W,46,'#2a1d36');for(let y=166;y<H;y+=9)for(let x=(y&1)*8-8;x<W;x+=26)R(x,y,23,1,'#3c2a4c');
 shroom(30,166,15,'90,220,230',t);shroom(231,172,18,'255,95,210',t);motes(t,'#7ff4ff',14,3)}
function smallDoor(){R(188,104,30,58,'#4a2c24');E(203,104,15,12,'#4a2c24');R(193,108,20,52,'#f2c66a');R(195,108,8,52,'#ffe3a0');E(203,108,10,8,'#f2c66a');R(186,160,34,3,'#6fb6d8')}
function voidBg(t,c1='#140d26',c2='#1d1335'){R(0,0,W,H,c1);burst(128,104,t,c2)}

// Gloves
let GLV,HAND;
function glovePix(x,y,k,c,sh){at(x,y,k,()=>{R(-6,-1,13,11,c);R(-6,8,13,5,sh);for(let i=0;i<4;i++){const h=[8,11,12,9][i];R(-6+i*3.4,-h,3,h,c);R(-6+i*3.4,-h,1,h,'#fff')}R(7,0,6,4,c);R(11,-3,3,4,c)})}
function initShots(){GLV=sprite(34,34,()=>{glovePix(16,17,1,'#f1ead9','#c9c0ae');R(12,19,3,3,'#1b0f22');R(18,19,3,3,'#1b0f22')});
 HAND=sprite(128,160,()=>{const c='#e4ddcb',s='#b9b09c';E(64,112,40,32,c);R(30,134,68,26,c);R(30,146,68,14,s);
  for(let i=0;i<4;i++){const x=24+i*23,h=[58,82,90,68][i];R(x,108-h,19,h,c);E(x+9,108-h,9,9,c);R(x+14,112-h,5,h-6,s)}
  P([[96,118],[122,84],[127,96],[104,142]],c);E(123,90,6,9,c);
  for(let i=0;i<34;i++){const x=28+rnd(i)*62,y=40+rnd(i+7)*100;L(x,y,x+8,y+2,'#8f8675');R(x+2,y-2,1,6,'#8f8675')}
  g.font='700 11px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#a3243b';g.fillText('COUNTESS',64,122);
  for(const x of[50,76]){E(x,98,8,6,'#1b0f22');E(x,99,3,3,'#ff4466')}})}
function swarm(t,cx,cy,n,rad,jit=1){for(let i=0;i<n;i++){const q=rnd(i)*6.28,r=8+rnd(i+1)*rad,h=Math.abs(Math.sin(t*5+i))*7*jit;put(GLV,cx+Math.cos(q+Math.sin(t+i)*.2)*r*1.6,cy+Math.sin(q)*r*.45-h,Math.sin(t*6+i)*.35,i&1)}}

function lootPic(x,y,type,t){glow(x,y,26,'255,215,100',.4);
 if(type==='gloves'){glovePix(x-9,y+2,1,'#fbf7ee','#cfc6b2');at(x+9,y+2,1,()=>{g.scale(-1,1);glovePix(0,0,1,'#fbf7ee','#cfc6b2')})}
 if(type==='fan'){for(let i=-4;i<=4;i++)P([[x,y+12],[x+Math.sin(i*.28-.14)*26,y+12-Math.cos(i*.28-.14)*26],[x+Math.sin(i*.28+.14)*26,y+12-Math.cos(i*.28+.14)*26]],i&1?'#f6f0e4':'#cfc3b0');E(x,y+12,3,3,'#e8c35a')}
 if(type==='coins'){for(const[a,b]of[[-9,5],[8,6],[0,-6]]){E(x+a,y+b,9,9,'#b98a2e');E(x+a,y+b,7,7,'#e8c35a');E(x+a,y+b,3,3,'#c22b45')}}
 if(type==='jar')big(SPR.jar,x,y,1.4);
 if(type==='knife'){P([[x-2,y-20],[x+7,y-10],[x+5,y+4],[x-4,y+4]],'#e4e8f4');R(x-5,y+4,11,3,'#c79a3a');R(x-4,y+7,9,14,'#6e4429');R(x,y-14,2,16,'#fff')}
 if(type==='napkin'){P([[x-17,y-14],[x+17,y-16],[x+19,y+16],[x-15,y+18]],'#f4f2ec');P([[x-17,y-14],[x+2,y],[x+17,y-16]],'#d8d4cc');R(x-7,y+7,6,4,'#c2452f')}
 if(type==='comfits'){R(x-16,y-4,32,20,'#3f6a9e');R(x-17,y-8,34,6,'#c9cede');for(let i=0;i<6;i++)E(x-11+(i%3)*11,y-13+(i>2?6:0),4,4,['#ff7ab0','#fff','#ffe37a'][i%3])}
 if(type==='whisker'){for(let i=0;i<40;i++){const a=i*.24;R(x+Math.cos(a)*(20-i*.4),y+Math.sin(a)*(14-i*.25),2,2,'#f1ead9')}}
 if(type==='book'){R(x-14,y-17,28,34,'#8a5a38');R(x-11,y-14,23,28,'#a9744a');R(x-6,y-8,13,3,'#e8c35a');R(x-6,y-2,13,2,'#e8c35a');R(x+12,y-15,3,30,'#f1ead9')}
 if(type==='pizza'){E(x,y,17,13,'#e3a84e');E(x,y,13,10,'#f4cf6a');for(let i=0;i<6;i++)E(x-9+rnd(i)*18,y-6+rnd(i+2)*12,2,2,'#b9363a')}}
function lootCards(t,list){voidBg(t,'#1a0f30','#271846');motes(t,'#ffdc6a',26,8);word('LOOT!',128,68,24,'#ffdc6a');
 list.forEach(([type,name],i)=>{const k=pop_(t,.2+i*.35);if(!k)return;const n=list.length,x=128+(i-(n-1)/2)*80,y=132;
  at(x,y,k,()=>{R(-36,-48,72,100,'#e8c35a');R(-34,-46,68,96,'#140d26');lootPic(0,-10,type,t);g.font='700 11px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#f4eee2';name.split('|').forEach((s,j)=>g.fillText(s,0,28+j*13))})})}
function chestPix(x,y,open,t){E(x,y+26,44,6,'rgba(0,0,0,.45)');if(open>0){glow(x,y-8,70,'255,230,140',.6*open);for(let i=0;i<14;i++){const k=mod(t*.8+i/14,1);R(x-26+rnd(i)*52,y-8-k*70,2,4,'#ffe37a')}}
 R(x-34,y-6,68,32,'#e9e4d8');R(x-34,y+12,68,14,'#c9c2b0');const l=open*22;P([[x-36,y-6],[x-30,y-24-l],[x+30,y-24-l],[x+36,y-6-l*.2]],'#f8f4ea');
 for(const d of[-24,20]){R(x+d,y-6,5,32,'#c79a3a')}R(x-6,y-2,12,11,'#e8c35a');R(x-1,y+1,3,5,'#4a3010')}

// ---------- the shots ----------
const c2=(third,ev,k=1,every=0)=>t=>c2fight((every?mod(t,every):t)*k,Object.fromEntries(ev.map(([n,d])=>[n,d*k])),third);
const SHOTS={
catintro(t){sky(['#05030f','#0d0822','#1a0f38','#2d164f','#4a1f66'],H);E(196,46,28,28,'#f6efc8');E(188,40,24,24,'#1a0f38');motes(t,'#dcd8ff',24,2);
 L(0,190,256,174,'#1a0f22',9);L(150,180,196,140,'#1a0f22',5);
 if(cue(/my teeth/)>=0)grin(119,123,cue(/my teeth/)*1.2);
 else if(t>1.5&&mod(t,4)<3.2){for(const x of[111,127]){E(x,114,4,3,'#f4e85c');R(x,112,1,5,'#1b0f22')}}},
catfull(t){sky(['#05030f','#0d0822','#1a0f38','#2d164f','#4a1f66'],H);E(196,46,28,28,'#f6efc8');E(188,40,24,24,'#1a0f38');motes(t,'#dcd8ff',24,2);
 L(0,190,256,174,'#1a0f22',9);L(150,180,196,140,'#1a0f22',5);cat(t,118,126,1.05,t/1.6);if(t<1.4)grin(119,123,1-t/1.4)},
shop(t){flatBg(t);R(0,0,W,120,'#5a2f3c');for(let x=0;x<W;x+=16)R(x,0,8,22,'#b9363a');
 R(20,30,104,46,'#20182c');word('SLICE OF LIFE',72,48,13,Math.sin(t*9)>-.9?'#ff5fd2':'#6b2a5c');for(let i=0;i<3;i++)R(30,54+i*6,60+i*8,2,'#e8c35a');
 big(SPR.stand,66,142,1.5);
 at(188,110,1,()=>{R(-20,-10,40,52,'#2f6b4a');E(0,-26,15,17,'#eab391');E(0,-36,16,9,'#c9842c');R(-8,-28,3,3,'#222');R(5,-28,3,3,'#222');R(-7,-18,14,2+(Math.floor(t*6)&1)*3,'#7a3b36');L(-8,-10,0,12,'#222');L(8,-10,0,12,'#222');R(-6,12,12,9,'#eee')});
 const w=Math.sin(t*4)*3;P([[148,96+w],[176,90+w],[180,122+w],[152,128+w]],'#f8f4ea');for(let i=0;i<4;i++)R(155,101+w+i*6,18,1,'#7a4aa8');
 R(0,148,W,12,'#c9a84e');R(0,160,W,48,'#3b2a26');big(SPR.box,128,142,2);
 const k=cue(/curly purple ink/);if(k>=0){const c=Math.min(1,k*3);at(114,42,c*.82,()=>{R(-70,-50,140,100,'#f8f4ea');g.font='700 13px Atkinson, sans-serif';g.fillStyle='#222';g.textAlign='center';g.fillText('1 LG PEPPERONI',0,-28);g.fillText('14 BURROW LANE',0,-8);word('TIP: YES',0,26,18,'#8a3fd0',-.08);if(k>1)grin(0,42,(k-1)*.6)});g.textAlign='left'}},
dash(t){sky(['#0b0a24','#141238','#221a4e','#3a2362'],130);city(t*16,120,'#1b1338','#ffcf6e',47,20,44,34);rain(t,60,200,8,'rgba(180,200,255,.5)',3);
 const w=Math.sin(t*3)*.9;L(70,124,70+Math.sin(w)*70,124-Math.cos(w)*70,'#111',3);L(190,124,190+Math.sin(w)*70,124-Math.cos(w)*70,'#111',3);
 R(0,0,W,12,'#120c18');P([[0,0],[18,0],[0,124]],'#120c18');P([[W,0],[W-18,0],[W,124]],'#120c18');
 P([[0,122],[50,114],[206,114],[256,122],[256,208],[0,208]],'#2a2030');R(0,122,W,3,'#4a3a52');
 R(96,128,64,28,'#08140c');word(Math.floor(t*2)&1?'9:47':'9 47',128,149,20,'#62ff8a');
 E(52,200,50,50,'#110c16');E(52,200,40,40,'#2a2030');L(52,200,20,176,'#110c16',6);L(52,200,88,180,'#110c16',6);
 R(166,162,82,40,'#3a2c3a');P([[172,160],[240,156],[246,180],[176,188]],'#e3c496');E(208,170,18,8,'#b9363a');for(let i=0;i<3;i++){const x=188+i*18;for(let j=0;j<6;j++)R(x+Math.sin(t*2+j+i)*3,150-j*5,2,3,`rgba(240,240,255,${.45-j*.07})`)}
 E(22,142,8,8,'#3a2c3a');word('♪',24+Math.sin(t*3)*3,122-mod(t*14,30),13,'#c9b8ee')},
flat(t){flatBg(t);R(150,20,70,58,'#0b0a24');R(184,20,3,58,'#5a4a6a');R(150,48,70,3,'#5a4a6a');for(let i=0;i<20;i++)R(152+rnd(i)*66,22+mod(rnd(i+2)*54+t*60,54),1,4,'#8fa8ee');
 E(70,4,26,8,'#6a5a4a');const d=mod(t,1.4)/1.4;R(70,10+d*d*128,2,5,'#bfe6ff');R(52,142,38,20,'#8a8f9c');E(71,142,19,4,'#aeb4c2');E(71,143,14,2,'#5f9fc4');if(d<.2)E(71,143,6+d*40,2,'rgba(220,240,255,.6)');
 R(112,34,32,126,'#d8d8e0');R(112,82,32,3,'#9a9aa8');R(138,50,3,22,'#777');P([[118,100],[140,98],[141,122],[119,124]],'#f8f4ea');E(129,111,6,6,'#222');E(129,111,3,3,'#888');E(129,100,4,3,'#c22b45');
 R(176,138,14,24,'#a5673f');L(183,138,178,112,'#6e5a3a');L(183,138,192,120,'#6e5a3a');R(172,118,6,3,'#8a6a2a');R(192,124,5,3,'#8a6a2a');
 R(196,120,50,40,'#4a2c3a');R(192,108,12,56,'#5a3548');put(SPR.box,220,118)},
tired(t){voidBg(t,'#141238','#1b1848');rain(t,50,170,6,'rgba(150,170,255,.4)',2);face(t,'tired');
 const k=cue(/Pinewood/);if(k>=0){at(206,84,Math.min(1,k*3),()=>{R(-42,-44,84,100,'#e8c35a');R(-40,-42,80,96,'#141238');R(-24,-6,48,34,'#7a5a4a');P([[-30,-6],[0,-30],[30,-6]],'#a3243b');R(-6,8,13,20,'#3a2216');R(10,2,10,10,'#ffe37a');R(-26,34,52,15,'#7ee08a');g.font='700 11px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#10341c';g.fillText('$50',0,45);g.textAlign='left'})}},
yellow(t){const off=t*70;street(t,off);R(214,56,4,110,'#161225');R(206,26,20,44,'#111');E(216,36,6,6,'#3a1014');E(216,48,6,6,'#ffd23a');glow(216,48,26,'255,200,40',.6);E(216,60,6,6,'#0f2a14');
 const hk=cue(/hedge/);if(hk>=0){const h=Math.min(100,hk*130);R(0,150-h,64,h,'#0f2418');for(let i=0;i<50;i++){const y=50+rnd(i+1)*100;if(y>150-h)E(rnd(i)*64,y,7,6,i&1?'#143322':'#1c4a30')}}car(t*2,96,150,true);for(let i=0;i<9;i++)R(6+rnd(i)*30,142+rnd(i+1)*34,14+rnd(i+2)*16,1,'rgba(255,255,255,.5)');near(t,off);rain(t,90,220,8,'rgba(170,190,255,.45)',1);if(t>1)word('VROOM',56,120,16,'#ffdc6a',-.1)},
rabbitrun(t){const stop=cue(/He hesitated/),boo=cue(/Boo/);street(t,t*(stop<0?20:0));R(0,60,70,104,'#0f2418');for(let i=0;i<60;i++)E(rnd(i)*70,62+rnd(i+1)*96,7,6,i&1?'#143322':'#0f2418');
 const x=stop<0?mod(40+t*55,130)+20:176,hop=stop<0?Math.abs(Math.sin(t*8))*14:0;put(SPR.rab,x,126-hop+(boo>=0&&boo<.4?-14:0),stop<0?.16:0);
 const wx=x+22,wy=120-hop;E(wx+7,wy+7,7,7,'#e8c35a');E(wx+7,wy+7,5,5,'#fbf4dc');L(wx+7,wy+7,wx+7+Math.sin(t*6)*4,wy+7-Math.cos(t*6)*4,'#222');
 if(stop<0){for(let i=1;i<5;i++)R(x-26-i*9,128+i*4,12,2,'rgba(255,255,255,.5)');word('LATE! LATE!',Math.min(170,x),72-Math.sin(t*5)*3,14,'#fff')}
 if(boo>=0){cat(t,132,104,.55,boo*4,false);word('BOO.',132,68,18,'#d976c9',-.1);if(boo<1)word('!',182,88,28,'#fff')}
 rain(t,70,200,6,'rgba(170,190,255,.4)',1)},
thump(t){const hit=cue(/^[^]*\bThump\./);
 if(hit<0){street(t,0);car(t,70,150,true);put(SPR.rab,212-Math.min(30,t*14),126,0,true);rain(t,90,190,5,'rgba(150,170,255,.35)',1);return}
 sc2(hit+1.2,{thump:1.2,alone:true});
 const c=cue(/calzone/);if(c>=0){at(128,108,Math.min(1,c*3),()=>{R(-58,-42,116,84,'#e8c35a');R(-56,-40,112,80,'#20182c');E(0,2,34,24,'#e3a84e');P([[-34,2],[34,2],[26,24],[-26,24]],'#c98a3a');E(-12,-6,5,5,'#b9363a');E(9,-10,5,5,'#b9363a');E(3,8,4,4,'#b9363a');word('SPLAT',0,-22,14,'#fff')})}},
windshield(t){sky(['#0b0a24','#1b1338','#3a2362'],90);R(0,90,W,118,'#2a2030');
 P([[6,30],[250,30],[256,150],[0,150]],'#20304d');big(SPR.rabD,126,104,1.9,1.5);
 for(let i=0;i<13;i++){const a=i*.48+.1;let x=120,y=92;for(let j=1;j<5;j++){const nx=120+Math.cos(a+rnd(i+j)*.3)*j*22,ny=92+Math.sin(a+rnd(i*j)*.3)*j*15;if(ny>32&&ny<148)L(x,y,nx,ny,'rgba(220,240,255,.75)');x=nx;y=ny}}
 const w=-.9;L(128,154,128+Math.sin(w)*100,154-Math.cos(w)*100,'#0b0810',5);
 R(0,150,W,58,'#b9aa8c');R(0,150,W,4,'#d9ccb0');rain(t,90,200,7,'rgba(190,210,255,.5)',4);
 for(let i=0;i<5;i++){const k=mod(t*.5+i/5,1);E(40+i*44,150-k*40,4+k*8,3+k*5,`rgba(230,235,255,${.25*(1-k)})`)}},
wide(t){voidBg(t,'#3a1430','#4d1b3e');face(t,'wide');word('NOPE.',206,70,22,'#fff',.12);
 const k=cue(/checked his mirror/);if(k>=0){at(56,92,Math.min(1,k*3),()=>{R(-52,-26,104,52,'#111');R(-48,-22,96,44,'#1b1338');R(-48,4,96,18,'#2a2240');for(let i=0;i<5;i++)R(-40+i*20,12,9,2,'#c9a84e');if(cue(/One cat/)>=0){for(const x of[14,26]){E(x,-6,3,2,'#f4e85c')}grin(20,4,.6)}})}},
hand(t){R(0,0,W,H,'#1a1420');P([[0,0],[256,0],[256,66],[0,92]],'#20304d');for(let i=0;i<30;i++)R(rnd(i)*W,mod(rnd(i+4)*66+t*40,66),2,5,'#8fa8ee');
 P([[0,92],[256,66],[256,94],[0,120]],'#3a2c3a');R(0,150,W,58,'#2a2030');P([[62,208],[78,160],[186,160],[206,208]],'#15101c');const j=t<2.5?Math.sin(t*30)*1.2:0;
 for(let i=0;i<4;i++)E(128,178-i*7,36-i*7,9-i,i&1?'#4a3038':'#352028');L(128,160,128+j,108,'#140d1c',13);L(128,160,128+j,108,'#c9cede',8);L(126,158,126+j,110,'#f2f4fa',2);
 E(128+j,98,23,21,'#140d1c');E(128+j,98,20,18,'#2c2730');E(122+j,90,6,4,'#8a8494');
 R(176,168,60,30,'#140d1c');R(178,170,56,26,'#e9e4d8');for(const[x,c]of[[190,'R'],[206,'N'],[222,'D']]){g.font='700 13px Atkinson, sans-serif';g.textAlign='center';g.fillStyle=c==='D'?'#222':c==='R'?'#c22b45':'#222';g.fillText(c,x,188)}g.textAlign='left';
 at(128+j,97,1,()=>{P([[14,-10],[140,6],[140,66],[20,16]],'#140d1c');P([[18,-6],[140,10],[140,62],[22,13]],'#7c2b30');P([[20,6],[140,44],[140,62],[22,13]],'#5c1f26');
  E(6,-8,25,16,'#140d1c');E(6,-8,23,14,'#eab391');
  for(let i=0;i<4;i++){const x=-22+i*11;R(x-1,-8,11,30-Math.abs(i-1)*3,'#140d1c');R(x,-7,9,28-Math.abs(i-1)*3,'#eab391');R(x,14-Math.abs(i-1)*3,9,3,'#d99a76')}E(14,16,7,11,'#140d1c');E(14,16,5,9,'#d99a76')});
 if(t>1)word('STAY.',60,70,18,'#ffdc6a',-.1)},
cpr(t){street(t,0);const b=Math.floor(t*2.2)&1;E(140,176,60,7,'rgba(0,0,0,.5)');big(SPR.rabD,150,166,1.25,1.5);big(SPR.kneel,88,146+b*4,1.35);
 if(b)for(let i=0;i<6;i++){const a=i*1.05;L(128+Math.cos(a)*8,156+Math.sin(a)*6,128+Math.cos(a)*18,156+Math.sin(a)*13,'#fff')}
 for(let i=0;i<4;i++){const k=mod(t*.4+i/4,1);word(i&1?'♫':'♪',84+k*80+Math.sin(k*9)*5,96-k*50,15,'#ffdc6a')}
 rain(t,90,190,6,'rgba(170,190,255,.45)',1)},
rabbiteye(t){voidBg(t,'#141238','#1c1a4c');rabbitHead(t,t<1.2?'shut':'open1');rain(t,60,180,7,'rgba(170,190,255,.45)',2);if(cue(/pale fur/)>=0){for(let i=0;i<34;i++){const q=i/33*3.14;R(128-Math.cos(q)*46,164+Math.sin(q)*12,5,4,i&1?'#fff':'#c9c2d4')}}},
watchclose(t){R(0,0,W,H,'#120c20');for(let i=0;i<60;i++)R(rnd(i)*W,rnd(i+1)*H,3+rnd(i+2)*12,1,'#241a3a');const cx=128,cy=104;glow(cx,cy,104,'255,200,90',.3);
 for(let i=0;i<9;i++)L(cx,cy-86-i*3,cx-60-i*9,cy-60-i*6+Math.sin(i+t*2)*3,'#b98a2e',4);
 E(cx,cy-82,12,12,'#b98a2e');E(cx,cy-82,6,6,'#120c20');E(cx,cy,82,82,'#8a6420');E(cx-2,cy-2,78,78,'#e8c35a');E(cx,cy,70,70,'#a87c28');E(cx,cy,67,67,'#f6ecd0');
 gear(cx-26,cy+24,17,10,t*1.3,'#c9b88a');gear(cx+24,cy+28,13,8,-t*1.8,'#c9b88a');
 for(let i=0;i<13;i++){const q=i*6.283/13;g.font='700 11px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#3a2216';g.fillText(i||13,cx+Math.sin(q)*56,cy-Math.cos(q)*56+4)}g.textAlign='left';
 const h=Math.floor(t*3);L(cx,cy,cx+28,cy-20,'#24142c',4);L(cx,cy,cx-12,cy-44,'#24142c',3);L(cx,cy,cx+Math.sin(-h*.21)*48,cy-Math.cos(-h*.21)*48,'#c22b45',2);E(cx,cy,5,5,'#8a6420');
 const shut=cue(/snapped shut/);if(shut>=0){const k=Math.min(1,shut*5);g.save();g.beginPath();g.rect(cx-90,cy-90,180,180*k);g.clip();E(cx,cy,82,82,'#8a6420');E(cx-2,cy-2,76,76,'#e8c35a');E(cx,cy,52,52,'#c79a3a');E(cx,cy,30,30,'#e8c35a');g.restore();if(k>=1)word('SNAP!',cx,cy+10,30,'#fff')}
 else if(t%2<.4)word('TICK',216,70,15,'#ffdc6a',.2);else if(t%2>1&&t%2<1.4)word('TICK',40,180,15,'#ffdc6a',-.2)},
mouthroad(t){const k=Math.min(1,t/1.6);street(t,0);g.save();shake(t,8);
 const rx=20+k*108,ry=4+k*42;E(128,182,rx+5,ry+4,'#7a1e3c');E(128,182,rx,ry,'#12030c');E(128,190,rx*.7,ry*.5,'#3a0a20');
 for(let i=0;i<13;i++){const x=128-rx+i*rx/6,h=10*k;const yy=Math.sqrt(Math.max(0,1-((x-128)/(rx+1))**2))*ry;P([[x-5,182-yy],[x+5,182-yy],[x,182-yy+h]],'#f7f1dc');P([[x-5,182+yy],[x+5,182+yy],[x,182+yy-h]],'#e9e4cf')}
 L(128-rx,182,128+rx,188,'#c9a84e',2);const f=Math.max(0,t-1.2);put(SPR.stand,100,130+f*f*40,-.5-f);put(SPR.rabD,156,140+f*f*44,.9+f);put(SPR.box,128,110+f*f*30,f*4);g.restore()},
fall:t=>sc3(t+4,{fall:0}),
shelves(t){sky(['#0a0616','#1c0f33','#2c1545'],H);streaks(t,128,104);walls(t*60,40,'#1f1234','#38204e',3);
 for(let i=0;i<8;i++){const y=mod(i*58-t*70,460)-80,x=i&1?172:26;R(x,y,58,5,'#5a3724');for(let b=0;b<6;b++)if(b!==2)R(x+4+b*9,y-9-rnd(b+i)*9,6,9+rnd(b+i)*9,['#8a3b4a','#3f6a6e','#b08a3a','#5a4a8a'][(b+i)%4])}
 const y=Math.max(100,240-t*90),got=t>1.7;R(152,y+26,62,6,'#5a3724');
 {const by=106+Math.sin(t*2)*4,[hx,hy]=armR(130,by,1.3,.2,got?-.15:Math.atan2(y-(by-12),184-142),.12,14),jx=got?hx+10:184,jy=got?hy:y;big(SPR.jar,jx,jy,2);R(jx-21,jy-6,42,12,'#f4ecd8');word('ORANGE',jx,jy+3,9,'#7a3a10')}
 put(SPR.cup,48,mod(200-t*90,260),t*2);put(SPR.piano,58,mod(330-t*60,340)-40,-t*.4)},
skeletons(t){sky(['#05030c','#140a26','#24103a'],H);streaks(t*.6,128,104);walls(t*40,34,'#1f1234','#38204e',7);
 big(SPR.skel,70,mod(160-t*14,320),1.7,-.1+Math.sin(t)*.05);big(SPR.skel,196,mod(70-t*22,320)-30,1.2,.2);big(SPR.chair,160,mod(260-t*18,340)-30,.9,t*.3);
 const y=mod(160-t*14,320);R(52,y+20,36,30,'#c22b45');R(56,y+24,28,4,'#e8c35a');P([[82,y+44],[94,y+52],[90,y+66],[78,y+56]],'#e9d9a8');motes(t,'#a890d8',30,26)},
turn(t){sky(['#05030c','#1c0f33','#43205a'],H);streaks(t*1.4,128,104);burst(128,104,t,'rgba(255,200,140,.05)','255,170,120');
 const q=Math.min(1,Math.max(0,t-.6)*.8),a=-1.571*q;big(SPR.stand,128,106+q*26,1.6,a);big(SPR.rabD,128+(1-q)*4,106-q*4,1.25,a+.12);
 put(SPR.box,210+Math.sin(t*2)*8,50,t*3)},
land(t){rootBg(t);const shut=cue(/It closed/);if(shut<.6){const r=shut<0?10:10*(1-shut/.6);E(128,14,r*1.4|0,r|0,'#c8d8ff')}
 E(128,188,92,18,'#b9b2a0');for(let i=0;i<60;i++)glovePix(44+rnd(i)*168,174+rnd(i+1)*22,.75,i&1?'#e9e2d0':'#cfc7b4','#a89f8c');
 const d=Math.min(1,t*2.2);const[jx,jy]=armed(SPR.kneelNoL,112,150*d+20*(1-d),1.4,0,-9,-4,-1.9,-.2,14);big(SPR.rabD,166,(150*d)-2+Math.sin(t*2),1.15,1.45);
 big(SPR.jar,jx,jy-9,1.3);
 if(cue(/stairs/)>=0)word('STAIRS?',196,96,15,'#fff',.1)},
rabbittalk(t){rootBg(t);E(140,186,80,9,'rgba(0,0,0,.5)');for(let i=0;i<30;i++){const x=70+rnd(i)*120,y=176+rnd(i+1)*14;glovePix(x,y,.7,'#d9d2c0','#a89f8c')}
 big(SPR.rabD,150,166,1.5,1.5+Math.sin(t*2)*.02);big(SPR.kneel,70,152,1.3);smallDoor();
 if(cue(/dimmed/)>=0){R(0,0,W,H,'rgba(0,0,0,.55)');}},
watchhit:t=>sc4(t+1,{land:-9,watch:1}),
stats(t){rootBg(t);R(0,0,W,H,'rgba(8,4,20,.5)');big(SPR.stand,52,126,1.7);for(let y=50;y<196;y+=5)R(22,mod(y+t*30,150)+48,62,1,'rgba(127,244,255,.3)');
 const k=Math.min(1,t*2);R(100,52,148*k,144,'rgba(10,26,50,.92)');R(100,52,148*k,2,'#62e6ff');R(100,196,148*k,2,'#62e6ff');if(k<1)return;
 g.font='700 12px Atkinson, sans-serif';g.fillStyle='#8ff0ff';g.fillText('DENNIS PIKE  Lv 1',110,68);
 [['MUSCLE',4],['SPEED',2],['GRIT',11],['NONSENSE',0]].forEach(([n,v],i)=>{if(t<.7+i*.45)return;const y=82+i*27;g.fillStyle='#f4eee2';g.fillText(n,110,y+6);g.fillText(String(v),232,y+6);R(110,y+11,128,7,'#20344f');R(110,y+11,128*v/12*Math.min(1,(t-.7-i*.45)*2),7,['#ff6a7a','#ffdc6a','#7ee08a','#d58cff'][i])})},
medal(t){voidBg(t,'#241238','#3a1e58');motes(t,'#ffdc6a',40,12);const k=pop_(t);at(128,96,k,()=>{P([[-34,-80],[-10,-80],[4,-30],[-16,-24]],'#a3243b');P([[34,-80],[10,-80],[-4,-30],[16,-24]],'#7a1830');E(0,10,46,46,'#8a6420');E(-1,9,43,43,'#e8c35a');E(0,10,33,33,'#b98a2e');
  R(-18,8,36,13,'#fbf4dc');R(-12,-2,24,10,'#fbf4dc');E(-12,22,6,6,'#3a2216');E(12,22,6,6,'#3a2216');E(8,-12,6,8,'#fbf4dc');R(3,-28,4,14,'#fbf4dc');R(10,-28,4,14,'#fbf4dc')});
 word('ACHIEVEMENT!',128,178,20,'#ffdc6a');cat(t,224,160,.4,t>1.5?1:0,false)},
seven(t){voidBg(t,'#2a0812','#3d0c1a');const cx=128,cy=100;glow(cx,cy,100,'255,60,80',.35);for(let i=0;i<60;i++){const q=i*.1047,on=i<60-mod(t*4,60);R(cx+Math.sin(q)*78-2,cy-Math.cos(q)*78-2,4,4,on?'#ff7a8a':'#4a1820')}
 word('7',cx,cy+32+(mod(t,1)<.15?-3:0),96,'#ffdc6a');word('DAYS',cx,cy+56,20,'#fff')},
stir(t){rootBg(t);smallDoor();big(SPR.kneel,196,140,1.1,0,true);big(SPR.rabD,58,150,1,1.5);E(120,184,100,16,'#b9b2a0');for(let i=0;i<70;i++){const x=32+rnd(i)*176,y=170+rnd(i+1)*24;glovePix(x,y,.75,i&1?'#e9e2d0':'#cfc7b4','#a89f8c')}
 for(let i=0;i<9;i++){const k=Math.max(0,Math.min(1,(t-1-i*.35)*2));if(k)put(GLV,44+i*21,186-k*(20+rnd(i)*16),Math.sin(t*5+i)*.2)}
 if(t>.5&&t<2)word('twitch.',90,130,13,'#fff')},
swarm(t){rootBg(t);smallDoor();big(SPR.rabD,150,166,1.4,1.5+Math.sin(t*14)*.05);swarm(t,150,174,26,52);big(SPR.stand,208,138,1.3,0,true);
 const k=Math.min(1,t/1.5);put(GLV,170-k*30,150-k*16);if(t>2)word('HEY.',212,92,14,'#fff')},
swing(t){rootBg(t);const a=Math.sin(t*5);
 {const[hx,hy]=armR(112,136,1.6,a*.15,a*1.2-.45,.25);put(SPR.box,hx+8,hy,a*1.6)}
 for(let i=0;i<10;i++){const k=mod(t*1.3+i/10,1),q=-2.6+rnd(i)*2.2;put(GLV,150+Math.cos(q)*k*140,120+Math.sin(q)*k*110+k*k*60,k*14+i)}
 swarm(t,120,184,18,44);if(mod(t,.63)<.3)word('SMACK',196,76,20,'#fff07a',.15)},
grab(t){rootBg(t);g.save();shake(t,8);big(SPR.kneel,118,162,1.7,.12+Math.sin(t*3)*.06);swarm(t,126,176,22,48);
 for(let i=0;i<8;i++)put(GLV,96+rnd(i)*56,118+rnd(i+1)*54+Math.sin(t*9+i)*3,rnd(i)*6);put(GLV,134,134+Math.sin(t*6)*3,1.2);g.restore();dmg(62,110,'-18',t-.2,'#ff6a7a')},
boss(t){rootBg(t);const k=Math.min(1,t/2.4);glow(150,100,90,'255,50,90',.25*k);if(k<1)for(let i=0;i<30;i++){const a=mod(t+rnd(i),1);put(GLV,150+(rnd(i)-.5)*200*(1-a),190-a*120*rnd(i+1),a*9)}
 put(HAND,150,200-k*102+Math.sin(t*2)*3,Math.sin(t)*.04);put(SPR.stand,36,148);swarm(t,150,190,12,40,.4);if(k>=1)word('THE BIG LEFT',128,68,19,'#ff7a8a')},
slam(t){t=mod(t,3.2);rootBg(t);R(200,70,56,6,'#5a3724');R(196,112,60,6,'#5a3724');g.save();shake(t,12);const k=Math.min(1,t/.45);
 put(HAND,40+k*62,112,-.9+k*2);big(SPR.stand,150+k*66,140-Math.sin(k*3)*34,1.1,k*4.2);
 for(let i=0;i<14;i++){const a=Math.max(0,t-.4);put(SPR.cup,212+(rnd(i)-.6)*a*90,90+rnd(i+1)*30+a*a*60*rnd(i+2),a*5+i)}
 g.restore();if(t<1.4)word('SLAP!',128,70,34,'#fff07a',-.12);dmg(206,100,'-38',t-.4,'#ff6a7a');big(SPR.rabD,52,180,1,1.5)},
lifted(t){voidBg(t,'#230a1c','#32102a');g.save();shake(t,7);const b=Math.sin(t*3)*4;put(HAND,128,128+b);big(SPR.stand,128,80+b,1.3,.1);
 for(let i=0;i<4;i++){R(78+i*3,106+i*13+b,100-i*6,11,'#e4ddcb');R(78+i*3,114+i*13+b,100-i*6,3,'#b9b09c')}put(SPR.jar,192,66+b,.3);g.restore();
 dmg(70,80,'-23',t-.2,'#ff6a7a');if(mod(t,1.6)<.6)word('GRRRL',62,140,15,'#ff9b4a',-.2)},
jam(t){voidBg(t,'#3a1c08','#4a260c');put(HAND,146,146,Math.sin(t*14)*.03);armR(62,126,1.7,0,-.92,.2,19);const tip=Math.min(2.4,t*2.4);big(SPR.jar,122+Math.sin(t)*2,50,2.2,tip);
 if(t>.8){const h=Math.min(130,(t-.8)*90);for(let i=0;i<5;i++){const x=104+i*12+Math.sin(i*3)*6;R(x,50,7,h*(.6+rnd(i)*.4),'#e88a20');E(x+3,50+h*(.6+rnd(i)*.4),6,8,'#e88a20');R(x+1,54,2,h*.4,'#ffc060')}
  E(128,150,Math.min(52,(t-1.6)*40)|0,Math.min(22,(t-1.6)*16)|0,'rgba(232,138,32,.8)')}
 const f=Math.max(0,t-1);{const fx=146+f*24,fy=58+f*f*40;L(fx,fy,fx+4,fy+16,'#140d1c',9);L(fx,fy,fx+4,fy+16,'#d99a76',6);E(fx+4,fy+16,2,2,'#f4d9cc')}if(t>2.2)word('STUCK!',128,196,26,'#ffc060')},
finish(t){rootBg(t);const hit=mod(t,.8),a=Math.min(1,hit/.25);E(160,186,56,10,'rgba(0,0,0,.45)');
 g.save();if(hit>.2&&hit<.35)g.translate(0,3);E(166,168-(hit>.25?0:4),40,hit>.25&&hit<.45?24:30,'#d9d2c0');for(let i=0;i<14;i++)put(GLV,140+rnd(i)*52,150+rnd(i+1)*36,rnd(i)*6);
 for(let i=0;i<9;i++)E(140+rnd(i+4)*52,150+rnd(i+5)*34,5,4,'rgba(232,138,32,.85)');g.restore();
 const q=-1.7+a*2.1;{const[hx,hy]=armR(104,136,1.55,a*.12,q,.2);put(SPR.box,hx+Math.cos(q)*9,hy+Math.sin(q)*9,q+1.57)}
 const n=Math.min(19,1+Math.floor(t/.8));word(String(n),216,90,36,'#fff07a');if(hit>.25&&hit<.55)word('THWAP',160,112,15,'#fff');if(t>15.2)word('+40 XP',128,44,22,'#7ff4ff')},
chest(t){rootBg(t);E(128,184,96,16,'#b9b2a0');for(let i=0;i<40;i++)glovePix(44+rnd(i)*168,174+rnd(i+1)*20,.65,'#d9d2c0','#a89f8c');
 const k=cue(/lid popped/);chestPix(128,144,k<0?0:Math.min(1,k*2),t);if(k<0&&mod(t,1)<.5)word('?',128,100,28,'#ffdc6a');big(SPR.stand,34,142,1.2);if(cue(/kazoo/)>=0)word('TOOT!',204,70,16,'#fff',.15)},
loot:t=>lootCards(t,[['gloves','Spare Kid|Gloves'],['fan','White Fan|??????'],['coins','Tart Coins|x3']]),
jacket(t){rootBg(t);big(SPR.rabD,150,168,1.6,1.5);P([[166,150],[214,146],[222,176],[176,182]],'#2f5d6b');P([[200,148],[214,146],[222,176],[206,178]],'#234651');
 big(SPR.rabD,150,166,1.6,1.5);big(SPR.kneel,70,150,1.45);if(cue(/laughed/)>=0&&mod(t,3)<1.8)word('heh.',176,112-mod(t,2)*8,13,'#fff')},
vigil(t){rootBg(t);R(0,0,W,H,'rgba(10,6,30,.4)');glow(100,156,60,'255,215,110',.25+Math.sin(t*3)*.08);big(SPR.rabD,158,174,1.3,1.5);big(SPR.kneel,90,154,1.4);put(SPR.box,108,176);
 put(SPR.watch,94,142);for(let i=0;i<16;i++){const k=mod(t*.4+i/16,1),a=i*.9+t;R(92+Math.cos(a)*46*(1-k),150+Math.sin(a)*30*(1-k)-k*10,2,2,'#ffe37a')}if(t>5)cat(t,210,56,.5,(t-5)*.3,false)},
flood(t){rootBg(t);smallDoor();const h=Math.min(34,t*4);for(let i=0;i<14;i++){const k=mod(t*1.4+i/14,1);R(196+rnd(i)*16-k*60,150+k*k*30,2,4,'#bfe6ff')}
 big(SPR.kneel,86,150,1.3);big(SPR.rabD,150,170,1.2,1.5);wave(t,208-h,2,'rgba(60,130,190,.8)','#bfe6ff',2.4);const hg=cue(/hinges/);if(hg>=0){splash(203,150,hg*.8);splash(186,160,hg*.6);const f=Math.min(1,hg);g.save();g.translate(203-f*90,132+f*f*50);g.rotate(-f*4);R(-13,-25,26,50,'#4a2c24');g.restore();R(190,106,26,54,'#2a6a9a');if(hg<1)word('BANG!',176,100,22,'#fff',-.15)}put(GLV,200-mod(t*14,200),208-h-3,Math.sin(t)*.3);put(GLV,230-mod(t*9+80,230),208-h+4,1.9)},
rising(t){rootBg(t);const h=Math.min(60,30+t*9);armR(108,132,1.5,0,-1.05,.2,14);big(SPR.rabD,142,62+Math.sin(t*3)*2,1.2,1.4);put(SPR.box,158,42,.2);
 wave(t,208-h,4,'rgba(29,74,114,.86)','#bfe6ff',3);ripple(108,210-h,t);for(let i=0;i<6;i++)glow(20+i*44,196,18,i&1?'255,95,210':'90,220,230',.35);},
swim(t){hall(t,t*40);wave(t,128,6,'#1d4a72','#8fd0ee',3);const b=Math.sin(t*5)*5;big(SPR.stand,100,146+b,1.3,.35);big(SPR.rabD,170,136+b,1.1,1.6);put(SPR.box,176,112+b,Math.sin(t*3)*.3);
 wave(t,160,9,'#17406a','#bfe6ff',4);ripple(84,164,t);ripple(150,170,t+.4);front(t,t*40)},
hallway(t){const off=t*30;sea(t,off);const y=146+Math.sin(t*2)*3,px=mod(330-off,420)-70;
 R(px,y-58,46,58,'#c79a3a');R(px+4,y-54,38,50,'#3a0c18');E(px+23,y-30,14,17,'#eab391');E(px+23,y-44,17,11,'#8a1a2a');P([[px+12,y-52],[px+17,y-64],[px+23,y-54],[px+29,y-64],[px+34,y-52]],'#e8c35a');
 E(px+17,y-31,2,2,'#111');E(px+29,y-31,2,2,'#111');R(px+18,y-21,10,3,'#c22b45');const cx=mod(440-off,420)-60;big(SPR2.clock,cx,140+y-146,1.3,.3);if(cue(/striking thirteen/)>=0&&mod(t,2)<1.2)word('BONG x13',Math.max(60,Math.min(196,cx)),96,13,'#ffdc6a');
 const tx=mod(560-off,420)-60;R(tx-22,y+8,44,5,'#e9e4d8');put(SPR.cup,tx-12,y,0);put(SPR.cup,tx+13,y,0,true);raft(t,128,166,true);front(t,off)},
door(t){sea(t,t*8);raft(t,128,148,true);front(t,t*8);if(mod(t,5)>2)word('water?',64,96,13,'#fff')},
growl(t){voidBg(t,'#0c2038','#102a4a');const p=Math.sin(t*5)*2;big(SPR.stand,128,206,4.2);glow(128,152,44+p*4,'255,215,100',.6);big(SPR.watch,128,152,2.6+p*.08);
 E(128,158,11,6,'#3a0a12');for(let i=-2;i<=2;i++)P([[128+i*4-2,153],[128+i*4+2,153],[128+i*4,158]],'#fff');
 wave(t,190,4,'rgba(20,60,100,.85)','#8fd0ee',2);if(mod(t,2)<1.1){word('GRRRRR',50,60+p,20,'#ff9b4a',-.2);word('rrr',214,96-p,16,'#ff9b4a',.2)}},
sharing(t){sea(t,t*8);raft(t,128,148,false);front(t,t*8);
 R(8,10,240,118,'#e8c35a');R(10,12,236,114,'#14264a');g.save();g.beginPath();g.rect(10,12,236,114);g.clip();big(SPR.rabD,184,92,1.6,.5);const k=mod(t,3);const x=60+Math.min(1,k/1.2)*84;
 P([[x-20,66],[x+16,74],[x-6,100]],'#f4cf6a');L(x-20,66,x-6,100,'#c98a3a',5);E(x-4,78,4,4,'#b9363a');E(x+2,86,3,3,'#b9363a');L(10,108,x-12,92,'#140d1c',15);L(10,108,x-12,92,'#eab391',11);L(10,108,(x-2)/2,100,'#7c2b30',14);E(x-10,92,8,7,'#eab391');g.restore();if(k>1.8)word('chew',216,38,13,'#fff')},
ears(t){voidBg(t,'#0c1c38','#112648');face(t,'soft',true);for(let i=0;i<8;i++){const k=mod(t*.14+i/8,1);g.globalAlpha=1-k;word(['name','birthday','mom','7','home','song','June','blue'][i],(i&1?30:226)+Math.sin(t+i)*8,200-k*180,13,'#c9b8ee');g.globalAlpha=1}},
chandelier(t){hall(t,0);R(0,0,W,H,'rgba(5,5,25,.3)');L(128,0,128,44,'#8a7a40',3);glow(128,86,80,'255,215,130',.3);E(128,108,86,11,'#8a6a2a');E(128,105,84,9,'#d9b85a');
 for(const d of[-78,-54,54,78]){R(128+d-2,88,5,14,'#f1ead9');E(128+d,84+(Math.floor(t*8+d)&1),2,4,'#ffcf5a')}
 const eyes=cue(/yellow eyes|parts of myself/),teeth=cue(/teeth/),gone=cue(/winked out/);
 if(gone<0){if(eyes>=0)for(const x of[118,138]){E(x,66,6,4,'#f4e85c');R(x,63,1,7,'#1b0f22')}if(teeth>=0)grin(128,75,teeth*1.5)}wave(t,170,4,'#17406a','#4f8fb8',1.8);raft(t,120,188,false)},
rise(t){const k=Math.min(1,t/2.2);sea(t,0);put(SPR2.mouse,188,236-k*128+Math.sin(t*2)*3,Math.sin(t)*.05);for(let i=0;i<3;i++)splash(150+i*40,170,mod(t*.8+i*.3,1.6));
 raft(t,70+(1-k)*30,156-Math.sin(k*3)*16,false);front(t,0)},
lecture(t){sea(t,0);put(SPR2.mouse,184,110+Math.sin(t*1.5)*2,.04);raft(t,70,152,false);front(t,0);
 R(20,56,118,58,'#f1ead9');P([[108,114],[134,114],[146,128]],'#f1ead9');g.font='700 11px Atkinson, sans-serif';g.fillStyle='#3a2216';const n=cue(/item nine/)>=0?9:cue(/item forty/)>=0?40:1;
 g.fillText('ITEM '+n+'.',28,72);for(let i=0;i<4;i++)R(28,80+i*8,100*Math.min(1,Math.max(0,mod(t*1.5,1)*4-i)),2,'#6d604e');
 for(let i=0;i<10;i++){const k=mod(t*.6+i/10,1);E(34+rnd(i)*30+Math.sin(k*9)*3,140-k*40,2+k*4,2+k*3,`rgba(240,245,255,${.5*(1-k)})`)}},
nod(t){voidBg(t,'#1c2a40','#22344e');const b=Math.abs(Math.sin(t*2.2))*7;g.save();g.translate(0,b);face(0,'tired');g.restore();word('mm-hm.',212,70,14,'#fff');word('zzz',40,60-mod(t*10,30),14,'#8fd0ee')},
sayit(t){sea(t,0);put(SPR2.mouse,188,110+(t>3?0:Math.sin(t*2)*2),t>3?0:.06);raft(t,84,152,false);front(t,0);
 const stop=cue(/The Mouse stopped/);if(cue(/seen a cat/)>=0&&stop<0){R(22,62,96,30,'#fff');P([[58,92],[78,92],[64,114]],'#fff');g.font='700 14px Atkinson, sans-serif';g.fillStyle='#140d1c';g.fillText('...a cat?',40,82)}else if(stop>=0){word('!',172,66,34,'#ff6a7a')}},
rage(t){voidBg(t,'#3a0610','#54101c');g.save();g.translate((rnd(t*40)-.5)*4,(rnd(t*41)-.5)*4);big(SPR2.mouse,128,124,1.9);
 for(const x of[101,154]){glow(x,95,20+Math.sin(t*9)*5,'255,40,60',.8)}g.restore();word('A CAT?!',128,198,28,'#fff')},
bite:c2(false,[['mouse',-3],['rage',0],['bite',.5]],1,2.8),
punch:c2(false,[['mouse',-3],['rage',0],['punch',.6]],1,2.8),
under(t){sea(t,0);for(let i=0;i<1;i++){const x=mod(t*80,380)-60;E(x,188,52,11,'rgba(3,8,20,.8)');E(x-60,190,22,4,'rgba(3,8,20,.8)');E(x+46,182,11,9,'rgba(3,8,20,.8)')}
 raft(t,128,148,false);front(t,0);const x=mod(t*80,380)-60;E(x,194,44,8,'rgba(2,5,14,.75)');E(x+36,192,3,2,'#ff4466');word('...',128,70,24,'#fff')},
tail(t){const off=t*5,k=Math.min(1,t/1.1);sea(t,off);put(SPR2.mouse,204,112+Math.sin(t*2.2)*2,-.12);
 const spin=Math.sin(t*1.8)*.22;put(SPR.rabD,46,136,1.45+spin);put(SPR2.door,40,150,spin*.4);
 const x=150-k*40,y=136-Math.sin(k*2.2)*62;
 let px=196,py=168;for(let i=1;i<=14;i++){const q=i/14,nx=196-q*66,ny=168-Math.sin(q*1.9)*72;L(px,py,nx,ny,'#140d1c',Math.round(10-i*.4));L(px,py,nx,ny,'#c77d86',Math.round(8-i*.4));px=nx;py=ny}
 for(let i=0;i<3;i++)L(x+24+i*7,y-6+i*9,x+44+i*7,y+i*9,'#fff',2);
 big(SPR.stand,x,y,1.45,-.4-k*.9);front(t,off);for(let i=0;i<10;i++)R(96+i*7,176-mod(t*30+i*13,26),2,3,'#dff6ff');
 if(t>.3)word('-38',74,62,20,'#ff6a7a');if(t<1.4)word('THWACK!',140,32,20,'#fff07a',-.08)},
clock(t){t=mod(t,5);sea(t,0);const k=Math.min(1,Math.max(0,t-.8)/1.4),x=104+k*k*60;put(SPR2.mouse,198+(k>=1?Math.sin(t*20)*Math.max(0,3-t):0),112,k>=1?.3:0);
 big(SPR2.clock,x,136,1.9,1.45+Math.sin(t*3)*.05);big(SPR.stand,x-48,156,1,.5);front(t,0);if(k>=1){if(t<3.6)word('BONG',128,70+Math.sin(t*9)*3,30,'#ffdc6a');dmg(200,70,'-16',t-2.2,'#fff07a')}},
jam2(t){t=mod(t,3.6);sea(t,0);g.save();shake(t,9);put(SPR2.mouse,166,118,-.35);for(let i=0;i<24;i++){const q=rnd(i)*6.28,r=Math.min(1,t/1.4)*(30+rnd(i+1)*110);L(150+Math.cos(q)*r,110+Math.sin(q)*r+r*r*.003,150+Math.cos(q)*r+Math.cos(q+t*4)*9,110+Math.sin(q)*r+Math.sin(q+t*4)*9,'#6e4429',3)}
 raft(t,56,148,false,-1);big(SPR.stand,104,150,1,1.3);g.restore();front(t,0);if(t>1.5){const y=Math.sin(t*7)*4;R(132,128+y,22,11,'#d8d2c8');R(132,136+y,22,3,'#554');R(138,129+y,8,3,'#c22b45')}dmg(70,110,'-21',t-1.5,'#ff6a7a')},
fading(t){const k=Math.min(1,t/8);voidBg(t*.2,'#10202c','#14283a');face(0,'sigh',true);R(0,0,W,H,`rgba(90,100,120,${.35*k})`);
 for(let i=0;i<9;i++){const v=Math.round(k*64*(1-i/9));R(0,0,v,H,'rgba(0,0,0,.12)');R(W-v,0,v,H,'rgba(0,0,0,.12)');R(0,0,W,v*.7,'rgba(0,0,0,.12)');R(0,H-v*.7,W,v*.7,'rgba(0,0,0,.12)')}},
rescue(t){R(0,0,W,H,'#0c3048');dither(0,60,'#2a6a90');for(let i=0;i<6;i++)P([[i*50,0],[i*50+18,0],[i*50-20,208],[i*50-50,208]],'rgba(160,220,255,.07)');
 const y=Math.min(168,120+t*24),grab=t>2.2,ry=grab?168-Math.min(30,(t-2.2)*20):y;big(SPR.rabD,140,ry+10,1.3,.2+Math.sin(t)*.1);
 const hy=grab?ry-34:Math.min(ry-34,t*46+20);
 {const bx=104,by=74,an=Math.atan2(hy-(by-18),142-(bx+18));armed(SPR.noR,bx,by,2,.4,9,-9,an,.1,Math.max(10,Math.hypot(142-bx-18,hy-by+18)/4));
  R(36,by+44,104,13,'#7a4a2c');R(36,by+44,104,3,'#a56a3c');R(136,by+44,4,13,'#3a2216')}
 for(let i=0;i<20;i++){const b=mod(rnd(i)*H-t*(20+rnd(i+1)*30),H);E(128+(rnd(i+2)-.5)*90,b,2,2,'rgba(200,240,255,.6)')}if(grab)word('GOT YOU.',60,84,19,'#fff')},
looming(t){sky(['#1a0612','#3a0c22','#5a1a3a'],140);const k=Math.min(1,t/3);big(SPR2.mouse,142,150-k*66,1.3+k*.55,-.1);for(const x of[120,162])glow(x,150-k*66-44,12,'255,40,60',.7);
 wave(t,166,4,'#17406a','#4f8fb8',1.8);R(0,170,W,38,'rgba(0,0,0,.35)');raft(t,62,184,false);for(let i=0;i<30;i++)R(40+rnd(i)*190,mod(rnd(i+1)*170+t*90,170),1,5,'#aee3ff')},
jaws(t){R(0,0,W,H,'#2a0410');const k=Math.min(1,Math.max(0,t-.8)/.5);E(128,104,126,100,'#7a1e36');E(128,110,100,80,'#3a0818');E(128,176,70,28,'#b8435c');
 if(k<1){big(SPR.stand,128,128,1.2-k*.3,.2);big(SPR.rabD,150,166,.9,1.5)}
 const top=-20+k*122,bot=228-k*122;for(let i=0;i<10;i++){const x=i*28-6;P([[x,0],[x+26,0],[x+26,top],[x+13,top+34],[x,top]],i===4||i===5?'#f7f1dc':'#d9d0b8');P([[x,208],[x+26,208],[x+26,bot],[x+13,bot-30],[x,bot]],'#c9c0a8')}
 if(k>=1){R(0,0,W,H,'rgba(0,0,0,'+Math.min(.95,(t-1.3)*2)+')')}if(t>1.3&&t<3)word('CHOMP',128,112,36,'#ff7a8a')},
sigh(t){voidBg(t,'#2a0616','#38101e');face(t,t<2?'hurt':'sigh');for(let i=0;i<9;i++){const x=i*30-4;P([[x,0],[x+26,0],[x+13,26]],'#e9e4cf');P([[x,208],[x+26,208],[x+13,186]],'#d9d0b8')}
 if(t<2.5)word('1 HP',214,60,22,'#ff7a8a');else word('*sigh*',204,66,16,'#fff')},
letgo(t){sea(t,0);put(SPR2.mouse,190,108+Math.sin(t*2)*3,t<2?-.1:.12);raft(t,82,152,false,t<2?-1:0);front(t,0);
 if(t<2){const k=t/2;put(SPR.stand,190-k*108,124-Math.sin(k*3.14)*50,k*6)}word('?',190,40+Math.sin(t*3)*3,26,'#fff')},
lid(t){voidBg(t,'#0d2438','#123150');motes(t,'#7ff4ff',24,9);face(t,'grim',true);const k=Math.min(1,t/1.5);
 L(20,208,122,170,'#140d1c',20);L(20,208,122,170,'#eab391',15);L(20,208,70,190,'#7c2b30',19);E(122,169,11,9,'#eab391');E(180,168,66,15,'#a9855a');E(180,164,64,14,'#e3c496');E(180,164,22,5,'#b9363a');
 if(k>=1){glow(180,164,54,'120,240,255',.55);for(let i=0;i<10;i++){const a=t*5+i*.63;R(180+Math.cos(a)*72,164+Math.sin(a)*22,3,3,'#7ff4ff')}}},
toss(t){sea(t,0);put(SPR2.mouse,196,108,-.14);E(204,128,12,9,'#3a1420');const k=mod(t,2.2)/1.5;raft(t,66,152,false,k<.45?1:0);front(t,0);
 if(k<1){const x=60+k*120,y=132-Math.sin(k*3.14)*66+k*4;for(let i=1;i<9;i++)E(x-i*9,y+Math.sin(k*3.14)*i*.6,Math.max(1,9-i),2,`rgba(120,240,255,${.75-i*.08})`);E(x,y,13,4+Math.abs(Math.sin(t*20))*2,'#e3c496');E(x,y,5,2,'#b9363a')}
 streaks(t,190,108)},
hit:c2(true,[['rage',0],['lid',-3],['hit',.3]]),
beaten(t){sea(t,0);big(SPR2.mouse,190,156,.9,3.14);front(t,0);raft(t,62,160,false);
 const wx=150,wy=62+Math.sin(t*2)*5;for(let i=0;i<9;i++)E(62+(wx-62)*i/9,132+(wy-132)*i/9-Math.sin(i/9*3.14)*16,2,2,'#e8c35a');glow(wx,wy,34,'255,215,100',.6);big(SPR.watch,wx,wy,2,Math.sin(t*9)*.12);
 E(wx,wy+6,10,7+Math.sin(t*8)*3,'#3a0a12');for(let i=-2;i<=2;i++)P([[wx+i*4-2,wy],[wx+i*4+2,wy],[wx+i*4,wy+6]],'#fff');
 R(48,54,160,26,'#e8c35a');R(50,56,156,22,'#1a0a14');g.font='700 13px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#ffdc6a';g.fillText('FEED?  +300 XP',128,72);g.textAlign='left'},
refuse(t){voidBg(t,'#0c2038','#102a4a');face(t,'grim',true);const j=Math.sin(t*26)*(t<2?2:0);E(128+j,176,30,26,'#8a6420');E(128+j,176,26,22,'#e8c35a');
 for(let i=0;i<4;i++){R(88+j,160+i*11,70,10,'#140d1c');R(89+j,161+i*11,68,8,'#f1ead9')}if(t<2.5)word('SNAP!',206,150,20,'#fff07a',.2);else word('No.',210,80,24,'#fff')},
victory(t){sea(t,0);burst(84,130,t,'rgba(255,230,120,.09)','255,230,130');raft(t,84,152,false);big(SPR2.mouse,204,172,.7,.3);big(SPR.chair,204,186,1.2,.3);front(t,0);
 word('VICTORY',128,68+Math.sin(t*3)*2,30,'#ffdc6a');dmg(128,156,'+100 XP',mod(t,3),'#7ff4ff');if(cue(/LEVEL UP/)>=0){for(let i=0;i<30;i++){const x=50+rnd(i)*70,y=180-mod(t*60+i*19,150);R(x,y,2,8,'#ffe37a')}word('LEVEL UP!',128,116,22,'#7ff4ff')}},
points(t){voidBg(t,'#101c48','#18265a');big(SPR.stand,128,144,1.8);motes(t,'#7ff4ff',30,14);
 [['MUSCLE',54,96,4,5,/into Muscle/],['GRIT',206,96,11,12,/into Grit/],['NONSENSE',128,54,0,1,/third point moved/]].forEach(([n,x,y,a,b,d],i)=>{const on=cue(d)>=0;glow(x,y,34,on?'120,255,170':'120,200,255',.6);R(x-36,y-16,72,36,on?'#7ee08a':'#62e6ff');R(x-34,y-14,68,32,'#0c1830');g.font='700 10px Atkinson, sans-serif';g.textAlign='center';g.fillStyle='#f4eee2';g.fillText(n,x,y-2);g.font='700 14px Atkinson, sans-serif';g.fillText(on?`${a} → ${b}`:String(a),x,y+13);g.textAlign='left'});
 if(cue(/third point moved/)>=0)cat(t,214,150,.6,1,false)},
tin(t){sea(t,0);big(SPR2.mouse,194,128,1,.1);big(SPR.chair,196,182,1.6,.1);front(t,0);raft(t,56,168,false);
 const k=Math.min(1,t/2),x=170-k*66,y=130-Math.sin(k*3.14)*26;glow(x,y,26,'255,215,100',.6);R(x-13,y-9,26,18,'#8f96a8');R(x-13,y-9,26,5,'#c9cede');R(x-3,y-5,6,6,'#e8c35a');if(cue(/kazoo/)>=0)word('TOOT!',104,80,17,'#fff')},
loot2:t=>lootCards(t,[['whisker','Mouse|Whisker'],['book','A Very|Dry History'],['coins','Tart Coins|+2']]),
shore:c2(true,[['rage',0],['hit',-9],['shore',.2]]),
dodo(t){sky(['#1a1438','#3a2458','#7a3a6a','#c9707a'],132);R(0,132,W,76,'#8b8798');R(0,132,W,6,'#b7b2c2');for(let i=0;i<60;i++)R(rnd(i)*W,140+rnd(i+1)*66,2,1,'#6d6a7a');
 big(SPR2.dodo,128,130+(Math.floor(t*5)&1)*2,2.2);if(mod(t,1.4)<.8)word('TWEEET!',196,50,19,'#fff',.15);
 E(34,168,13,9,'#4f8a5a');E(34,152,8,8,'#5fa06a');R(30,150,2,2,'#111');R(37,150,2,2,'#111');R(22,170,26,4,'#a5673f');
 for(const x of[62,222]){E(x,184,13,8,'#c2452f');for(const d of[-15,15]){E(x+d,177+Math.sin(t*8+d)*2,5,4,'#e0604a')}R(x-4,174,2,5,'#111');R(x+3,174,2,5,'#111')}
 E(196,164,14,11,'#e9d9a8');E(204,150,8,8,'#f1e6bc');P([[210,148],[220,152],[210,155]],'#e8923a');E(202,148,3,3,'#3a1a4a');
 if(cue(/pointed the whistle/)>=0){R(0,0,W,H,'rgba(20,0,20,.35)');glow(128,190,40,'255,215,100',.6);big(SPR.watch,128,190,1.8)}}
};
