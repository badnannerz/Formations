/* Formations v0.3: compatible local saves and one previous valid revision. */
const FormationsSave=(()=>{
 const bountySlots=['formations:bounties:profile:v1','formations:bounties:legacy227:v1',...Array.from({length:3},(_,i)=>'formations:bounties:slot:'+(i+3)+':v1')],bountyPointer='formations:bounties:active-slot:v1';
 const keys=['rooted:journey:v1','rooted.pure.arena.save.v1','rooted:formations-career:v1','rooted:formation-book:v1','rooted:arcane-collection:v1','rooted:formation-collection:v1','rooted:ow:positions','rooted:ow:discoveries','rooted:ow:zoom','rooted:ow:preview','rooted-pure:rooted-av-v1','rooted-pure:rooted.formations.campaign.v1','rooted.coach','rooted-speed220','rooted-formations-flip','rooted-arena-theme-v1','rooted-journey-music-v1','formations:accessibility:v1','formations:tutorial:v1','formations:advanced-training:v1','formations:practice-arena:v1','formations:arena-options:v1','formations:arena-color-pool:v1','formations:arena-mode:v1','formations:welcome:v1','formations:cpu-auto:v1','formations:counter-history:v1','formations:expeditions:run:v1','formations:expeditions:profile:v1','formations:expeditions:world:v1','formations:expeditions:world:v2','formations:expeditions:world:v3','formations:expeditions:profile:v2',...bountySlots,bountyPointer];
 const prefix='formations:previous:',limit=2e6; let warning='',locked=false,recovered=0;
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 function valid(k,v){if(typeof v!=='string'||v.length>limit)return false;try{
 if(['rooted:ow:zoom','rooted:ow:preview','rooted-formations-flip','formations:welcome:v1','formations:cpu-auto:v1'].includes(k))return /^[01]$/.test(v);
 if(k==='rooted.coach')return /^(on|off)$/.test(v);
 if(k==='rooted-arena-theme-v1')return /^(original|grove|prism|mountain|river|astral|citadel|shatter|eternal)$/.test(v);
 if(k.endsWith('campaign.v1'))return /^[0-6]$/.test(v);
 const x=JSON.parse(v);if(!clean(x))return false;if(bountySlots.includes(k))return !!window.FormationsBounties215?.valid(x);if(k===bountyPointer)return object(x)&&Object.keys(x).length===1&&Number.isInteger(x.slot)&&x.slot>=1&&x.slot<=5;if(k==='formations:expeditions:world:v3')return !!window.FormationsExpeditionRogueValid?.(x);if(k==='formations:expeditions:world:v2')return !!window.FormationsExpeditionPartyValid?.(x);if(k==='formations:expeditions:world:v1')return !!window.FormationsExpeditionWorldValid?.(x);if(k==='formations:expeditions:profile:v1'||k==='formations:expeditions:profile:v2')return !!window.FormationsExpeditionsCore?.profileValid(x);if(k==='formations:expeditions:run:v1')return !!window.FormationsExpeditionsCore?.valid(x);if(k==='formations:arena-color-pool:v1')return Array.isArray(x)&&x.every(y=>typeof y==='string');if(k==='rooted:formation-book:v1')return Array.isArray(x)&&x.every(y=>typeof y==='string');if(!object(x))return false;
 if(k==='formations:arena-mode:v1')return ['architects','support','tertiary','wild'].includes(x.mode);if(k==='formations:advanced-training:v1')return Number.isInteger(x.completed)&&x.completed>=0&&x.completed<=6;
 if(k==='formations:tutorial:v1')return Number.isInteger(x.completed)&&x.completed>=0&&x.completed<=5;
 if(k==='formations:accessibility:v1')return typeof x.colors==='boolean'&&typeof x.large==='boolean';
 if(k==='rooted:journey:v1')return x.schema===1&&object(x.records)&&Number.isInteger(x.unlocked)&&x.unlocked>=1&&x.unlocked<=8&&(!x.checkpoint||game(x.checkpoint.g));
 if(k==='formations:practice-arena:v1')return x.schema===1&&game(x.g)&&!!x.g.settings.beginner08;
 if(k==='rooted.pure.arena.save.v1')return x.schema===1&&game(x.g)&&!x.g.settings.campaign;
 if(k==='rooted:formations-career:v1')return x.schema===1&&object(x.arena)&&object(x.speed);
 if(k==='rooted:arcane-collection:v1')return object(x.recipes)&&Array.isArray(x.rounds);
 if(k==='rooted:formation-collection:v1')return object(x.records)&&Array.isArray(x.rounds);
 return true;}catch{return false;}}
 function game(g){return object(g)&&typeof g.id==='string'&&Number.isInteger(g.round)&&g.round>=1&&['recruit','battle'].includes(g.phase)&&g.humans===1&&object(g.settings)&&[3,5,7].includes(g.settings.shapes)&&Array.isArray(g.p)&&g.p.length===g.settings.arena&&g.p.every(p=>object(p)&&Array.isArray(p.board)&&Array.isArray(p.shop)&&Number.isFinite(p.hp)&&Number.isFinite(p.gold));}
 const raw=k=>localStorage.getItem(k);
 const clean=(x,depth=0)=>depth<100&&(!x||typeof x!=='object'||Object.keys(x).every(k=>!['__proto__','constructor','prototype'].includes(k)&&clean(x[k],depth+1)));
 function getItem(k){const v=raw(k);if(!keys.includes(k)||v===null||valid(k,v))return v;const prev=raw(prefix+k);if(valid(k,prev)){localStorage.setItem(k,prev);recovered++;return prev;}warning='A damaged save was found. Export a backup before replacing it.';return v;}
 function setItem(k,v){if(locked)return;v=String(v);if(!keys.includes(k)){localStorage.setItem(k,v);return;}if(!valid(k,v)){warning='Invalid save refused.';throw Error(warning);}const old=raw(k);if(old===v)return;try{localStorage.setItem(k,v);}catch(e){warning='Storage full or unavailable. Export your progress.';throw e;}if(valid(k,old)||old===null){try{localStorage.setItem(prefix+k,old??v);}catch{warning='Progress saved, but previous-revision backup could not be updated.';}}}
 function removeItem(k){if(locked)return;localStorage.removeItem(k);if(keys.includes(k))localStorage.removeItem(prefix+k);}
 function snapshot(previous=false){const data={};for(const k of keys){const v=raw((previous?prefix:'')+k);if(valid(k,v))data[k]=v;}return {format:'formations-save',schema:1,created:new Date().toISOString(),data};}
 function parse(text){if(typeof text!=='string'||text.length>8e6)throw Error('Backup too large');const x=JSON.parse(text);if(!object(x)||x.format!=='formations-save'||x.schema!==1||!object(x.data)||!Object.keys(x.data).length)throw Error('Not a Formations backup');for(const [k,v] of Object.entries(x.data))if(!keys.includes(k)||!valid(k,v))throw Error('Invalid or unsupported save entry: '+k);return x.data;}
 function restore(data,replace=true){parse(JSON.stringify({format:'formations-save',schema:1,data}));const changes=replace?keys:Object.keys(data);const old=changes.map(k=>[k,raw(k),raw(prefix+k)]);try{for(const k of changes){localStorage.removeItem(prefix+k);if(Object.hasOwn(data,k))localStorage.setItem(k,data[k]);else localStorage.removeItem(k);}locked=true;}catch(e){for(const [k,v,b] of old){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);if(b===null)localStorage.removeItem(prefix+k);else localStorage.setItem(prefix+k,b);}catch{warning='Recovery incomplete. Use your exported backup.';}}throw e;}}
 return {getItem,setItem,removeItem,snapshot,parse,restore,keys,status:()=>({warning,recovered,locked})};
})();
// Same-origin adventure frame uses the shared validated save API.
window.FormationsSave=FormationsSave;
