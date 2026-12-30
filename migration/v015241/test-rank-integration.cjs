const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const web=process.argv[2]||'web',context={window:{}};vm.createContext(context);
for(const f of ['bounty-flips.js','bounty-classes.js','bounty-ranks.js','bounty-maps.js','bounty-tactics.js'])vm.runInContext(fs.readFileSync(path.join(web,'js',f),'utf8'),context);
const {FormationsBountyRanks241:R,FormationsBountyMaps241:M,FormationsBountyTactics219:T}=context.window;
const clean=x=>JSON.parse(JSON.stringify(x)),unit=(shape,color,grade)=>({shape,color,fusionGrade:grade,kingdomHP:1});
const party=[{...unit(1,'Red',1),rosterId:1,level233:3},{...unit(3,'Yellow',1),rosterId:2,level233:2},{...unit(6,'Blue',2),rosterId:3,level233:4}],enemy=[unit(2,'White',1),unit(4,'Black',2),unit(7,'Blue',3)];
let count=0;for(let rank=0;rank<6;rank++)for(let seed=0;seed<16;seed++)for(let stage=0;stage<3;stage++)for(let choice=0;choice<2;choice++){
 const preview=enemy.map((u,i)=>R.enemy(seed,rank,stage,choice,i,{...u,flipped229:T.enemyFlipped(seed,stage,choice,i)}));
 const fresh=T.make(seed,stage,choice,party,preview,true,rank,{},true),old=T.make(seed,stage,choice,party,enemy,true,rank,{},false);
 assert(T.valid(fresh));assert(T.valid(old));assert.deepEqual(clean(fresh.terrain241),clean(M.make(seed,stage,choice,rank)));assert.deepEqual(clean(fresh.walls),clean(fresh.terrain241.walls));assert.equal(old.terrain241,undefined);assert.equal(old.walls.length,2);
 for(let i=0;i<3;i++){const a=fresh.units[3+i],b=old.units[3+i],u=preview[i];assert.equal(a.level233,u.level233);assert.deepEqual(clean(a.growth222),clean(u.growth222));assert.deepEqual(clean(a.mastery240),clean(b.mastery240));assert.equal(a.grade,u.fusionGrade);assert.equal(b.level233,undefined);assert.deepEqual(clean(b.growth222),{hp:rank*3,attack:rank,defense:Math.floor(rank/2),crit:rank*2,ability:rank});}
 const invalid=clean(fresh);invalid.walls=[];assert(!T.valid(invalid));count++;
}
console.log('PASS integrated terrain, real level growth, grade and mastery preview, legacy rank stats and walls, tampered wall rejection:',count,'rank maps.');
