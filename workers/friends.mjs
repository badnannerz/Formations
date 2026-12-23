// Private, opt-in friend presence. Public friend codes are not credentials.
// All friendship transitions are serialized by one SQLite Durable Object.
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const random=(size)=>crypto.getRandomValues(new Uint8Array(size));
const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const digest=async s=>hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))));
const code=()=>Array.from(random(10),x=>alphabet[x&31]).join('');
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
const fail=(message,status=400)=>json({error:message},status);
const name=x=>typeof x==='string'?x.trim().slice(0,20)||'Player':'Player';
const cleanCode=x=>typeof x==='string'?x.trim().toUpperCase().replace(/[- ]/g,''):'';
const validCode=x=>/^[A-HJ-NP-Z2-9]{10}$/.test(x);
const actions=new Set(['register','presence','friends','request','accept','remove','disconnect','delete']);
const activities=new Set(['Idle','Arena lobby','Arena recruiting','Arena battle','Arena results','Watching Arena','Watching Expeditions','Expeditions','Kingdoms','Journey','Training']);
const kinds=new Set(['classic','architects','tertiary','support','wild','pure','speed','']);
export default {
 async fetch(req,env){const u=new URL(req.url);if(!u.pathname.startsWith('/api/friends/'))return env.ASSETS.fetch(req);
  if(req.method!=='POST')return fail('Method not allowed',405);
  const origin=req.headers.get('Origin');if(origin&&origin!==u.origin)return fail('Origin not allowed',403);
  if(!actions.has(u.pathname.split('/').at(-1)))return fail('Not found',404);
  return env.FRIENDS.get(env.FRIENDS.idFromName('private-friends-v1')).fetch(req);
 }
};
export class FriendsPresence {
 constructor(ctx,env){this.sql=ctx.storage.sql;this.now=()=>Date.now();
  this.sql.exec('CREATE TABLE IF NOT EXISTS players (code TEXT PRIMARY KEY, token TEXT UNIQUE NOT NULL, name TEXT NOT NULL, seen INTEGER NOT NULL DEFAULT 0, activity TEXT NOT NULL DEFAULT \'Idle\', kind TEXT NOT NULL DEFAULT \'\', size INTEGER NOT NULL DEFAULT 0, watch TEXT NOT NULL DEFAULT \'\')');
  if(!this.sql.exec('PRAGMA table_info(players)').toArray().some(x=>x.name==='solo_watch'))this.sql.exec("ALTER TABLE players ADD COLUMN solo_watch TEXT NOT NULL DEFAULT ''");
  this.sql.exec('CREATE TABLE IF NOT EXISTS relationships (lo TEXT NOT NULL, hi TEXT NOT NULL, sender TEXT NOT NULL, accepted INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(lo,hi))');
  this.sql.exec('CREATE INDEX IF NOT EXISTS relationships_hi ON relationships(hi)');
  this.sql.exec('CREATE TABLE IF NOT EXISTS signup_limit (ip TEXT PRIMARY KEY, period INTEGER NOT NULL, count INTEGER NOT NULL)');
 }
 row(q,...args){return this.sql.exec(q,...args).toArray()[0];}
 rows(q,...args){return this.sql.exec(q,...args).toArray();}
 async fetch(req){try{
   if(req.method!=='POST')return fail('Method not allowed',405);
   const action=new URL(req.url).pathname.split('/').at(-1);
   const raw=await req.text();if(raw.length>4096)return fail('Request too large',413);
   let b;try{b=JSON.parse(raw||'{}')}catch{return fail('Invalid request')};if(!b||typeof b!=='object'||Array.isArray(b))return fail('Invalid request');
   if(action==='register')return await this.register(req,b);
   const bearer=req.headers.get('Authorization')||'',token=bearer.startsWith('Bearer ')?bearer.slice(7):'';
   if(!/^[a-f0-9]{64}$/.test(token))return fail('Sign in with your device first',401);
   const hash=await digest(token),p=this.row('SELECT code,name FROM players WHERE token=?',hash);
   if(!p)return fail('This device identity is not registered',401);
   if(action==='presence'){
    const activity=activities.has(b.activity)?b.activity:'Idle',kind=kinds.has(b.kind)?b.kind:'',size=[3,5].includes(b.size)?b.size:0,watch=/^[A-Z0-9]{6}$/.test(b.watch||'')&&['Arena lobby','Arena recruiting','Arena battle','Arena results'].includes(activity)?b.watch:'',solo=!watch&&/^[a-f0-9]{32}$/.test(b.solo||'')&&['Arena recruiting','Arena battle','Arena results','Expeditions'].includes(activity)?b.solo:'';
    this.sql.exec('UPDATE players SET name=?,seen=?,activity=?,kind=?,size=?,watch=?,solo_watch=? WHERE code=?',name(b.name||p.name),this.now(),activity,kind,size,watch,solo,p.code);
   }else if(action==='disconnect'){this.sql.exec("UPDATE players SET seen=0,watch='',solo_watch='' WHERE code=?",p.code);}
   else if(action==='delete'){this.sql.exec('DELETE FROM relationships WHERE lo=? OR hi=?',p.code,p.code);this.sql.exec('DELETE FROM players WHERE code=?',p.code);return json({deleted:true});}
   else if(['request','accept','remove'].includes(action)){
    const other=cleanCode(b.code);if(!validCode(other)||other===p.code)return fail('Enter a different player’s friend code');
    const target=this.row('SELECT code FROM players WHERE code=?',other);if(!target)return fail('Friend code not found',404);
    const [lo,hi]=[p.code,other].sort(),rel=this.row('SELECT sender,accepted FROM relationships WHERE lo=? AND hi=?',lo,hi);
    if(action==='request'){
     if(!rel){const tally=this.row('SELECT COUNT(*) AS n FROM relationships WHERE lo=? OR hi=?',p.code,p.code).n,them=this.row('SELECT COUNT(*) AS n FROM relationships WHERE lo=? OR hi=?',other,other).n;if(tally>=32||them>=32)return fail('Friend list or pending request limit reached',409);this.sql.exec('INSERT INTO relationships(lo,hi,sender,accepted) VALUES (?,?,?,0)',lo,hi,p.code);}
     else if(!rel.accepted&&rel.sender===other)this.sql.exec('UPDATE relationships SET accepted=1 WHERE lo=? AND hi=?',lo,hi);
    }else if(action==='accept'){if(!rel||rel.sender===p.code||rel.accepted)return fail('No incoming request',409);this.sql.exec('UPDATE relationships SET accepted=1 WHERE lo=? AND hi=?',lo,hi);}
    else this.sql.exec('DELETE FROM relationships WHERE lo=? AND hi=?',lo,hi);
   }else if(action!=='friends')return fail('Not found',404);
   return json(this.snapshot(p.code));
  }catch(e){return fail('Friend service temporarily unavailable',503)}
 }
 async register(req,b){
  // Never store the client secret itself. Device registration is idempotent.
  const token=typeof b.token==='string'?b.token:'';if(!/^[a-f0-9]{64}$/.test(token))return fail('Invalid device identity');
  const hash=await digest(token),existing=this.row('SELECT code FROM players WHERE token=?',hash);if(existing)return json(this.snapshot(existing.code));
  const period=Math.floor(this.now()/3600000),ip=await digest((req.headers.get('CF-Connecting-IP')||'test')+'|'+period);
  this.sql.exec('DELETE FROM signup_limit WHERE period<?',period-1);
  const n=this.row('SELECT count FROM signup_limit WHERE ip=?',ip);if(n&&n.count>=12)return fail('Too many registrations. Try again later.',429);
  if(this.row('SELECT COUNT(*) AS n FROM players').n>=5000)return fail('Friend service is at capacity',503);
  let c;do{c=code()}while(this.row('SELECT code FROM players WHERE code=?',c));
  this.sql.exec('INSERT INTO players(code,token,name) VALUES (?,?,?)',c,hash,name(b.name));
  this.sql.exec('INSERT INTO signup_limit(ip,period,count) VALUES (?,?,1) ON CONFLICT(ip) DO UPDATE SET count=count+1',ip,period);
  return json(this.snapshot(c));
 }
 snapshot(me){
  const own=this.row('SELECT code,name FROM players WHERE code=?',me),relationships=this.rows('SELECT p.code,p.name,p.seen,p.activity,p.kind,p.size,p.watch,p.solo_watch,r.sender,r.accepted FROM relationships r JOIN players p ON p.code=CASE WHEN r.lo=? THEN r.hi ELSE r.lo END WHERE r.lo=? OR r.hi=?',me,me,me);
  const cutoff=this.now()-120000,friends=[],incoming=[],outgoing=[];
  for(const x of relationships){const row={code:x.code,name:x.name};if(x.accepted){const online=x.seen>cutoff;friends.push({...row,online,activity:online?x.activity:'Offline',kind:online?x.kind:'',size:online?x.size:0,watch:online?x.watch:'',solo:online?x.solo_watch:''});}else (x.sender===me?outgoing:incoming).push(row);}
  friends.sort((a,b)=>Number(b.online)-Number(a.online)||a.name.localeCompare(b.name));
  return {me:own,friends,incoming,outgoing};
 }
}
