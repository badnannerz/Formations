const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const w={};vm.runInNewContext(fs.readFileSync(process.argv[2],'utf8'),{window:w,console});const C=w.FormationsActionClocks290;
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,movePct345:100,combatPct345:100};
const kinds=['blade','hammer','lance','daggers','staff','focus'];
const roots={Red:['Red'],Yellow:['Yellow'],Blue:['Blue'],White:['White'],Black:['Black'],Brown:['Brown'],Orange:['Red','Orange'],Green:['Yellow','Green'],Purple:['Red','Purple'],Chartreuse:['Yellow','Green','Chartreuse'],Cyan:['Blue','Green','Cyan'],Magenta:['Red','Purple','Magenta'],Indigo:['Blue','Purple','Indigo'],Vermillion:['Red','Orange','Vermillion'],Amber:['Yellow','Orange','Amber'],Spectral:['White','Spectral'],Astral:['Black','Astral'],Umbral:['Black','Umbral'],Pink:['Red','Pink'],Olive:['Yellow','Olive'],Casal:['Blue','Casal']};
function fresh(shape,shop=true){let s=C.create(19,{...base,...(shop?{practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true}:{}),teamRoster310:[shape]});assert(s&&C.valid(s));assert(!s.progress381&&!s.siege378&&!s.spec383&&!s.autoBuy405);const u=s.units.find(v=>v.side===0&&!v.dummy293),t=s.units.find(v=>v.side===1),a=s.units.find(v=>v.friendlyDummy342);return {s,id:u.id,target:t.id,ally:a.id};}
function act(s,a){const q=C.act(s,0,a);assert(q&&C.valid(q.state),JSON.stringify({a,preview:C.preview(s,0,a),out:!!q}));return q.state;}
function tick(s,ms){let ev=[],seq=s.seq;for(let i=0;i<ms/50;i++){s=C.tick(s,50);assert(s&&C.valid(s),JSON.stringify({i,ev:ev.slice(-4)}));ev.push(...s.events.filter(e=>e.seq>seq));seq=s.seq;}return {s,ev};}
function equip(shape,kind,hue=null,wing=false){let {s,id,target,ally}=fresh(shape);s=act(s,{type:'weapon386',id,kind});if(hue)for(const h of roots[hue])s=act(s,{type:'hue387',id,hue:h});if(wing){for(let i=0;i<2;i++)s=act(s,{type:'weapon386',id,branch:'A'});s=act(s,{type:'late426',id,choice:'wing'});}return {s,id,target,ally};}
function stats(s,id){const u=C.find(s,id);return [u.maxHP,C.unitSpeed(s,u),C.basicRange(s,u),C.basicCadence(s,u)];}

for(const kind of kinds){
 let {s,id}=equip(2,kind),u=C.find(s,id);u.hp=u.maxHP*.37;const ratio=u.hp/u.maxHP,base=C.skills(u.shape,s).hp;
 for(const hue of ['Brown','Spectral','Brown','Casal','Brown','Umbral','Brown']){
  s=act(s,{type:'hue387',id,hue});u=C.find(s,id);const w=C.weapon386(s,id),bonus=hue==='Brown'?15:25;
  assert.equal(C.hue387(s,id).effects.maxHpPct487,bonus);assert.equal(u.maxHP,Math.round(base*(1+(w.hpPct+bonus)/100)+w.hpFlat));assert(Math.abs(u.hp/u.maxHP-ratio)<.001);
 }
 for(let i=0;i<2;i++)s=act(s,{type:'weapon386',id,branch:'A'});
 s=act(s,{type:'late426',id,choice:'wing'});u=C.find(s,id);const w=C.weapon386(s,id);assert.equal(C.hue387(s,id).effects.maxHpPct487,35);assert.equal(u.maxHP,Math.round(base*(1+(w.hpPct+35)/100)+w.hpFlat));assert(Math.abs(u.hp/u.maxHP-ratio)<.001);
 s=act(s,{type:'practice-reset482',id});u=C.find(s,id);assert.equal(u.maxHP,base);assert(Math.abs(u.hp/u.maxHP-ratio)<.001);assert.equal(C.weapon386(s,id).equipped482,false);assert.equal(C.hue387(s,id).hue,'Unbound');assert.equal(C.lateShop426(s,id),null);console.log('PASS actual practice Brown15/hybrids25/Wing35 and neutral reset',kind);
}
