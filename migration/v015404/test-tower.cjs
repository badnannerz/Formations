const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function load(f){const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w,console});return w.FormationsActionClocks290;}const C=load(process.argv[2]||'web/js/action-clocks-core.js'),P=load(process.argv[3]||process.argv[2]||'web/js/action-clocks-core.js'),plain=x=>JSON.parse(JSON.stringify(x));
const base={teamFight305:true,rules364:true,objective310:'capture',worldWidth335:1280,captureSeconds335:10,movePct345:100,combatPct345:100,difficulty:'hard',longBridge380:true,bridge377:true,hero376:true,siege378:true,progress381:true};
const seedFor=shape=>{for(let seed=0;seed<10000;seed++)if(C.bridgeDraft377(seed).slice(0,3).includes(shape))return seed;throw Error('no seed '+shape);};
function make(shape=8,co=false,spec=true){const seed=seedFor(shape),d=C.bridgeDraft377(seed),guest=d[3],allies=[shape,...(co?[guest]:[]),...d.filter(x=>x!==shape&&(!co||x!==guest)).slice(0,co?1:2)],opts={...base,bridgeSeed377:seed,heroShapes376:co?[shape,guest]:[shape],teamRoster310:allies,enemyRoster321:d.slice(10,13),spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,worldWidth335:640,...(spec?{tower404:true}:{})};const s=C.create(38119,opts);assert(s&&C.valid(s));return {s,opts};}
const H=s=>C.find(s,s.heroOwners376.host),xp=(s,id,n)=>s.progressState381.heroes.find(p=>p.id===id).xp=n;
function tick(s,ms){const n=C.tick(s,ms);assert(n&&C.valid(n),'invalid tick '+s.time);return n;}
function act(s,a,controller='host'){const r=C.act(s,0,a,controller);assert(r&&C.valid(r.state),'invalid act '+JSON.stringify(a));return r.state;}
function rank(s,slot,n=1){for(let i=0;i<n;i++)s=act(s,{type:'spec383',id:H(s).id,slot});return s;}
function layout(s){const h=H(s);h.x=100;h.y=50;const enemy=s.units.find(u=>u.side===1),ally=s.units.find(u=>u.side===0&&u.id!==h.id);enemy.x=108;enemy.y=50;ally.x=94;ally.y=50;ally.hp=ally.maxHP-60;ally.hp=Math.max(1,ally.hp);for(const u of s.units)u.cooldowns.basic=10000;s.nextCPU=[10000,10000];return {h,enemy,ally};}



const money=(s,id,n)=>s.progressState381.heroes.find(p=>p.id===id).gold=n;
const buy=(s,action)=>act(s,{type:'weapon386',id:H(s).id,...action});
const w=s=>C.weapon386(s,H(s).id), shop=s=>C.weaponShop386(s,H(s).id);

const hue=s=>C.hue387(s,H(s).id), imbue=(s,hue)=>act(s,{type:'hue387',id:H(s).id,hue}), options=s=>C.hueOptions387(s,H(s).id);

const active=s=>C.weaponActive390(s,H(s).id),cast=(s,target)=>act(s,{type:'weapon-active390',id:H(s).id,...(target===undefined?{}:{target})});
function place(s){const h=H(s),mates=s.units.filter(u=>u.side===0&&u.id!==h.id);for(const u of s.units){u.x=u.side?1265:15;u.y=27;u.cooldowns.basic=10000;}h.x=100;h.y=50;mates[0].x=104;mates[0].y=50;mates[1].x=108;mates[1].y=55;for(const u of [h,...mates])s.weaponState386.heroes.find(r=>r.id===u.id).departed=true;s.nextCPU=[10000,10000];return {h,mates};}





function seedWave(waveNo=1,tower=true){let {s}=make(8,false,tower);s.nextCPU=[1000000,1000000];for(const h of s.units){h.cooldowns.basic=1000000;h.cooldowns.attack=1000000;h.cooldowns.defend=1000000;}const t=35000+(waveNo-1)*10000;while(s.time<t){for(const m of s.siegeState378.minions.filter(v=>v.hp>0))m.rootUntil315=s.time+1500;s=tick(s,1000);}return s;}
function waveFixture(waveNo=1,late=false,tower=true){let s=seedWave(waveNo,tower),t=s.siegeState378.structures.find(v=>v.side===1&&v.order===0),w=s.siegeState378.minions.filter(v=>v.side===0&&v.wave===waveNo);for(const m of w){delete m.rootUntil315;m.x=t.x-32+C.waveSlots398[m.slot398].offset;m.y=C.waveSlots398[m.slot398].y;}if(late){s.time=545000;s.siegeState378.waveSeq=52;s.siegeState378.nextWaveAt=555000;s.progressState381.nextGoldAt=550000;for(const m of s.siegeState378.minions){delete m.rootUntil315;}}assert(C.valid(s));return {s,t,w};}
function probe(waveNo,late,tower){let {s,t,w}=waveFixture(waveNo,late,tower),ids=w.map(v=>v.id),first=null,last=null,shot=0,dmg=0,damages=[];let start=s.time,lastSeq=s.seq;for(let i=0;i<95;i++){for(const m of s.siegeState378.minions.filter(v=>v.hp>0&&!ids.includes(v.id)))m.rootUntil315=s.time+1500;s=tick(s,100);for(const e of s.events.filter(e=>e.seq>lastSeq)){if(e.type==='siege-shot378'&&e.actor===t.id&&ids.includes(e.target)){first??=e.time;last=e.time;shot++;damages.push(e.damage);}if(e.type==='siege-hit378'&&e.target===t.id&&ids.includes(e.actor))dmg+=e.damage;}lastSeq=s.seq;if(ids.every(id=>C.target378(s,id)?.hp===0)){break;}}return {waveNo,late,tower,first,last,shot,damages,towerLoss:Math.round(dmg*1000)/1000,survivors:ids.filter(id=>C.target378(s,id)?.hp>0).length,elapsed:s.time-start};}
for(const waveNo of [1,3])for(const late of [false,true]){const a=probe(waveNo,late,true),b=probe(waveNo,late,false);assert(a.first!==null&&a.survivors===0&&a.shot===(waveNo===3?7:6));assert(a.damages.every(n=>n===36));assert(a.last-a.first<=1000*(a.shot-1)+500);assert(a.towerLoss<125);console.log('PASS native unescorted wave',JSON.stringify({new:a,old:b}));}
{let {s}=make(8),h=H(s),t=s.siegeState378.structures.find(v=>v.side===1&&v.order===0);h.x=t.x-12;h.y=50;s.weaponState386.heroes.find(r=>r.id===h.id).departed=true;for(const u of s.units)u.cooldowns.basic=10000;s.nextCPU=[10000,10000];let shots=[];for(let i=0;i<50;i++){s=tick(s,100);shots=s.events.filter(e=>e.type==='siege-shot378'&&e.actor===t.id&&e.target===h.id);}assert(shots.length>=3&&shots.every(e=>e.damage===12));assert(shots[1].time-shots[0].time===1600);assert(shots[2].time-shots[1].time===1600);console.log('PASS actual hero shots12 damage at1600ms unchanged');}
{let {s,t,w}=waveFixture(1,false,true),h=H(s);h.x=t.x-18;h.y=50;s.weaponState386.heroes.find(r=>r.id===h.id).departed=true;h.cooldowns.basic=0;const core=s.siegeState378.structures.find(v=>v.side===1&&v.order===2);assert(!C.targetable378(s,core));assert(C.targetable378(s,t));const before=t.hp;s=act(s,{type:'basic-target',ids:[h.id],target:t.id});for(let i=0;i<30;i++)s=tick(s,100);assert(C.target378(s,t.id).hp<before);assert(s.events.some(e=>e.type==='siege-hit378'&&e.actor===h.id&&e.target===t.id));assert(!C.targetable378(s,core));console.log('PASS actual escorted hero damages tower, protected core unavailable');}
{let {opts}=make(8,false,false),a=C.create(1,opts),b=P.create(1,opts);assert.equal(JSON.stringify(a),JSON.stringify(b));for(let i=0;i<150;i++){a=tick(a,100);b=P.tick(b,100);assert.equal(JSON.stringify(a),JSON.stringify(b));}console.log('PASS archived exact .403 native replay parity');}
