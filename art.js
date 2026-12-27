// Pixel art engine: everything is drawn on a 256x208 grid with hard edges.
const W=256,H=208;
let g;
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)};
function E(cx,cy,rx,ry,c){g.fillStyle=c;for(let y=-ry;y<=ry;y++){const s=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/((ry+.4)*(ry+.4)))));g.fillRect((cx-s)|0,(cy+y)|0,s*2+1,1)}}
function P(pts,c){g.fillStyle=c;const ys=pts.map(p=>p[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++){const xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],m=y+.5;if((a[1]<=m&&b[1]>m)||(b[1]<=m&&a[1]>m))xs.push(a[0]+(m-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)g.fillRect(Math.round(xs[i]),y,Math.round(xs[i+1])-Math.round(xs[i]),1)}}
function L(x0,y0,x1,y1,c,t=1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1;for(let i=0;i<=n;i++)R(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t,c)}
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const mod=(a,b)=>((a%b)+b)%b;
function glow(x,y,r,rgb,a){for(let i=3;i>0;i--)E(x,y,Math.round(r*i/3),Math.round(r*i/3),`rgba(${rgb},${a/3})`)}
function dither(y,h,c){g.fillStyle=c;for(let j=0;j<h;j++)for(let x=(j&1);x<W;x+=2)if(rnd(x*7+j*13)<1-j/h)g.fillRect(x,y+j,1,1)}
function sky(cols,h){const n=cols.length,b=h/n;cols.forEach((c,i)=>{R(0,i*b,W,b+1,c);if(i)dither(i*b,6,cols[i-1])})}

// Sprites are drawn once, then given a dark outline and a rim light.
function sprite(w,h,draw,line='#140d1c'){const c=document.createElement('canvas');c.width=w;c.height=h;const keep=g;g=c.getContext('2d');draw();g=keep;
 const x=c.getContext('2d'),d=x.getImageData(0,0,w,h),s=d.data,o=new Uint8ClampedArray(s),lc=parseInt(line.slice(1),16),A=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&s[(j*w+i)*4+3]>200;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;
  if(!A(i,j)){if(A(i-1,j)||A(i+1,j)||A(i,j-1)||A(i,j+1)){o[k]=lc>>16;o[k+1]=(lc>>8)&255;o[k+2]=lc&255;o[k+3]=255}}
  else if(!A(i-1,j)||!A(i,j-1)){o[k]=Math.min(255,s[k]+45);o[k+1]=Math.min(255,s[k+1]+45);o[k+2]=Math.min(255,s[k+2]+60)}}
 d.data.set(o);x.putImageData(d,0,0);return c}
const put=(s,x,y,rot=0,flip=false)=>{s=dennis(s);g.save();g.translate(Math.round(x),Math.round(y));if(rot)g.rotate(rot);if(flip)g.scale(-1,1);g.drawImage(s,-s.width>>1,-s.height>>1);g.restore()};

function head(x,y,mood){ // Dennis head. mood: calm shock angry sad smile shut pain
 E(x,y,8,9,'#d99a76');E(x-1,y-1,7,8,'#eab391');
 R(x-9,y-6,4,9,'#4a3527');R(x+6,y-6,3,8,'#4a3527');E(x,y-8,8,3,'#4a3527');R(x-3,y-10,7,2,'#e4ab8a');
 R(x-9,y-1,2,4,'#8d7a6c');
 const br='#3a281e';
 if(mood==='angry'||mood==='pain'){R(x-5,y-4,2,1,br);R(x-3,y-3,3,1,br);R(x+2,y-3,3,1,br);R(x+5,y-4,2,1,br)}
 else if(mood==='sad'){R(x-5,y-2,2,1,br);R(x-3,y-3,3,1,br);R(x+2,y-3,3,1,br);R(x+5,y-2,2,1,br)}
 else if(mood==='shock'){R(x-4,y-4,4,1,br);R(x+3,y-4,4,1,br)}
 else{R(x-4,y-3,4,1,br);R(x+3,y-3,4,1,br)}
 if(mood==='shock'){R(x-4,y-2,3,3,'#fff');R(x+3,y-2,3,3,'#fff');R(x-3,y-1,1,1,'#111');R(x+4,y-1,1,1,'#111')}
 else if(mood==='shut'){R(x-4,y,3,1,br);R(x+3,y,3,1,br)}
 else if(mood==='pain'){L(x-4,y-2,x-2,y,br);L(x-2,y,x-4,y+1,br);L(x+6,y-2,x+4,y,br);L(x+4,y,x+6,y+1,br)}
 else if(mood==='smile'){R(x-4,y,1,1,'#221');R(x-3,y-1,2,1,'#221');R(x+3,y-1,2,1,'#221');R(x+5,y,1,1,'#221')}
 else{R(x-3,y-1,2,2,'#221');R(x+4,y-1,2,2,'#221');if(mood!=='angry'){R(x-4,y+1,3,1,'#c98f72');R(x+3,y+1,3,1,'#c98f72')}}
 R(x+1,y,2,4,'#c98a68');
 for(let i=0;i<26;i++)R(x-6+(rnd(i)*13|0),y+4+(rnd(i+9)*4|0),1,1,'#8a6654');
 const m='#6a2a28';
 if(mood==='shock')E(x+1,y+6,2,2,'#4b1f22');
 else if(mood==='angry'){R(x-2,y+5,6,2,'#4b1f22');R(x-1,y+5,4,1,'#f0e6da')}
 else if(mood==='pain'){R(x-3,y+5,8,3,'#4b1f22');R(x-2,y+5,6,1,'#fff')}
 else if(mood==='sad'){R(x-1,y+5,4,1,m);R(x-2,y+6,1,1,m);R(x+3,y+6,1,1,m)}
 else if(mood==='smile'){R(x-3,y+5,1,1,m);R(x-2,y+6,6,1,m);R(x+4,y+5,1,1,m)}
 else R(x-1,y+6,5,1,m)}
function torso(x,y,jacket){const a=jacket?'#2f5d6b':'#7c2b30',b=jacket?'#234651':'#5c1f26',hi=jacket?'#3d7585':'#9a3a3b';
 P([[x-10,y],[x+10,y],[x+12,y+22],[x-11,y+22]],a);P([[x+3,y],[x+10,y],[x+12,y+22],[x+4,y+22]],b);R(x-8,y+2,3,17,hi);
 P([[x-4,y],[x+5,y],[x+1,y+6]],'#e9d9c0');
 if(jacket){R(x,y+6,1,16,'#c9c9c9');R(x-8,y+9,5,4,'#e8c35a')}else{R(x,y+6,1,8,b);R(x-7,y+8,6,4,'#e8c35a');R(x-6,y+9,4,1,'#7c2b30');for(let i=0;i<9;i++)R(x-7+(rnd(i+3)*15|0),y+12+(rnd(i+40)*8|0),1+(i&1),1,'#c2632f')}
 R(x-11,y+20,23,2,'#241a22')}
function cap(x,y){E(x,y,8,4,'#b9363a');R(x-8,y,17,3,'#b9363a');if(!PEAKLESS)R(x+4,y+2,10,2,'#8a272d');R(x-1,y-2,3,3,'#e8c35a')}
let GLOVED=false,PEAKLESS=false;
function dStand(jacket,skip,mood='calm',step=0){return sprite(48,74,()=>{const x=23;head(x,15,mood);cap(x,7);torso(x,25,jacket);
 if(skip!=='L'){P([[x-10,26],[x-15,30],[x-15,45],[x-11,45],[x-8,32]],jacket?'#2f5d6b':'#7c2b30');E(x-13,47,2,3,'#eab391')}
 if(skip!=='R'){P([[x+10,26],[x+15,30],[x+17,44],[x+13,45],[x+8,33]],jacket?'#234651':'#5c1f26');E(x+15,46,2,3,GLOVED?'#d8d0bc':'#d99a76')}
 const lu=step===1?3:0,ru=step===2?3:0;
 if(step>2){const d=step===3?1:-1; // running: one knee up in front, the other leg kicked out behind
  P([[x-10,47],[x+1,47],[x-d*2-4,58],[x-d*2-12,57]],'#3b4466');P([[x-d*2-12,56],[x-d*2-4,58],[x-d*9-5,66],[x-d*9-12,63]],'#3b4466');
  P([[x,47],[x+11,47],[x+d*9+9,61],[x+d*9+2,63]],'#2d3452');
  R(x-d*9-14,63,10,4,'#d8d2c8');R(x+d*9+2,61,10,4,'#bdb6ad');return}
 P([[x-10,47],[x,47],[x-2-lu,66-lu],[x-8-lu,66-lu]],'#3b4466');P([[x,47],[x+11,47],[x+9+ru,66-ru],[x+3+ru,66-ru]],'#2d3452');R(x-6,56,3,1,'#59648c');
 R(x-11-lu,66-lu,10,4,'#d8d2c8');R(x+3+ru,66-ru,10,4,'#bdb6ad');R(x-11-lu,69-lu,10,1,'#554');R(x+3+ru,69-ru,10,1,'#554')})}
function dKneel(skip,mood='calm'){return sprite(58,60,()=>{const x=26;head(x,13,mood);cap(x,5);torso(x,23,false);
 P([[x+9,25],[x+19,35],[x+25,39],[x+23,43],[x+14,39],[x+7,31]],'#7c2b30');E(x+25,42,3,2,GLOVED?'#fbf7ee':'#eab391');
 if(skip!=='L'){P([[x-10,25],[x-15,32],[x-13,44],[x-9,44],[x-8,31]],'#5c1f26');E(x-11,46,2,3,GLOVED?'#d8d0bc':'#d99a76')}
 P([[x-10,44],[x+10,44],[x+19,48],[x+17,55],[x+1,52]],'#3b4466');P([[x-10,44],[x,46],[x-6,55],[x-20,55],[x-20,50]],'#2d3452');
 R(x+14,53,10,4,'#d8d2c8');R(x-24,52,7,5,'#bdb6ad')})}
function rabbit(dead){return sprite(52,76,()=>{const x=26;
 P([[x-9,26],[x-13,4],[x-9,0],[x-5,4],[x-3,24]],'#e6e1ea');P([[x-8,22],[x-10,7],[x-8,5],[x-6,20]],'#d78a9c');
 P([[x+3,24],[x+6,8],[x+11,6],[x+10,12],[x+7,13],[x+12,15],[x+9,26]],'#d3cdda');P([[x+5,22],[x+7,10],[x+9,10],[x+7,22]],'#c7778c');
 E(x,31,11,10,'#e6e1ea');E(x+3,33,8,7,'#d3cdda');E(x-3,37,6,4,'#f5f2f7');R(x-1,34,3,2,'#c96a82');R(x-3,39,7,1,'#77687f');R(x-1,40,2,2,'#fff');
 if(dead){for(const ex of[x-6,x+5]){L(ex-3,29,ex,31,'#5a1f33');L(ex,31,ex+3,29,'#5a1f33')}}else{E(x-5,29,2,2,'#b02a4e');R(x-6,28,1,1,'#fff');R(x+3,30,5,1,'#5a1f33')}
 L(x-12,35,x-21,33,'#fff');L(x-12,37,x-21,39,'#fff');L(x+12,35,x+21,33,'#cfc9d6');
 P([[x-11,41],[x+11,41],[x+13,61],[x-13,61]],'#a3243b');P([[x+3,41],[x+11,41],[x+13,61],[x+5,61]],'#7a1830');R(x-9,43,3,15,'#c73b51');
 P([[x-6,41],[x+6,41],[x,52]],'#f1ead9');P([[x-7,39],[x-1,42],[x-6,46]],'#fff');P([[x+7,39],[x+1,42],[x+6,46]],'#ddd');
 for(let i=0;i<3;i++)R(x-1,52+i*3,2,2,'#e8c35a');L(x,53,x+9,57,'#e8c35a');E(x+10,58,3,3,'#e8c35a');R(x+9,57,2,2,'#fff6c8');
 P([[x-11,43],[x-19,55],[x-15,58],[x-8,49]],'#a3243b');E(x-17,58,3,3,'#e6e1ea');P([[x+11,43],[x+19,54],[x+15,58],[x+8,49]],'#7a1830');E(x+17,58,3,3,'#d3cdda');
 E(x-7,67,5,7,'#d3cdda');E(x+7,67,5,7,'#c4bdcc');E(x-10,72,8,3,'#f5f2f7');E(x+10,72,8,3,'#e6e1ea')})}
let SPR;
function rabbitBack(){return sprite(52,76,()=>{const x=26;
 P([[x-9,26],[x-13,4],[x-9,0],[x-5,4],[x-3,24]],'#d3cdda');P([[x+3,24],[x+6,8],[x+11,6],[x+10,12],[x+7,13],[x+12,15],[x+9,26]],'#c4bdcc');
 E(x,31,11,10,'#d3cdda');E(x-3,28,7,5,'#e6e1ea');
 P([[x-11,41],[x+11,41],[x+13,61],[x-13,61]],'#7a1830');P([[x-11,41],[x-3,41],[x-5,61],[x-13,61]],'#a3243b');L(x,42,x,60,'#5a1022',1);R(x-7,52,14,3,'#e8c35a');
 P([[x-11,43],[x-19,55],[x-15,58],[x-8,49]],'#a3243b');P([[x+11,43],[x+19,54],[x+15,58],[x+8,49]],'#7a1830');E(x-17,58,3,3,'#d3cdda');E(x+17,58,3,3,'#c4bdcc');
 E(x,59,5,5,'#fff');E(x-7,67,5,7,'#d3cdda');E(x+7,67,5,7,'#c4bdcc')})}
let SOOT=null;
function sooty(s){if(!SOOT){SOOT=document.createElement('canvas');SOOT.width=s.width;SOOT.height=s.height;const c=SOOT.getContext('2d');c.drawImage(s,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(14,10,16,.78)';c.fillRect(0,0,s.width,s.height);c.fillStyle='#fff';
 }return SOOT}
function initSprites(){SPR={stand:dStand(false),noR:dStand(false,'R'),noL:dStand(false,'L'),kneelNoL:dKneel('L'),kneel:dKneel(),rab:rabbit(false),rabD:rabbit(true),rabB:rabbitBack(),
 car:sprite(128,66,()=>{
  P([[6,34],[18,30],[34,12],[80,10],[98,28],[118,33],[122,40],[121,52],[5,52],[3,40]],'#b9aa8c');
  P([[6,42],[121,42],[121,52],[5,52]],'#8f8069');R(8,40,112,1,'#d9ccb0');
  P([[24,30],[37,15],[56,15],[56,30]],'#20304d');P([[60,15],[78,14],[92,29],[60,30]],'#20304d');
  L(28,28,39,17,'#6f8fc0',2);L(66,27,76,17,'#6f8fc0',2);L(57,14,57,50,'#6d604e');R(46,35,7,2,'#4d4436');R(64,35,7,2,'#4d4436');
  E(48,23,5,6,'#eab391');R(43,16,11,4,'#b9363a');R(50,20,7,2,'#8a272d');R(49,22,2,1,'#221');R(42,28,13,3,'#7c2b30');
  P([[46,10],[52,1],[72,1],[78,10]],'#e8c35a');R(50,4,26,5,'#b9363a');E(56,6,2,1,'#f3e3a0');E(66,6,2,1,'#f3e3a0');
  R(116,35,6,6,'#fff3b0');R(3,37,5,7,'#d8323c');R(1,50,16,4,'#4a4450');R(110,50,16,4,'#4a4450');
  for(let i=0;i<60;i++)R(8+(rnd(i)*108|0),43+(rnd(i+70)*8|0),1,1,'#9a5a32');
  E(28,52,14,12,'#1b1620');E(96,52,14,12,'#1b1620')}),
 wheel:sprite(24,24,()=>{E(12,12,10,10,'#232029');E(12,12,6,6,'#9a97a3');E(12,12,2,2,'#56525e');R(11,6,2,5,'#56525e')}),
 chair:sprite(34,40,()=>{R(6,2,22,22,'#6d3b7a');R(9,5,16,15,'#8c51a0');R(3,20,6,12,'#53295e');R(25,20,6,12,'#53295e');R(7,24,20,8,'#8c51a0');R(5,32,4,7,'#4a2c1c');R(25,32,4,7,'#4a2c1c')}),
 skel:sprite(36,44,()=>{R(4,14,28,22,'#3f5c46');R(2,26,6,12,'#2f4735');R(28,26,6,12,'#2f4735');E(18,9,7,7,'#e9e4cf');R(14,14,9,4,'#e9e4cf');R(14,8,3,3,'#222');R(20,8,3,3,'#222');R(15,16,7,1,'#555');for(let i=0;i<4;i++)R(12,20+i*3,13,1,'#e9e4cf');R(17,19,2,13,'#e9e4cf');L(12,31,8,42,'#e9e4cf',2);L(23,31,29,41,'#e9e4cf',2)}),
 piano:sprite(46,40,()=>{R(3,3,40,28,'#3a2216');R(3,3,40,4,'#5a3724');R(7,10,32,9,'#4c2d1c');R(4,21,38,6,'#f0e9da');for(let i=0;i<12;i++)R(6+i*3,21,2,3,'#1a141a');R(6,31,4,8,'#3a2216');R(36,31,4,8,'#3a2216')}),
 cup:sprite(24,18,()=>{P([[3,3],[17,3],[14,13],[6,13]],'#e9eef7');R(5,6,11,2,'#4668b0');R(17,5,4,2,'#e9eef7');R(20,6,2,5,'#e9eef7');R(17,10,4,2,'#e9eef7');R(2,14,17,2,'#cdd4e4')}),
 jar:sprite(20,26,()=>{R(4,6,12,18,'#d9872c');R(5,2,10,5,'#c9c2b0');R(5,12,10,8,'#f1ead9');R(8,9,3,12,'#eab391');R(8,9,3,2,'#f7d9c4')}),
 box:sprite(26,12,()=>{P([[2,6],[13,2],[24,6],[13,10]],'#e3c496');P([[2,6],[13,10],[13,11],[2,8]],'#a9855a');E(13,6,4,2,'#b9363a')}),
 watch:sprite(20,22,()=>{R(8,1,4,4,'#c79a3a');E(10,12,8,8,'#e8c35a');E(10,12,6,6,'#fbf4dc');L(10,12,10,8,'#222');L(10,12,13,13,'#a3243b')})
}}

function grin(x,y,a){if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);
 for(const dx of[-9,9]){E(x+dx,y-9,4,3,'#f4e85c');R(x+dx,y-11,1,5,'#1b0f22')}
 P([[x-17,y],[x-8,y+3],[x+8,y+3],[x+17,y],[x+10,y+9],[x,y+11],[x-10,y+9]],'#f7f3e3');
 L(x-12,y+5,x+12,y+5,'#6b4a78');for(let i=-12;i<=12;i+=4)L(x+i,y+2,x+i,y+9,'#6b4a78');
 g.restore()}