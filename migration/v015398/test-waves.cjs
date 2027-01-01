const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function load(f){const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w,console});return w.FormationsActionClocks290;}const C=load(process.argv[2]||'web/js/action-clocks-core.js'),P=process.argv[3]?load(process.argv[3]):null,plain=x=>JSON.parse(JSON.stringify(x));
const base={teamFight305:true,rules364:true,objective310:'capture',worldWidth335:1280,captureSeconds335:10,movePct345:100,combatPct345:100,difficulty:'hard',longBridge380:true,bridge377:true,hero376:true,siege378:true,progress381:true};
const seedFor=shape=>{for(let seed=0;seed<10000;seed++)if(C.bridgeDraft377(seed).slice(0,3).includes(shape))return seed;throw Error('no seed '+shape);};
function make(shape=8,co=false,spec=true){const seed=seedFor(shape),d=C.bridgeDraft377(seed),guest=d[3],allies=[shape,...(co?[guest]:[]),...d.filter(x=>x!==shape&&(!co||x!==guest)).slice(0,co?1:2)],opts={...base,bridgeSeed377:seed,heroShapes376:co?[shape,guest]:[shape],teamRoster310:allies,enemyRoster321:d.slice(10,13),spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,...(spec?{wave398:true}:{})};const s=C.create(38119,opts);assert(s&&C.valid(s));return {s,opts};}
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



const wave=(s,side,w)=>s.siegeState378.minions.filter(v=>v.side===side&&v.wave===w&&v.hp>0).sort((a,b)=>a.slot398-b.slot398),forward=(s,v)=>v.side?1280-v.x:v.x;
const normalized=(s,v)=>forward(s,v)-C.waveSlots398[v.slot398].offset;
const spread=(s,group)=>Math.max(...group.map(v=>normalized(s,v)))-Math.min(...group.map(v=>normalized(s,v)));
function idle(s){s.nextCPU=[100000,100000];for(const u of s.units)u.cooldowns.basic=100000;return s;}
let {s}=make(8);idle(s);assert.equal(C.waveCap380(s),42);for(const side of [0,1]){const w=wave(s,side,1);assert.deepEqual(plain(w.map(v=>v.role)),['circle','circle','circle','moon','moon','moon']);assert.deepEqual(plain(w.map(v=>forward(s,v))),[15,15,15,7,7,7]);assert.deepEqual(plain(w.map(v=>v.y)),[40,50,60,40,50,60]);assert.equal(C.waveSpawnBlocked398(s,side).count,6);}
for(let i=0;i<200;i++)s=tick(s,100);for(const side of [0,1]){const w=wave(s,side,1);assert.equal(w.length,6);assert(spread(s,w)<.005);assert(Math.abs(normalized(s,w[0])-(15+C.waveMarchSpeed398(s)*20))<.02);const captain=wave(s,side,3);assert.equal(captain.length,7);assert.equal(captain[6].role,'triangle');assert.equal(captain[6].y,50);assert(Math.abs(forward(s,captain[6])-forward(s,captain[1])-6)<.002);assert.equal(C.siegeBuff378(s,captain[1]),1.15);}
console.log('PASS actual 6/7 spawn, mirrored rows, shared spacing after 20s, real captain aura');
({s}=make(8));idle(s);let wg=wave(s,0,1);wg[4].rootUntil315=1500;const start=plain(wg.map(v=>[v.x,v.y]));for(let i=0;i<14;i++)s=tick(s,100);assert.deepEqual(plain(wave(s,0,1).map(v=>[v.x,v.y])),start);s=tick(s,100);assert(wave(s,0,1)[0].x>start[0][0]);assert(spread(s,wave(s,0,1))<.005);console.log('PASS unengaged rooted survivor pauses whole shared row until real expiry');
({s}=make(8));idle(s);wg=wave(s,0,1);wg[0].x+=7;wg[0].y+=5;wg[4].x-=3;const anchor0=Math.min(...wg.map(v=>normalized(s,v)));s=tick(s,50);let w2=wave(s,0,1);assert(Math.min(...w2.map(v=>normalized(s,v)))<=anchor0+.005);for(let i=0;i<20;i++)s=tick(s,100);w2=wave(s,0,1);assert(spread(s,w2)<=1.01);assert(w2.every(v=>Math.abs(v.y-C.waveSlots398[v.slot398].y)<=1.01));assert(Math.min(...w2.map(v=>normalized(s,v)))>anchor0+10);console.log('PASS explicit bounded regroup pause/correction then shared forward advance');
({s}=make(8));idle(s);const enemy=wave(s,1,1)[1];enemy.x=24;enemy.y=50;enemy.hp=1;assert(C.valid(s));s=tick(s,50);assert(s.events.some(e=>e.type==='siege-shot378'&&e.target===enemy.id));assert(C.target378(s,enemy.id).hp===0);for(let i=0;i<30;i++)s=tick(s,100);wg=wave(s,0,1);assert(wg.length===6&&spread(s,wg)<=1.01&&wg.every(v=>Math.abs(v.y-C.waveSlots398[v.slot398].y)<=1.01));console.log('PASS actual local individual Moon engagement, native KO, survivor formation resumes');
({s}=make(8));idle(s);for(let i=0;i<70;i++){for(const v of s.siegeState378.minions.filter(v=>v.hp>0))v.rootUntil315=s.time+1500;s=tick(s,1000);}assert(s.siegeState378.waveSeq===8);for(const side of [0,1]){const status=C.waveSpawnBlocked398(s,side);assert.equal(status.alive,38);assert.equal(status.blocked,true);assert.equal(status.count,7);assert.equal(wave(s,side,7).length,0);assert.equal(wave(s,side,8).length,0);}console.log('PASS actual cap skips complete waves, no partial group or despawn, fixed cadence');
if(P){let {opts}=make(8,false,false),a=C.create(1,opts),b=P.create(1,opts);assert.equal(JSON.stringify(a),JSON.stringify(b));for(let i=0;i<150;i++){a=tick(a,100);b=P.tick(b,100);assert.equal(JSON.stringify(a),JSON.stringify(b));}console.log('PASS archived exact .397 150tick parity');}
({s}=make(8));for(let i=0;i<900;i++)s=tick(s,100);assert(C.valid(s));console.log('PASS 90s native actual CPU combat, minion ledger',s.siegeState378.minions.length,'wave',s.siegeState378.waveSeq);
{let {s}=make(8);idle(s);const h=H(s),target=wave(s,1,1)[0];h.x=100;h.y=50;s.weaponState386.heroes.find(r=>r.id===h.id).departed=true;target.x=120;target.y=50;target.rootUntil315=1500;s=act(s,{type:'defend',id:h.id,x:140,y:50});for(let i=0;i<12;i++)s=tick(s,100);assert(C.target378(s,target.id).lightningMark350?.owner===h.id);const t=C.target378(s,target.id);t.hp=1;H(s).cooldowns.basic=0;s=act(s,{type:'basic-target',ids:[h.id],target:t.id});for(let i=0;i<6;i++)s=tick(s,100);const dead=C.target378(s,t.id);assert(dead.hp===0&&dead.slot398===0&&!dead.lightningMark350&&!dead.rootUntil315);assert(wave(s,1,1).length===5);console.log('PASS actual marked minion KO removes native mark/root, retains stable slot and five survivors');}
