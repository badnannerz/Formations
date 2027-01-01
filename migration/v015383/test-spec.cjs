const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function load(f){const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w,console});return w.FormationsActionClocks290;}const C=load(process.argv[2]||'web/js/action-clocks-core.js'),P=process.argv[3]?load(process.argv[3]):null,plain=x=>JSON.parse(JSON.stringify(x));
const base={teamFight305:true,rules364:true,objective310:'capture',worldWidth335:1280,captureSeconds335:10,movePct345:100,combatPct345:100,difficulty:'hard',longBridge380:true,bridge377:true,hero376:true,siege378:true,progress381:true};
const seedFor=shape=>{for(let seed=0;seed<10000;seed++)if(C.bridgeDraft377(seed).slice(0,3).includes(shape))return seed;throw Error('no seed '+shape);};
function make(shape=8,co=false,spec=true){const seed=seedFor(shape),d=C.bridgeDraft377(seed),guest=d[3],allies=[shape,...(co?[guest]:[]),...d.filter(x=>x!==shape&&(!co||x!==guest)).slice(0,co?1:2)],opts={...base,bridgeSeed377:seed,heroShapes376:co?[shape,guest]:[shape],teamRoster310:allies,enemyRoster321:d.slice(10,13),...(spec?{spec383:true}:{})};const s=C.create(38119,opts);assert(s&&C.valid(s));return {s,opts};}
const H=s=>C.find(s,s.heroOwners376.host),xp=(s,id,n)=>s.progressState381.heroes.find(p=>p.id===id).xp=n;
function tick(s,ms){const n=C.tick(s,ms);assert(n&&C.valid(n),'invalid tick '+s.time);return n;}
function act(s,a,controller='host'){const r=C.act(s,0,a,controller);assert(r&&C.valid(r.state),'invalid act '+JSON.stringify(a));return r.state;}
function rank(s,slot,n=1){for(let i=0;i<n;i++)s=act(s,{type:'spec383',id:H(s).id,slot});return s;}
function layout(s){const h=H(s);h.x=100;h.y=50;const enemy=s.units.find(u=>u.side===1),ally=s.units.find(u=>u.side===0&&u.id!==h.id);enemy.x=108;enemy.y=50;ally.x=94;ally.y=50;ally.hp=ally.maxHP-60;ally.hp=Math.max(1,ally.hp);for(const u of s.units)u.cooldowns.basic=10000;s.nextCPU=[10000,10000];return {h,enemy,ally};}
let {s}=make(8,true);let h=H(s),gid=s.heroOwners376.guest;
for(let level=1;level<=10;level++){xp(s,h.id,C.xpThresholds381[level-1]);assert.equal(C.spec383(s,h.id).points,[0,0,1,2,3,3,4,5,6,6][level-1]);}
assert(!C.act(s,0,{type:'spec383',id:gid,slot:'attack'}));assert(!C.act(s,0,{type:'spec383',id:h.id,slot:'attack'},'guest'));
s=rank(s,'attack',5);assert(!C.act(s,0,{type:'spec383',id:h.id,slot:'attack'}));s=rank(s,'defend');assert.equal(C.spec383(s,h.id).points,0);assert(!C.act(s,0,{type:'spec383',id:h.id,slot:'defend'}));
h=H(s);h.hp=0;h.respawnAt310=6000;assert(C.valid(s));for(let i=0;i<60;i++)s=tick(s,100);assert.equal(C.spec383(s,h.id).attack,5);assert(H(s).hp>0);
({s}=make(8));h=H(s);xp(s,h.id,80);h.hp=0;h.respawnAt310=6000;s=rank(s,'attack');assert.equal(C.spec383(s,h.id).attack,1);
console.log('PASS earned level thresholds, cap, owner/guest rejection, dead allocation, respawn persistence');
for(let shape=1;shape<=20;shape++)for(const slot of ['attack','defend']){
 let {s}=make(shape);let {h,enemy,ally}=layout(s);xp(s,h.id,1380);s=rank(s,slot,5);h=H(s);const p=C.skillProfile383(s,h,slot),v=C.specPreview383(s,h.id,slot);assert.equal(p[v.kind],v.current);
 const candidates=[{type:slot,id:h.id,target:enemy.id},{type:slot,id:h.id,x:enemy.x,y:enemy.y},{type:slot,id:h.id,target:ally.id},{type:slot,id:h.id}];const a=candidates.find(x=>C.preview(s,0,x).ok);assert(a,'no cast '+shape+slot);let t=act(s,a);
 if(shape===5&&slot==='defend'||shape===20&&slot==='attack'){t=act(t,{type:'stop',id:h.id});}
 assert.equal(C.find(t,h.id).cooldowns[slot],p.cooldown,'cooldown '+shape+slot);
 if(shape===1&&slot==='attack'){assert.equal(t.pendingAttacks.find(a=>a.actor===h.id).damage,Math.round(p.damage*(1+(p.firstBonus||0))*1000)/1000);let impacted=t;for(let i=0;i<10;i++)impacted=tick(impacted,100);assert(impacted.events.some(e=>e.type==='hit'&&e.actor===h.id&&e.target===enemy.id&&e.damage>p.damage/1.3));}
 if(shape===2&&slot==='defend')assert.equal(C.find(t,ally.id).hp,Math.min(ally.maxHP,ally.hp+p.heal));
 if(shape===4&&slot==='defend')assert.equal(C.find(t,h.id).guard.until,p.duration);
 if(shape===9&&slot==='attack'){assert.equal(t.coils314[0].specRank383,5);const before=enemy.hp;t=tick(t,500);assert(t.events.some(e=>e.type==='coil-impact'&&e.actor===h.id&&e.damage>16));}
 // No effects on committed cooldown upon spending other rank (remaining point).
 const q=C.find(t,h.id).cooldowns[slot];t=rank(t,slot==='attack'?'defend':'attack');assert.equal(C.find(t,h.id).cooldowns[slot],q);
}
console.log('PASS all40 native actual casts rank5, actual potency on four whitelist choices and cooldown on others');
for(const shape of [5,20,9,1]){let {s}=make(shape);const {h,enemy}=layout(s);xp(s,h.id,1380);const slot=shape===5?'defend':'attack',a={type:slot,id:h.id,target:enemy.id,x:enemy.x,y:enemy.y};s=act(s,a);s=rank(s,slot,5);if(shape===5||shape===20){s=act(s,{type:'stop',id:h.id});assert.equal(H(s).cooldowns[slot],C.skills(shape,s)[slot].cooldown);}else if(shape===9){assert.equal(s.coils314[0].specRank383,0);}else assert.equal(s.pendingAttacks.find(a=>a.actor===h.id).specRank383,0);assert(C.valid(s));}
console.log('PASS cast-start snapshots for rolling, turret, Coil and Slash');
({s}=make(20));let bad=plain(s);bad.specState383.heroes[0].attack=1;assert(!C.valid(bad));bad=plain(s);bad.specState383.heroes[0].attack=6;assert(!C.valid(bad));bad=plain(s);bad.specState383.heroes[0].id=bad.specState383.heroes[1].id;assert(!C.valid(bad));
({s}=make(8));const ai=s.units.find(u=>u.side===1);xp(s,ai.id,600);s=tick(s,1000);assert(C.spec383(s,ai.id).attack+C.spec383(s,ai.id).defend>0);assert.equal(C.spec383(s,H(s).id).attack+C.spec383(s,H(s).id).defend,0);
if(P){let {opts}=make(8,false,false),a=C.create(1,opts),b=P.create(1,opts);assert.equal(JSON.stringify(a),JSON.stringify(b));for(let i=0;i<150;i++){a=tick(a,100);b=P.tick(b,100);assert.equal(JSON.stringify(a),JSON.stringify(b));}}
console.log('PASS CPU spends own points, exact old .381 parity');
