// Deterministic worker lifecycle tests using actual release bytes and worker source.
// Runs without a browser; browser integration is in test-offline-updates.cjs.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{webcrypto}=require('node:crypto');
const root=path.resolve(__dirname,'../../web'),source=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const names=JSON.parse(source.match(/const FILES=(\[.*?\]);/)[1]);const version=source.match(/const CACHE='([^']+)'/)[1];
const hash=Object.fromEntries(names.map(name=>[name,require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex')]));
const code=source.replace(/const HASHES=\{.*?\};/,'const HASHES='+JSON.stringify(hash)+';');
const origin='https://test.local/',tab={id:'one',url:origin},handlers={},store=new Map();
let missing=false,corrupt=false,skip=0,claim=0,tabs=[tab],afterList=null;
const cacheStorage={
 has:async k=>store.has(k),keys:async()=>[...store.keys()],
 delete:async k=>store.delete(k),
 open:async k=>{
  if(!store.has(k))store.set(k,new Map());const map=store.get(k);
  return {
   addAll:async requests=>{for(const r of requests){const n=new URL(r.url).pathname.slice(1);if(missing&&n==='index.html')throw Error('Missing download');map.set(r.url,Buffer.from(fs.readFileSync(path.join(root,n))));}},
   match:async k=>{const b=map.get(k.href||k);return b&&{arrayBuffer:async()=>corrupt&&String(k).includes('index.html')?Buffer.from('bad'):b};}
  };
 }
};
vm.runInNewContext(code,{URL,Request,Headers,Response,Uint8Array,crypto:webcrypto,caches:cacheStorage,self:{
 location:{href:origin+'sw.js'},registration:{scope:origin},addEventListener:(type,cb)=>handlers[type]=cb,
 skipWaiting:async()=>{skip++;},clients:{claim:async()=>{claim++;},matchAll:async()=>{const result=[...tabs];if(afterList)afterList();return result;}}
}});
async function fire(name,extra={}){let waiting;handlers[name]({...extra,waitUntil:p=>waiting=p});await waiting;}
async function activate(){let reply;await fire('message',{data:{type:'FORMATIONS_ACTIVATE_UPDATE'},source:tab,ports:[{postMessage:m=>reply=m}]});return reply;}
(async()=>{
 missing=true;await assert.rejects(fire('install'));assert.equal(await cacheStorage.has(version),false);
 missing=false;corrupt=true;await assert.rejects(fire('install'));assert.equal(await cacheStorage.has(version),false);
 corrupt=false;await fire('install');assert.equal(skip,0);assert.equal(await cacheStorage.has(version),true);
 tabs=[tab,{id:'two',url:origin}];assert.equal((await activate()).ok,false);assert.equal(skip,0);
 tabs=[tab];corrupt=true;assert.equal((await activate()).ok,false);assert.equal(skip,0);
 corrupt=false;afterList=()=>{tabs=[tab,{id:'two',url:origin}];afterList=null;};assert.equal((await activate()).ok,false);assert.equal(skip,0);
 tabs=[tab];assert.equal((await activate()).ok,true);assert.equal(skip,1);
 const old='formations-offline-vOLD',unrelated='unrelated';await cacheStorage.open(old);await cacheStorage.open(unrelated);await fire('activate');
 assert.equal(await cacheStorage.has(old),false);assert.equal(await cacheStorage.has(unrelated),true);assert.equal(await cacheStorage.has(version),true);assert.equal(claim,1);
 console.log('PASS actual release worker: missing/corrupt install rejected, no background skipWaiting, competing tab blocked, damaged downloaded update blocked, late new tab blocked, sole tab activates, only obsolete Formations cache removed');
})().catch(e=>{console.error(e);process.exit(1);});
