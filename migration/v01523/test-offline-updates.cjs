// Chromium integration: real service worker and complete release files, served
// locally with a simulated newer release. No production network or saves.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const web = path.resolve(__dirname, '../../web');
const sha = b=>crypto.createHash('sha256').update(b).digest('hex');
const sw = fs.readFileSync(path.join(web,'sw.js'),'utf8');
const current = sw.match(/const CACHE='formations-offline-(v[\d.]+)'/)[1];
const next = current+'.991', broken = current+'.990';
let served=current, bad=false;
const read=(name,version)=>{
 const b=fs.readFileSync(path.join(web,name));
 if(name==='index.html'||name==='js/18.js')return Buffer.from(b.toString().replaceAll(current,version));
 return b;
};
const serviceWorker=version=>{
 const source=sw.replace("formations-offline-"+current,"formations-offline-"+version);
 const prefix='const HASHES=';
 const start=source.indexOf(prefix)+prefix.length, end=source.indexOf(';\n',start);
 const hashes=JSON.parse(source.slice(start,end));
 for(const name of Object.keys(hashes))hashes[name]=sha(read(name,version));
 return source.slice(0,start)+JSON.stringify(hashes)+source.slice(end);
};
const versions=new Map([current,next,broken].map(v=>[v,serviceWorker(v)]));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.json':'application/json'};
const server=http.createServer((req,res)=>{
 let name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
 try{
  const b=name==='sw.js'?versions.get(served):read(name,served);
  if(bad&&name==='js/18.js')throw Error('simulated incomplete release');
  res.writeHead(200,{'Content-Type':mime[path.extname(name)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);
 }catch(e){res.writeHead(404);res.end();}
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({...((process.env.CHROMIUM_PATH)?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 try{
  const context=await browser.newContext();
  const p=await context.newPage(),url='http://127.0.0.1:'+server.address().port;
  await p.goto(url);await p.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:120000});
  await p.evaluate(()=>localStorage.setItem('offline-update-regression-marker','keep'));
  await p.locator('.a08-menu[data-page="home"] .r315-home').waitFor();
  assert.equal(await p.title(),'Formations '+current);
  // A partial download must fail and must not replace the running release.
  served=broken;bad=true;
  await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();if(r.installing)await new Promise(resolve=>r.installing.addEventListener('statechange',e=>{if(e.target.state==='redundant'||e.target.state==='installed')resolve();}));});
  assert.equal(await p.evaluate(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting),false);
  assert.equal(await p.evaluate(v=>caches.has('formations-offline-'+v),broken),false);
  // Install a verified new version while the current release is running.
  const q=await context.newPage();await q.goto(url);await q.waitForFunction(()=>!!navigator.serviceWorker.controller);
  bad=false;served=next;
  await p.evaluate(async()=>{await (await navigator.serviceWorker.getRegistration()).update();});
  await p.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting,{},{timeout:120000});
  await p.locator('#fs-update').waitFor();
  assert.equal(await p.title(),'Formations '+current);
  // Other tabs cannot be forcibly changed, even from the main menu.
  await p.locator('#fs-update').click();
  await p.getByText('Close other Formations tabs before updating.',{exact:true}).waitFor();
  assert.equal(await q.title(),'Formations '+current);
  await q.close();
  // Non-home menu page hides the update button and no auto-reload occurs.
  await p.evaluate(()=>{document.querySelector('.a08-menu').dataset.page='settings';document.querySelector('.r315-home').hidden=true;});
  await p.locator('#fs-update').waitFor({state:'detached'});
  assert.equal(await p.title(),'Formations '+current);
  await p.evaluate(()=>{document.querySelector('.a08-menu').dataset.page='home';document.querySelector('.r315-home').hidden=false;});
  await p.locator('#fs-update').waitFor();
  await p.locator('#fs-update').click();
  await p.waitForFunction(v=>document.title==='Formations '+v,next,{timeout:120000});
  assert.equal(await p.evaluate(()=>localStorage.getItem('offline-update-regression-marker')),'keep');
  assert.equal(await p.evaluate(v=>caches.has('formations-offline-'+v),current),false);
  assert.equal(await p.evaluate(v=>caches.has('formations-offline-'+v),next),true);
  await context.setOffline(true);await p.reload();
  assert.equal(await p.title(),'Formations '+next);
  console.log('PASS: complete-cache install, failed-download rejection, waiting update, multi-tab rejection, menu-only activation, save preservation, old-cache cleanup, and offline reload');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exit(1);});
