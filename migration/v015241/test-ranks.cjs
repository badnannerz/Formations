const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const p=process.argv[2]||'/tmp/forms181/web',context={window:{}};vm.createContext(context);
for(const f of ['bounty-flips.js','bounty-classes.js'])vm.runInContext(fs.readFileSync(path.join(p,'js',f),'utf8'),context);
vm.runInContext(fs.readFileSync(path.join(p,'js/bounty-ranks.js'),'utf8'),context);
const K=context.window.FormationsBountyClasses222,R=context.window.FormationsBountyRanks241;
const primitive=['Red','Blue','Yellow','White','Black','Brown','Spectral','Astral','Umbral','Rainbow'];
const template={reward:5,shards:2,fragment:'Red',fragmentCount:3,element:{type:'regular',shape:3},team:[{shape:3,color:'Blue',fusionGrade:2}]};
let rainbow=0;
for(let rank=0;rank<6;rank++)for(let seed=0;seed<100;seed++)for(let stage=0;stage<3;stage++)for(let choice=0;choice<2;choice++){
 const u=template.team[0],v=R.enemy(seed,rank,stage,choice,0,u),g={};assert.equal(v.generation235,undefined);assert.equal(v.fusionGrade,u.fusionGrade);assert(v.level233>=Math.min(...R.profiles[rank].levels)&&v.level233<=Math.max(...R.profiles[rank].levels));
 for(let l=2;l<=v.level233;l++){for(const [k,n] of Object.entries(K.growth(seed,11+(stage+1)*101+(choice+1)*1009,l,u.shape,'balanced',false)))g[k]=(g[k]||0)+n;}
 assert.equal(JSON.stringify(g),JSON.stringify(v.growth222));const o=R.rewards(seed,rank,stage,choice,template);
 assert.equal(o.reward,template.reward);assert.equal(o.shards,template.shards);assert.equal(o.fragmentCount,template.fragmentCount);assert(primitive.includes(o.fragment));assert.equal(o.element.shape,template.element.shape);if(rank===2)assert.equal(o.element.type,'regular');if(rank>=4)assert.equal(o.element.type,'greater');
 if(rank===5&&o.fragment==='Rainbow')rainbow++;
 assert(!R.rewards(seed,rank,stage,choice,{team:[],detour:'rest',reward:0}).fragment);
}
assert(rainbow>35&&rainbow<85);console.log('PASS 3600 deterministic enemy rolls and specialty rewards, preserved material slots/grade and no extra resources. Mythic Rainbow',rainbow,'/600.');
