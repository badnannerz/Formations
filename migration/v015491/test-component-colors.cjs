const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const w={};vm.runInNewContext(fs.readFileSync(process.argv[2],'utf8'),{window:w,console});const C=w.FormationsActionClocks290;
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,movePct345:100,combatPct345:100};
const kinds=['blade','hammer','lance','daggers','staff','focus'];
const roots={Red:['Red'],Yellow:['Yellow'],Blue:['Blue'],White:['White'],Black:['Black'],Brown:['Brown'],Orange:['Red','Orange'],Green:['Yellow','Green'],Purple:['Red','Purple'],Chartreuse:['Yellow','Green','Chartreuse'],Cyan:['Blue','Green','Cyan'],Magenta:['Red','Purple','Magenta'],Indigo:['Blue','Purple','Indigo'],Vermillion:['Red','Orange','Vermillion'],Amber:['Yellow','Orange','Amber'],Spectral:['White','Spectral'],Astral:['Black','Astral'],Umbral:['Black','Umbral'],Pink:['Red','Pink'],Olive:['Yellow','Olive'],Casal:['Blue','Casal']};
function fresh(shape,shop=true){let s=C.create(19,{...base,...(shop?{practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,...(globalThis.old491?{}:{componentHue491:true})}:{}),teamRoster310:[shape]});assert(s&&C.valid(s));assert(!s.progress381&&!s.siege378&&!s.spec383&&!s.autoBuy405);const u=s.units.find(v=>v.side===0&&!v.dummy293),t=s.units.find(v=>v.side===1),a=s.units.find(v=>v.friendlyDummy342);return {s,id:u.id,target:t.id,ally:a.id};}
function act(s,a){const q=C.act(s,0,a);assert(q&&C.valid(q.state),JSON.stringify({a,preview:C.preview(s,0,a),out:!!q}));return q.state;}
function tick(s,ms){let ev=[],seq=s.seq;for(let i=0;i<ms/50;i++){s=C.tick(s,50);assert(s&&C.valid(s),JSON.stringify({i,ev:ev.slice(-4)}));ev.push(...s.events.filter(e=>e.seq>seq));seq=s.seq;}return {s,ev};}
function equip(shape,kind,hue=null,wing=false){let {s,id,target,ally}=fresh(shape);s=act(s,{type:'weapon386',id,kind});if(hue)for(const h of roots[hue])s=act(s,{type:'hue387',id,hue:h});if(wing){for(let i=0;i<2;i++)s=act(s,{type:'weapon386',id,branch:'A'});s=act(s,{type:'late426',id,choice:'wing'});}return {s,id,target,ally};}
function stats(s,id){const u=C.find(s,id);return [u.maxHP,C.unitSpeed(s,u),C.basicRange(s,u),C.basicCadence(s,u)];}



const components={Orange:[1,1,0],Amber:[1,2,0],Vermillion:[2,1,0],Green:[0,1,1],Chartreuse:[0,2,1],Cyan:[0,1,2],Purple:[1,0,1],Magenta:[2,0,1],Indigo:[1,0,2]};
for(const kind of kinds){
 for(const [hue,[red,yellow,blue]] of Object.entries(components)){
  let {s,id}=equip(2,kind,hue),e=C.hue387(s,id).effects;
  if(['staff','focus'].includes(kind)){assert.equal(e.normalAttackRatePct,0);assert.equal(e.abilityEchoPct,yellow*30);assert.equal(e.abilityDamagePct,red*15);assert.equal(e.abilityHealPct,red*15);assert.equal(e.abilityShieldPct,red*15);assert.equal(e.abilitySplashPct,blue*20);assert.equal(e.abilitySupportRipplePct,blue*(kind==='staff'?35:20));}else{assert.equal(e.normalAttackRatePct,yellow*30);const r=['blade','hammer'].includes(kind)?'normalBurstPct':kind==='lance'?'lanceLongDamagePct':'daggerComboDamagePct',b=['blade','hammer'].includes(kind)?'normalCleavePct':kind==='lance'?'lancePiercePct':'daggerComboSplashPct';assert.equal(e[r],red*50);assert.equal(e[b],blue*(kind==='daggers'?30:20));}
 }
 for(const hue of Object.keys(roots).filter(h=>!components[h]))for(const wing of roots[hue].length===1?[false,true]:[false]){
  globalThis.old491=false;let a=equip(2,kind,hue,wing);globalThis.old491=true;let b=equip(2,kind,hue,wing);globalThis.old491=false;assert.deepEqual(JSON.parse(JSON.stringify(C.hue387(a.s,a.id).effects)),JSON.parse(JSON.stringify(C.hue387(b.s,b.id).effects)));
 }
 console.log('PASS actual exact9 component profiles, old6 base +6 hybrids +6 Wings unchanged',kind);
}
