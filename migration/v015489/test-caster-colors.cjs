const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const w={};vm.runInNewContext(fs.readFileSync(process.argv[2],'utf8'),{window:w,console});const C=w.FormationsActionClocks290;
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,movePct345:100,combatPct345:100};
const kinds=['blade','hammer','lance','daggers','staff','focus'];
const roots={Red:['Red'],Yellow:['Yellow'],Blue:['Blue'],White:['White'],Black:['Black'],Brown:['Brown'],Orange:['Red','Orange'],Green:['Yellow','Green'],Purple:['Red','Purple'],Chartreuse:['Yellow','Green','Chartreuse'],Cyan:['Blue','Green','Cyan'],Magenta:['Red','Purple','Magenta'],Indigo:['Blue','Purple','Indigo'],Vermillion:['Red','Orange','Vermillion'],Amber:['Yellow','Orange','Amber'],Spectral:['White','Spectral'],Astral:['Black','Astral'],Umbral:['Black','Umbral'],Pink:['Red','Pink'],Olive:['Yellow','Olive'],Casal:['Blue','Casal']};
function fresh(shape,shop=true){let s=C.create(19,{...base,...(shop?{practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,...(globalThis.old489?{}:{casterHue489:true})}:{}),teamRoster310:[shape]});assert(s&&C.valid(s));assert(!s.progress381&&!s.siege378&&!s.spec383&&!s.autoBuy405);const u=s.units.find(v=>v.side===0&&!v.dummy293),t=s.units.find(v=>v.side===1),a=s.units.find(v=>v.friendlyDummy342);return {s,id:u.id,target:t.id,ally:a.id};}
function act(s,a){const q=C.act(s,0,a);assert(q&&C.valid(q.state),JSON.stringify({a,preview:C.preview(s,0,a),out:!!q}));return q.state;}
function tick(s,ms){let ev=[],seq=s.seq;for(let i=0;i<ms/50;i++){s=C.tick(s,50);assert(s&&C.valid(s),JSON.stringify({i,ev:ev.slice(-4)}));ev.push(...s.events.filter(e=>e.seq>seq));seq=s.seq;}return {s,ev};}
function equip(shape,kind,hue=null,wing=false){let {s,id,target,ally}=fresh(shape);s=act(s,{type:'weapon386',id,kind});if(hue)for(const h of roots[hue])s=act(s,{type:'hue387',id,hue:h});if(wing){for(let i=0;i<2;i++)s=act(s,{type:'weapon386',id,branch:'A'});s=act(s,{type:'late426',id,choice:'wing'});}return {s,id,target,ally};}
function stats(s,id){const u=C.find(s,id);return [u.maxHP,C.unitSpeed(s,u),C.basicRange(s,u),C.basicCadence(s,u)];}



for(const kind of kinds){for(const hue of Object.keys(roots)){for(const wing of roots[hue].length===1?[false,true]:[false]){
 globalThis.old489=false;const {s:init,id,target,ally}=equip(8,kind,hue,wing),f=C.hue387(init,id).effects;
 if(!['staff','focus'].includes(kind)){globalThis.old489=true;const old=equip(8,kind,hue,wing);assert.deepEqual(JSON.parse(JSON.stringify(f)),JSON.parse(JSON.stringify(C.hue387(old.s,old.id).effects)));continue;}
 globalThis.old489=false;let s=init;const base=equip(8,kind),before=C.basicCadence(base.s,C.find(base.s,base.id)),u=C.find(s,id),t=C.find(s,target),a=C.find(s,ally);assert.equal(C.basicCadence(s,u),before);assert.equal(f.normalAttackRatePct,0);
 u.x=30;u.y=50;t.x=37;t.y=50;a.x=8;a.y=10;u.cooldowns.basic=0;
 let q=act(s,{type:'basic-target',ids:[id],target});const n=tick(q,650);const hit=n.ev.find(e=>e.type==='hit'&&e.actor===id&&e.target===target&&e.basic);assert(hit);assert.equal(hit.damage,kind==='staff'?5.25:5.6);assert(!n.ev.some(e=>e.type.startsWith('caster-')||e.type==='black-vuln457'||e.skill==='Class Sustain'||e.skill==='Staff Primary Drain'));
 if(kind==='staff'){a.x=34;a.y=50;u.cooldowns.basic=1000000;const out=act(s,{type:'weapon-active390',id,target:ally});const b=tick(out,1000);assert(!out.events.some(e=>e.type.startsWith('caster-')));assert(!b.ev.some(e=>e.type.startsWith('caster-')||e.type==='black-vuln457'||e.skill==='Class Sustain'));}
 }}
 console.log('PASS all21 plus6 Wing',kind,['staff','focus'].includes(kind)?'actual normal primary no caster hue, no attack-speed changes; Staff active excluded':'legacy numeric effects exact');
}
