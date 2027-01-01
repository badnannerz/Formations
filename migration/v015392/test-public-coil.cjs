const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function load(f){const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w,console});return w.FormationsActionClocks290;}const C=load(process.argv[2]||'web/js/action-clocks-core.js'),P=process.argv[3]?load(process.argv[3]):null,plain=x=>JSON.parse(JSON.stringify(x));
const base={teamFight305:true,rules364:true,objective310:'capture',worldWidth335:1280,captureSeconds335:10,movePct345:100,combatPct345:100,difficulty:'hard',longBridge380:true,bridge377:true,hero376:true,siege378:true,progress381:true};
const seedFor=shape=>{for(let seed=0;seed<10000;seed++)if(C.bridgeDraft377(seed).slice(0,3).includes(shape))return seed;throw Error('no seed '+shape);};
function make(shape=8,co=false,spec=true){const seed=seedFor(shape),d=C.bridgeDraft377(seed),guest=d[3],allies=[shape,...(co?[guest]:[]),...d.filter(x=>x!==shape&&(!co||x!==guest)).slice(0,co?1:2)],opts={...base,bridgeSeed377:seed,heroShapes376:co?[shape,guest]:[shape],teamRoster310:allies,enemyRoster321:d.slice(10,13),spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,...(spec?{weaponActives391:true}:{})};const s=C.create(38119,opts);assert(s&&C.valid(s));return {s,opts};}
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


let seed=0;while(!C.bridgeDraft377(seed).slice(0,3).includes(4)||!C.bridgeDraft377(seed).slice(3,6).includes(9))seed++;const d=C.bridgeDraft377(seed);let {opts}=make(4,true);opts.bridgeSeed377=seed;opts.heroShapes376=[4,9];opts.teamRoster310=[4,9,d.find(v=>v!==4&&v!==9)];opts.enemyRoster321=d.slice(10,13);let s=C.create(391,opts);assert(C.valid(s));const h=H(s),hex=C.find(s,s.heroOwners376.guest),t=s.siegeState378.minions.find(v=>v.side===1);for(const u of s.units)u.cooldowns.basic=10000;h.x=100;h.y=50;hex.x=94;hex.y=50;t.x=106;t.y=50;t.hp=2;for(const u of [h,hex])s.weaponState386.heroes.find(r=>r.id===u.id).departed=true;s.progressState381.heroes.find(r=>r.id===hex.id).xp=20;assert(C.valid(s));s=act(s,{type:'attack',id:hex.id,target:t.id},'guest');assert(s.coils314.some(a=>a.target===t.id));s=act(s,{type:'weapon-active390',id:h.id,target:t.id});assert(C.valid(s)&&!s.coils314.some(a=>a.target===t.id));assert(C.target378(s,t.id).hp===0&&C.progress381(s,h.id).gold===4);assert(s.events.some(e=>e.type==='coil-end'&&e.target===t.id&&e.reason==='target KO'));console.log('PASS actual public host Hammer KO retires allied guest Coil before state delivery');
