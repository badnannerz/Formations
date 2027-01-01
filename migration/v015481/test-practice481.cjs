const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const w={};vm.runInNewContext(fs.readFileSync(process.argv[2]||'web/js/action-clocks-core.js','utf8'),{window:w,console});const C=w.FormationsActionClocks290;
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,movePct345:100,combatPct345:100};
function fixture(shape,choice){let s=C.create(19,{...base,teamRoster310:[shape]});assert(s&&C.valid(s),JSON.stringify({shape,s:s&&Object.keys(s)}));assert(!s.progress381&&!s.siege378&&!s.spec383&&!s.weapons386);let u=s.units.find(v=>v.side===0&&!v.dummy293),t=s.units.find(v=>v.side===1),a=s.units.find(v=>v.friendlyDummy342);u.x=t.x-8;u.y=t.y;u.cooldowns.basic=1000000;assert(C.valid(s));const choices=C.heroicOptions413(s,u.id);assert.equal(choices.length,2);assert(choices.every(v=>v.available));assert(!C.ultimate384(s,u.id).ready);let q=C.act(s,0,{type:'heroic413',id:u.id,choice});assert(q&&C.valid(q.state));s=q.state;assert(!C.ultimate384(s,t.id));assert(!C.act(s,1,{type:'heroic413',id:t.id,choice}));return {s,id:u.id,target:t.id,ally:a.id};}
function action(s,a){const q=C.act(s,0,a);assert(q&&C.valid(q.state),JSON.stringify({a,p:C.preview(s,0,a),out:!!q}));return q.state;}
function tick(s,ms){let ev=[],seq=s.seq;for(let i=0;i<ms/50;i++){s=C.tick(s,50);assert(s&&C.valid(s),JSON.stringify({i,ev:ev.slice(-4),s:s?.events.slice(-4)}));ev.push(...s.events.filter(e=>e.seq>seq));seq=s.seq;}return {s,ev};}
for(let shape=1;shape<=20;shape++)for(const choice of [0,1]){
 let {s,id,target,ally}=fixture(shape,choice),u=C.find(s,id),t=C.find(s,target),p=C.ultimate384(s,id);assert(p.ready&&p.unlocked);const a={type:'ultimate384',id,...(p.target==='enemy'?{target}:p.target==='ally'?{target:ally}:p.target==='point'||p.target==='direction'?{x:t.x,y:t.y}:{})};let pre=C.preview(s,0,a);if(!pre.ok&&p.target==='ally'){const f=C.find(s,ally);f.x=u.x-3;f.y=u.y;pre=C.preview(s,0,a);}assert(pre.ok,JSON.stringify({shape,choice,p,pre}));s=action(s,a);let q=tick(s,7000);s=q.s;assert(s.events.some(e=>e.type==='ultimate384'&&e.actor===id),JSON.stringify({shape,choice,p,ev:s.events.slice(-5)}));console.log('PASS actual cast',shape,choice,p.label);
}
{
 let {s,id,target}=fixture(1,0);s=action(s,{type:'ultimate384',id,x:C.find(s,target).x,y:C.find(s,target).y});assert(!C.heroicOptions413(s,id)[1].available);assert(!C.act(s,0,{type:'heroic413',id,choice:1}));s=tick(s,2600).s;assert(C.heroicOptions413(s,id)[1].available);const until=C.ultimate384(s,id).until;s=action(s,{type:'heroic413',id,choice:1});assert.equal(C.ultimate384(s,id).until,until);assert(!C.ultimate384(s,id).ready);assert(!C.act(s,0,{type:'ultimate384',id,x:60,y:40}));console.log('PASS switch blocked active, succeeds after end, retains cooldown');
}
{
 let {s,id,target}=fixture(7,1);s=action(s,{type:'ultimate384',id,target});assert.equal(C.ultimate384(s,id).charges469,1);let t=C.find(s,target);s=action(s,{type:'ultimate384',id,target});assert.equal(C.ultimate384(s,id).charges469,0);const until=C.ultimate384(s,id).until;assert(!C.act(s,0,{type:'ultimate384',id,target}));s=tick(s,1000).s;assert.equal(C.ultimate384(s,id).until,until);assert.equal(C.ultimate384(s,id).charges469,0);console.log('PASS Shadowstep real two charges and retain cooldown');
}
{
 let s=C.create(21,{...base,soloPractice329:undefined,rules329:undefined,rules342:undefined,teamRoster310:[1,2,18]});assert(s&&C.valid(s));const ids=s.units.filter(v=>!v.dummy293&&v.side===0).map(v=>v.id);assert.equal(ids.length,3);for(let i=0;i<3;i++)s=action(s,{type:'heroic413',id:ids[i],choice:i%2});assert(s.ultState384.heroes.every(r=>ids.includes(r.id)));assert(!s.spec383&&!s.progress381&&!s.siege378);console.log('PASS group practice all3 independent owned heroes');
}
{
 let {s,id,target}=fixture(8,1);const t=C.find(s,target);t.hp=.1;s=action(s,{type:'ultimate384',id,x:t.x,y:t.y});let q=tick(s,7000);assert(q.ev.some(e=>e.type==='stormfield-tick471'&&e.target===target));assert(!q.s.stormfields471.length);assert(C.find(q.s,target).hp>0);console.log('PASS actual enemy dummy KO/respawn and field cleanup');
}
const prior=process.argv[3];if(prior){const w={};vm.runInNewContext(fs.readFileSync(prior,'utf8'),{window:w,console});const P=w.FormationsActionClocks290;for(const practice of [true,false]){const opts={...base,practiceUlt481:undefined,teamRoster310:[18],...(practice?{}:{practice293:undefined,rules329:undefined,rules342:undefined,soloPractice329:undefined,enemyRoster321:[2]})};let a=P.create(19,opts),b=C.create(19,opts);assert(a&&b&&!b.ult384);for(let i=0;i<160;i++){assert.equal(JSON.stringify(a),JSON.stringify(b));a=P.tick(a,250);b=C.tick(b,250);}console.log('PASS exact old40s',practice);}}
for(const shape of [9,10,11,6]){
 let {s,id,target,ally}=fixture(shape,0),u=C.find(s,id),a=C.find(s,ally);a.x=u.x-3;a.y=u.y;
 s=action(s,{type:'ultimate384',id,...(shape===10?{}:{target})});C.find(s,id).cooldowns.basic=0;if(shape!==6)s=action(s,{type:'basic-target',ids:[id],target});let q=tick(s,1300);s=q.s;
 if(shape===9)assert(q.ev.some(e=>e.type==='soul-bind-heal474'&&e.target===ally));
 if(shape===10){assert(q.ev.some(e=>e.type==='blood-bank-store474'));s=action(s,{type:'ultimate384',id});assert(s.events.some(e=>e.type==='blood-bank-release474'&&e.healed>0));}
 if(shape===11){assert(q.ev.some(e=>e.type==='sever-store475'));s=action(s,{type:'ultimate384',id});assert(s.events.some(e=>e.type==='sever-detonate475'&&e.reason==='recast'));}
 if(shape===6)assert(q.ev.some(e=>e.actor===id&&e.basic&&e.type==='hit'));
 console.log('PASS native basic-driven practice Heroic actual effect',shape);
}
