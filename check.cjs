// Run with Node 18+ in the project folder. No installation required.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const script=html.split('<script>')[1].split('</script>')[0];
new vm.Script(script);
const dict=script.slice(0,script.indexOf('function brushes('));
const {lake,copy}=vm.runInNewContext(dict+'\n;({lake,copy})',Object.create(null),{timeout:700});
const plain=x=>JSON.parse(JSON.stringify(x));
assert.deepEqual(plain(lake.questions(lake.sample).map(q=>[q.name,q.days.map(d=>d+1)])),[
  ['highQ',[6]],['riseQ',[4]],['gapQ',[7]],['flatQ',[9]],['fallQ',[3]],['lowQ',[1]]
]);
assert.equal(lake.difference(lake.sample,2,3),38);
assert.deepEqual(plain(lake.questions(lake.field).map(q=>[q.name,q.days.map(d=>d+1)])),[
  ['highQ',[5]],['riseQ',[2]],['gapQ',[6]],['flatQ',[8]],['fallQ',[9]],['lowQ',[1]]
]);
assert.equal(lake.difference(lake.sample,4,5),16);
assert.equal(lake.difference(lake.sample,6,7),null);
assert.equal(lake.difference(lake.sample,0,5),72);
assert.equal(lake.frequency(0),220);
assert.equal(lake.frequency(50),440);
assert.equal(lake.frequency(100),880);
assert.equal(lake.frequency(null),null);
assert.equal(lake.sounds(null).length,2);
assert(lake.sounds(null)[1][0]>lake.sounds(null)[0][2]);
assert.equal(lake.sounds(0)[0][1],220);
assert.deepEqual(plain(lake.read('0 50 - 100')),[0,50,null,100]);
for (const x of ['3 4','100 101 50 10','- - - 1','0 -1 3 4','<img> 1 2 3','2.4 3 4 5','0 '.repeat(15),'2 3 4 4x']) assert.equal(typeof lake.read(x),'string');
for (const k of Object.keys(copy)) assert(copy[k].length===2 && copy[k].every(Boolean),k);
for (const match of html.matchAll(/data-[ta]="([a-zA-Z0-9]+)"/g)) assert(copy[match[1]],match[1]);
let scenarios=0;
for(let sample=0;sample<4**5;sample++){
  const series=Array.from({length:5},(_,i)=>[null,0,50,100][(sample>>(2*i))%4]);
  const known=series.filter(v=>v!==null);
  if(known.length<2)continue;
  const pairs=[];
  for(let i=1;i<series.length;i++)if(series[i]!==null&&series[i-1]!==null)pairs.push({i,change:series[i]-series[i-1]});
  const expected={};
  for(let i=0;i<series.length;i++){
    if(series[i]===Math.max(...known))(expected.highQ??=[]).push(i);
    if(Math.min(...known)!==Math.max(...known)&&series[i]===Math.min(...known))(expected.lowQ??=[]).push(i);
    if(series[i]===null)(expected.gapQ??=[]).push(i);
  }
  for(const p of pairs){
    if(p.change===0)(expected.flatQ??=[]).push(p.i);
    if(p.change>0&&pairs.every(b=>b.change<=p.change))(expected.riseQ??=[]).push(p.i);
    if(p.change<0&&pairs.every(b=>b.change>=p.change))(expected.fallQ??=[]).push(p.i);
  }
  const actual=lake.questions(series);
  assert.deepEqual(plain(Object.fromEntries(actual.map(q=>[q.name,q.days]))),expected);
  assert(actual.every(q=>copy[q.name]&&copy[q.name+'tip']&&q.days.length));
  scenarios++;
}
assert(!/\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage|sendBeacon|postMessage|eval|document\.cookie)\b/.test(script));
console.log('Passed',scenarios,'five-day series, audio mapping, input and language checks.');
