const {chromium}=require('playwright'), assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const route=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',file=path.resolve(root,route);if(!file.startsWith(root+path.sep))throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(fs.readFileSync(file));}catch{res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
const page=await browser.newPage({viewport:{width:412,height:915},isMobile:true,hasTouch:true,serviceWorkers:'block'});
await page.goto('http://127.0.0.1:'+server.address().port);
await page.waitForFunction(()=>!!window.FormationsExpeditionGear&&!!window.FormationsKingdomsCombat);
const comparisons=await page.evaluate(()=>{
 const G=window.FormationsExpeditionGear,C=window.FormationsKingdomsCombat,pad=x=>[...x,...Array(10-x.length).fill(null)],u=(shape,color)=>({shape,color,count:1,fusionGrade:1}),army=pad([u(1,'Orange'),u(3,'Red'),u(7,'Blue')]),enemy=pad([u(2,'Brown'),u(4,'Blue'),u(6,'Yellow')]);
 function opening(equipment,expeditionGearBySlot){const s=C.create(army,enemy,314159,{playerFirst:true,expeditionParty:true,expeditionFusion:true,equipment,expeditionGearBySlot});try{return s.step().frames[0].b[0].map(x=>({attack:x.a,hp:x.max}));}finally{s.close();}}
 const none=opening({}),matched=opening({},G.affinity({weapon:'needle',armor:'ironplate'},army,3)),legacy=opening(G.effect({weapon:'sunlance'}));
 return {none,matched,legacy};
});
assert(comparisons.none.every(x=>x.attack>0&&x.hp>0));
assert(comparisons.matched[0].attack>comparisons.none[0].attack);
assert.equal(comparisons.matched[1].attack,comparisons.none[1].attack);
assert.equal(comparisons.matched[1].hp,comparisons.none[1].hp);
assert(comparisons.matched[2].hp>comparisons.none[2].hp);
assert(comparisons.legacy.every((x,i)=>x.attack>comparisons.none[i].attack));
console.log('PASS native Expedition combat: weapon and armor match only eligible recruits, legacy universal gear still applies.',JSON.stringify(comparisons));
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
