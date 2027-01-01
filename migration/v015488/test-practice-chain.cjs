const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const w={};vm.runInNewContext(fs.readFileSync(process.argv[2],'utf8'),{window:w,console});const C=w.FormationsActionClocks290;
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,movePct345:100,combatPct345:100};
const kinds=['blade','hammer','lance','daggers','staff','focus'];
const roots={Red:['Red'],Yellow:['Yellow'],Blue:['Blue'],White:['White'],Black:['Black'],Brown:['Brown'],Orange:['Red','Orange'],Green:['Yellow','Green'],Purple:['Red','Purple'],Chartreuse:['Yellow','Green','Chartreuse'],Cyan:['Blue','Green','Cyan'],Magenta:['Red','Purple','Magenta'],Indigo:['Blue','Purple','Indigo'],Vermillion:['Red','Orange','Vermillion'],Amber:['Yellow','Orange','Amber'],Spectral:['White','Spectral'],Astral:['Black','Astral'],Umbral:['Black','Umbral'],Pink:['Red','Pink'],Olive:['Yellow','Olive'],Casal:['Blue','Casal']};
function fresh(shape,shop=true){let s=C.create(19,{...base,...(shop?{practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true}:{}),teamRoster310:[shape]});assert(s&&C.valid(s));assert(!s.progress381&&!s.siege378&&!s.spec383&&!s.autoBuy405);const u=s.units.find(v=>v.side===0&&!v.dummy293),t=s.units.find(v=>v.side===1),a=s.units.find(v=>v.friendlyDummy342);return {s,id:u.id,target:t.id,ally:a.id};}
function act(s,a){const q=C.act(s,0,a);assert(q&&C.valid(q.state),JSON.stringify({a,preview:C.preview(s,0,a),out:!!q}));return q.state;}
function tick(s,ms){let ev=[],seq=s.seq;for(let i=0;i<ms/50;i++){s=C.tick(s,50);assert(s&&C.valid(s),JSON.stringify({i,ev:ev.slice(-4)}));ev.push(...s.events.filter(e=>e.seq>seq));seq=s.seq;}return {s,ev};}
function equip(shape,kind,hue=null,wing=false){let {s,id,target,ally}=fresh(shape);s=act(s,{type:'weapon386',id,kind});if(hue)for(const h of roots[hue])s=act(s,{type:'hue387',id,hue:h});if(wing){for(let i=0;i<2;i++)s=act(s,{type:'weapon386',id,branch:'A'});s=act(s,{type:'late426',id,choice:'wing'});}return {s,id,target,ally};}
function stats(s,id){const u=C.find(s,id);return [u.maxHP,C.unitSpeed(s,u),C.basicRange(s,u),C.basicCadence(s,u)];}


for(const [hue,wing] of [[null,false],['Magenta',false],['Red',true]]){
 let {s,id,target}=equip(8,'focus',hue,wing);s=act(s,{type:'weapon386',id,branch:'B'});const u=C.find(s,id),t=C.find(s,target),other=s.units.filter(v=>v.side===1&&v.id!==target);
 u.x=30;u.y=50;t.x=37;t.y=50;for(const [i,v] of other.entries()){v.x=38;v.y=50+(i? -4:4);}u.cooldowns.basic=1000000;u.cooldowns.defend=0;
 s=act(s,{type:'defend',id,x:50,y:50});s=tick(s,1000).s;for(const v of [t,...other])assert.equal(C.find(s,v.id).lightningMark350.owner,id);
 C.find(s,id).cooldowns.basic=0;s=act(s,{type:'basic-target',ids:[id],target});const q=tick(s,650),e=q.ev.filter(e=>e.actor===id),hop=e.filter(e=>e.type==='chain313'),info=C.chainAPInfo488(q.s,id,true);
 assert.equal(hop.length,2);assert.equal(hop[0].nominal488,info.first);assert.equal(hop[1].nominal488,info.second);
 for(const [i,v] of hop.entries()){const hit=e.find(x=>x.type==='hit'&&x.target===v.target&&x.basic);assert(hit);assert(Math.abs(hit.damage-(i?info.second:info.first))<.002);}
 const first=e.find(x=>x.type==='hit'&&x.target===target&&x.basic);assert.equal(first.damage,5.6);assert(!C.find(q.s,target).lightningMark350);for(const v of other)assert.equal(C.find(q.s,v.id).lightningMark350.owner,id);
 console.log('PASS actual practice Focus B hero AP both hops',hue,wing,first.damage,info.first,info.second);
}
