const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function load(f){const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w,console});return w.FormationsActionClocks290;}
const C=load(process.argv[2]||'web/js/action-clocks-core.js'),P=process.argv[3]?load(process.argv[3]):null,plain=x=>JSON.parse(JSON.stringify(x));
const base={teamFight305:true,rules364:true,objective310:'capture',worldWidth335:216.41,captureSeconds335:10,movePct345:100,combatPct345:100,difficulty:'hard'};
const seedFor=shape=>{for(let seed=0;seed<10000;seed++)if(C.bridgeDraft377(seed).slice(0,3).includes(shape))return seed;throw Error('no seed '+shape);};
function make(shape,width=216.41,siege=true){const seed=seedFor(shape),d=C.bridgeDraft377(seed),opts={...base,worldWidth335:width,teamRoster310:[shape,...d.filter(x=>x!==shape).slice(0,2)],enemyRoster321:d.slice(10,13),hero376:true,heroShapes376:[shape],bridge377:true,bridgeSeed377:seed,...(siege?{siege378:true}:{})};const s=C.create(37819,opts);assert(s&&C.valid(s),'create '+shape);return {s,opts};}
if(P)for(const opts of [{...base,teamRoster310:[1,2,3],enemyRoster321:[4,5,6]},make(1,216.41,false).opts]){let a=C.create(312,opts),b=P.create(312,opts);assert.equal(JSON.stringify(a),JSON.stringify(b));for(let i=0;i<120;i++){a=C.tick(a,100);b=P.tick(b,100);assert(a&&b);assert.equal(JSON.stringify(a),JSON.stringify(b));}}
function check(s,label){assert(C.valid(s),label+' invalid @'+s.time+' '+JSON.stringify(s.events.slice(-3)));assert.equal(s.units.length,6);assert.deepEqual(plain(s.capture310.heldMs),[0,0]);assert.equal(s.capture310.owner,null);}
function near(shape,width){const {s}=make(shape,width),h=C.find(s,s.heroOwners376.host),mid=width/2;h.x=mid;h.y=50;const m=s.siegeState378.minions.find(v=>v.side===1);m.x=mid+6;m.y=50;for(const [i,v] of s.units.filter(x=>x.side===1).entries()){v.x=width-15;v.y=27+i*23;}for(const [i,v] of s.units.filter(x=>x.side===0&&x.id!==h.id).entries()){v.x=mid-6-i*4;v.y=40+i*15;v.hp=v.maxHP-20;}assert(C.valid(s));return {s,h,m};}
for(const width of [100,216.41])for(let shape=1;shape<=20;shape++){
 const {s,h,m}=near(shape,width),f=C.act(s,0,{type:'basic-target',ids:[h.id],target:m.id});assert(f&&C.valid(f.state),'basic target '+shape);
 let n=f.state,found=false,seq=n.seq;for(let k=0;k<100&&n.winner===null;k++){n=C.tick(n,50);assert(n,'null basic '+shape+' '+width);check(n,'basic '+shape);if(n.events.some(e=>e.seq>seq&&e.type==='siege-hit378'&&e.actor===h.id)){found=true;break;}seq=n.seq;}
 assert(found,'no actual NPC basic hit '+shape+' width '+width);console.log('basic',width,shape,'PASS');
 for(const type of ['attack','defend']){const {s:q,h:u,m:v}=near(shape,width),allies=q.units.filter(t=>t.side===0&&t.id!==u.id),actions=[{type,id:u.id,target:v.id},{type,id:u.id,x:v.x,y:v.y},...allies.map(t=>({type,id:u.id,target:t.id})),{type,id:u.id}];const a=actions.find(a=>C.preview(q,0,a).ok);assert(a,'no legal skill '+shape+' '+type);const r=C.act(q,0,a);assert(r&&C.valid(r.state),'act invalid '+shape+' '+type);let t=r.state;for(let i=0;i<120&&t.winner===null;i++){const old=t;t=C.tick(t,50);assert(t,'null skill '+shape+' '+type+' @'+old.time);check(t,'skill '+shape+' '+type);}}
}
console.log('PASS all20 native basics and 80 skill activations two widths');
console.log('PASS '+(P?'exact prior parity and ':'')+'all NPC target abilities');
