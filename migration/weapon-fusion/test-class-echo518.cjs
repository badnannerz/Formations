const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const load=p=>{const w={};vm.runInNewContext(fs.readFileSync(p,'utf8'),{window:w,console});return w.FormationsActionClocks290},C=load(process.argv[2]||'web/js/action-clocks-core.js');
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,classEcho518:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:true};
function action(s,a){const q=C.act(s,0,a);assert(q&&C.valid(q.state),JSON.stringify({a,p:C.preview(s,0,a),q:!!q}));return q.state;}
function tick(s,ms){let ev=[],seq=s.seq;for(let i=0;i<ms/50;i++){s=C.tick(s,50);assert(s&&C.valid(s),JSON.stringify({i,ev:ev.slice(-4),s:s?.events.slice(-4)}));ev.push(...s.events.filter(e=>e.seq>seq));seq=s.seq;}return {s,ev};}
const near=(a,b)=>assert(Math.abs(a-b)<.003,JSON.stringify({a,b}));
function fixture(kind,path=[],shape=8,wing=false){let s=C.create(19,{...base,teamRoster310:[shape]});assert(C.valid(s));const u=s.units.find(v=>v.side===0&&!v.dummy293),t=s.units.filter(v=>v.side===1)[1],a=s.units.find(v=>v.friendlyDummy342),id=u.id;u.x=t.x-12;u.y=t.y;a.x=u.x-4;a.y=u.y;u.cooldowns.basic=1000000;s=action(s,{type:'weapon386',id,kind});for(const hue of path)s=action(s,{type:'hue387',id,hue});if(wing){for(let i=0;i<2;i++)s=action(s,{type:'weapon386',id,branch:'A'});s=action(s,{type:'late426',id,choice:'wing'});}return {s,id,target:t.id,ally:a.id};}
for(const shape of [2,8,13])for(const dodges of [false,true]){
 let {s,id,target}=fixture('focus',['Yellow'],shape),t=C.find(s,target),u=C.find(s,id);for(const v of s.units.filter(v=>v.side===1&&v.id!==target)){v.x=90;v.y=85;}
 s=action(s,{type:shape===8?'defend':'attack',id,x:t.x,y:t.y});let ev=[],start;for(let i=0;i<80&&!start;i++){const q=tick(s,50);s=q.s;ev.push(...q.ev);start=q.ev.find(v=>v.type==='caster-echo-start489');}assert(start,JSON.stringify(ev.slice(-10)));assert(start.geometry,JSON.stringify(start));assert.equal(start.at-start.time,1000);
 if(dodges){const t=C.find(s,target);t.x=90;t.y=85;}const q=tick(s,1000),recast=q.ev.find(v=>v.type==='echo-recast518');assert(recast);assert.equal(recast.time-start.time,1000);assert.equal(recast.target,dodges?null:target);assert.equal(q.ev.some(v=>v.type==='caster-echo-impact489'),!dodges);console.log('PASS actual aimed echo original footprint',shape,dodges,start.geometry.kind,recast.target);
}
{
 let {s,id,ally}=fixture('staff',['Yellow'],2);s=action(s,{type:'defend',id,target:ally});const st=s.events.findLast(e=>e.type==='caster-echo-start489');assert(st&&st.geometry===null);C.find(s,ally).x=90;C.find(s,ally).y=85;const q=tick(s,1000);assert(q.ev.some(e=>e.type==='echo-recast518'&&e.target===ally));console.log('PASS targeted heal replay target semantics');
}
if(process.argv[3]){const P=load(process.argv[3]),opts={...base,classEcho518:undefined,teamRoster310:[2]};let a=P.create(19,opts),b=C.create(19,opts);for(let i=0;i<160;i++){assert.equal(JSON.stringify(a),JSON.stringify(b));a=P.tick(a,250);b=C.tick(b,250);}console.log('PASS old replay exact40s');}
{
 const w={};new Function('window','module',fs.readFileSync('web/js/siege-weapon-fusion.js','utf8'))(w,undefined);new Function('window',fs.readFileSync(process.argv[2]||'web/js/action-clocks-core.js','utf8'))(w);const F=w.FormationsActionClocks290;
 let s=F.create(19,{...base,componentHue491:true,weaponFusion492:true,practiceInstant483:false,teamRoster310:[8]}),id=s.units.find(u=>u.side===0&&!u.dummy293).id;
 for(const ingredient of ['hammer:Red','staff:Yellow','blade:Yellow']){const q=F.act(s,0,{type:'fusion-buy492',id,ingredient});assert(q&&F.valid(q.state));s=q.state;}
 let u=F.find(s,id),t=s.units.filter(v=>v.side===1)[1];u.x=40;u.y=40;u.cooldowns.basic=1000000;t.x=47;t.y=40;const b=t.hp;
 const q=F.act(s,0,{type:'weapon-active390',id,x:47,y:40});assert(q&&F.valid(q.state));s=q.state;const pre=F.find(s,t.id).hp;
 assert(pre<b);assert(s.casterEchoes489.some(e=>e.key.startsWith('greater:')&&e.at===500&&!Object.hasOwn(e,'geometry')));
 for(let i=0;i<10;i++){s=F.tick(s,50);assert(F.valid(s));}
 assert(F.find(s,t.id).hp<pre);assert(!s.events.some(e=>e.type==='echo-recast518'));console.log('PASS marked Greater Yellow unchanged actual 500ms');
}
