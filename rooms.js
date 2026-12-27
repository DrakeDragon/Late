// The rooms of the house, each with its own look: inside views (rmIn) and walking outsides (rmHouse).
const RM=['Kitchen','Moss Garden','Rose Room','Gatehouse','Shallows','Tulgey Wood','Lunchroom'];
function rmRose(x,y,r=5,c='#f4f0e6'){E(x,y,r+1,r+1,'#140d1c');E(x,y,r,r,c);E(x,y,r*.5,r*.5,c==='#f4f0e6'?'#d8d0c0':'#8a1830');E(x+r*.15,y-r*.1,r*.2,r*.2,c)}
function rmOyster(x,y,k=1,open=0){E(x,y,8*k,4*k,'#140d1c');E(x,y,7*k,3*k,'#b8b0c0');E(x,y-3*k-open*2,7*k,3*k,'#d8d0e0');E(x,y-1*k,1.6*k,1.6*k,'#fff')}
function rmStone(y1,y2,a,b){R(0,y1,256,y2-y1,a);for(let r=0;r<(y2-y1)/18;r++)for(let c=-1;c<8;c++)R(c*38+(r&1)*19,y1+r*18,36,16,b)}
function rmIn(t,n){
 if(n==='Kitchen'){rmStone(0,166,'#3a2420','#7a4a3a');R(0,166,256,42,'#5a4a42');for(let x=0;x<256;x+=28)L(x,166,x-14,208,'#4a3a34',2);
  R(14,96,70,70,'#140d1c');R(17,99,64,67,'#3a3848');R(30,128,38,24,'#140d1c');E(49,146,12,8+Math.sin(t*9),'#ff8a2a');E(49,149,6,5,'#ffd45a');R(12,92,74,8,'#6a687a');potNow(t,49,74);
  L(100,30,240,30,'#2a2030',4);[[120,9],[152,12],[186,8],[216,10]].forEach(([x,r])=>{L(x,30,x,48,'#2a2030',2);E(x,48+r,r+1,r+1,'#140d1c');E(x,48+r,r,r,'#8a8a9a')})}
 else if(n==='Moss Garden'){R(0,0,256,208,'#1c3428');for(let i=0;i<16;i++)E(rnd(i)*256,rnd(i+5)*120,10+rnd(i+9)*14,8,'#244a30');for(let x=0;x<=256;x+=40)E(x,170,34,18,'#3e7a40');R(0,170,256,38,'#3e7a40');for(let i=0;i<60;i++)E(rnd(i+20)*256,172+rnd(i+31)*34,1.5,1,'#7ac060');for(let i=0;i<6;i++){const x=20+i*44,y=190+(i&1)*9;E(x,y,7,5,'#140d1c');E(x,y,5.5,3.8,'#2a5a8a');E(x+6,y-1,2.5,2.5,'#140d1c')}for(let i=0;i<7;i++){const x=rnd(i+44)*240+8,y=30+rnd(i+52)*90+Math.sin(t*2+i)*4;glow(x,y,9,'180,255,140',.7);E(x,y,1.5,1.5,'#e8ffc0')}}
 else if(n==='Rose Room'){R(0,0,256,168,'#2a4a30');for(let i=0;i<70;i++)E(rnd(i)*256,rnd(i+7)*160,9,7,i&1?'#356038':'#23412a');for(let i=0;i<22;i++)rmRose(rnd(i+3)*250+3,14+rnd(i+13)*120,5+rnd(i)*2);R(0,166,256,42,'#8a7a5a');for(let i=0;i<30;i++)E(rnd(i+61)*256,170+rnd(i+71)*36,3,1.5,'#f4f0e6')}
 else if(n==='Gatehouse'){rmStone(0,164,'#2a2838','#5a586a');R(0,164,256,44,'#4a3a2e');for(let y=172;y<208;y+=11)L(0,y,256,y,'#3a2c22',2);
  E(206,66,34,34,'#140d1c');R(172,66,68,100,'#140d1c');E(206,68,29,29,'#1a2450');R(177,68,58,96,'#1a2450');E(218,62,7,7,'#f6f0c8');for(let i=0;i<5;i++)R(180+i*11,104,7,60,'#c9a878');R(177,116,58,6,'#a8804a');R(177,148,58,6,'#a8804a');
  L(34,40,34,58,'#140d1c',3);R(26,58,16,20,'#140d1c');R(28,60,12,16,'#ffd45a');glow(34,68,34,'255,200,90',.6);R(14,188,30,8,'#a8743c');L(18,187,38,182,'#c9cede',2);P([[40,188],[46,188],[43,182]],'#ffdc6a')}
 else if(n==='Shallows'){sky(['#24406a','#4a80a8','#8ac8d8'],132);R(0,132,256,76,'#2a7a90');for(let r=0;r<6;r++)for(let c=0;c<7;c++){const x=c*42+(r&1)*21+Math.sin(t*1.6+r)*5;L(x,138+r*12,x+14,138+r*12,'#7ad0e0',1.5)}R(0,184,256,24,'#c9a878');[20,236].forEach(x=>{R(x-5,96,10,92,'#140d1c');R(x-3,98,6,88,'#6e4424')});for(let i=0;i<9;i++)rmOyster(18+i*27,190+(i&1)*9,1,mod(t+i*.7,4)<.5?1:0)}
 else if(n==='Tulgey Wood'){sky(['#0c0c1a','#1a1a30'],168);R(0,166,256,42,'#1c2418');[[16,22],[62,12],[204,14],[240,24],[168,9]].forEach(([x,w])=>{P([[x-w/2,0],[x+w/2,0],[x+w*.8,172],[x-w*.8,172]],'#140d14');L(x,60,x+((x<128)?30:-30),30,'#140d14',5)});[[92,70],[150,108],[44,118]].forEach(([x,y],i)=>{if(mod(t+i*1.3,3.5)>.2){E(x,y,3,2,'#ffdc4a');E(x+10,y,3,2,'#ffdc4a')}});for(let i=0;i<40;i++)L(rnd(i)*256,176+rnd(i+2)*28,rnd(i)*256+3,170+rnd(i+2)*28,'#3a4a28',1.5)}
 else room29(t);
}
// a room walking: the same house shape, but each wears what is inside it
function rmHouse(t,n,x,y,k=1){g.save();g.translate(x,y);g.scale(k,k);const s=Math.sin(t*5+x)*4;
 L(-9,0,-12-s,14,'#140d1c',5);L(9,0,12+s,14,'#140d1c',5);
 const body={'Kitchen':'#8a4a3a','Moss Garden':'#3e7a40','Rose Room':'#356038','Gatehouse':'#6a687a','Shallows':'#2a7a90','Tulgey Wood':'#2a2030','Lunchroom':'#b8c8a8'}[n];
 R(-20,-30,40,32,'#140d1c');R(-18,-28,36,28,body);
 if(n==='Moss Garden'){E(0,-30,23,13,'#140d1c');E(0,-30,21,11,'#5aa048');for(const[a,b]of[[-10,-34],[2,-38],[12,-32]])E(a,b,2,2,'#b0e080')}
 else if(n==='Tulgey Wood'){for(const a of[-13,0,13]){P([[a-9,-28],[a,-54-(a?0:6)],[a+9,-28]],'#140d1c');P([[a-7,-29],[a,-50-(a?0:6)],[a+7,-29]],'#2f5a38')}}
 else if(n==='Gatehouse'){for(const a of[-17,-5,7]){R(a,-42,10,13,'#140d1c');R(a+2,-40,6,11,'#8a889a')}R(-20,-30,40,3,'#140d1c')}
 else{P([[-24,-28],[0,-48],[24,-28]],'#140d1c');P([[-19,-30],[0,-45],[19,-30]],n==='Shallows'?'#d8d0e0':n==='Lunchroom'?'#8a5a38':n==='Rose Room'?'#4a7a48':'#a8553f')}
 if(n==='Kitchen'){R(8,-52,9,14,'#140d1c');R(10,-50,5,12,'#8a8a9a');E(14+Math.sin(t*3)*2,-58,4,3,'rgba(220,220,230,.6)')}
 if(n==='Rose Room'){rmRose(-15,-30,5);rmRose(0,-44,5,'#c2243a');rmRose(15,-30,5)}
 if(n==='Shallows'){rmOyster(0,-46,1);L(-18,-4,-6,-4,'#8ad8e8',2);L(2,-9,16,-9,'#8ad8e8',2)}
 if(n==='Lunchroom'){E(0,-35,5,5,'#140d1c');E(0,-35,4,4,'#f6f3ea');L(0,-35,0,-38,'#140d1c',1)}
 R(-6,-16,12,18,'#140d1c');R(-4,-14,8,16,n==='Gatehouse'?'#c9a878':'#ffd27a');for(const a of[-15,9]){R(a,-24,6,7,'#140d1c');R(a+1,-23,4,5,'#ffe9a0')}
 g.restore()}

// room status cards: a clear look at each room, with its name on a plate
function rmPlate(n,sub){const w=Math.max(n.length*9,sub.length*7)+20;R(128-w/2,10,w,38,'#140d1c');R(130-w/2,12,w-4,34,'#f1ead9');say(n,128,26,12);say(sub,128,41,9)}
function rmCard(t,i){rmIn(t,RM[i]);rmPlate(RM[i].toUpperCase(),'ROOM '+(i+1)+' OF YOUR DUNGEON')}
Object.assign(SHOTS,{card1:t=>rmCard(t,0),card2:t=>rmCard(t,1),card3:t=>rmCard(t,2),card4:t=>rmCard(t,3),card5:t=>rmCard(t,4),card6:t=>rmCard(t,5),card7:t=>rmCard(t,6),
 up1(t){rmStone(0,170,'#3a2a48','#4a3a58');R(0,170,256,38,'#5a4a42');rmHouse(t,'Kitchen',128,168,3);
  P([[50,88],[128,20],[206,88]],'#140d1c');P([[60,84],[128,27],[196,84]],'#9aa0b0');for(let i=1;i<6;i++)L(60+i*22.7,84,128+(i-3)*5,34,'#6a7080',2);for(const[a,b]of[[88,74],[116,58],[150,66],[170,76]])E(a,b,2,2,'#e8e4f4');rmPlate('THE KITCHEN','NOW WITH AN IRON ROOF')},
 up5(t){rmIn(t,'Shallows');R(0,150,256,58,'rgba(30,90,130,.75)');for(let r=0;r<4;r++)for(let c=0;c<6;c++){const x=c*48+(r&1)*24+Math.sin(t*2+r+c)*7;L(x,156+r*13,x+18,156+r*13,'#9ae0f0',2)}for(let i=0;i<9;i++)rmOyster(18+i*27,172+(i%3)*11+Math.sin(t*3+i)*2,1.3,i%2?2:0);rmPlate('THE SHALLOWS','NOW DEEPER')}});
