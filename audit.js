const fs=require('fs');const bk=fs.readFileSync('book.js','utf8');
const keys=['lv','days','xp','next','hp','max','hunger','crown','stats','skills','rank','bag','dungeon'];
const START=eval('('+bk.match(/const START=(\{[\s\S]*?\});/)[1]+')');
const lines=bk.split('\n').filter(l=>/^\s*\{n:\d+,title/.test(l));
let cur=null;
for(const l of lines){const m=l.match(/^\s*\{n:(\d+),title:(.*?),start:(\{\.\.\.START.*\}),scenes:/);if(!m){console.log('unparsed',l.slice(0,60));continue}
 const n=+m[1],s=eval('('+m[3]+')');
 if(cur){const d=keys.filter(k=>JSON.stringify(cur[k])!==JSON.stringify(s[k])).map(k=>k+': end='+JSON.stringify(cur[k])+' start='+JSON.stringify(s[k]));if(d.length)console.log('into ch'+n,d.join(' | ').slice(0,500))}
 cur={...s};const t=fs.readFileSync('ch'+n+'.txt','utf8');let prevLv=s.lv;
 for(const q of t.split('\n'))if(q.startsWith('!{')){let p;try{p=JSON.parse(q.slice(1))}catch(e){console.log('BAD JSON ch'+n,q.slice(0,80));continue}Object.assign(cur,p);if(p.xp&&p.lv&&p.xp<50*p.lv*(p.lv-1))console.log('ch'+n,'xp under level',p.lv,p.xp)}
 if(cur.hp!==cur.max&&cur.hp>cur.max)console.log('ch'+n,'hp over max')}
console.log('END',JSON.stringify(Object.fromEntries(keys.filter(k=>k!=='bag').map(k=>[k,cur[k]]))));console.log('BAG',JSON.stringify(cur.bag))
