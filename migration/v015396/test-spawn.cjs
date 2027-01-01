const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
fs.mkdirSync('/tmp/tfspawn397',{recursive:true});
const base=path.resolve(process.argv[2]||'web'),over=path.resolve(process.argv[3]||'/tmp/tfshopui/web');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(base,name),o=path.resolve(over,name);if(!f.startsWith(base+path.sep)||!o.startsWith(over+path.sep))throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(fs.existsSync(o)?o:f));}catch(e){res.statusCode=404;res.end();}});

(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
for(const [w,h] of [[390,844],[320,568],[844,390]]){
const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,serviceWorkers:'block'});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:')?r.continue():r.abort());await p.goto('http://127.0.0.1:'+server.address().port);await p.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await p.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();
let found=false;for(let i=0;i<50&&!found;i++){await p.locator('[data-ac=bridge-menu378]').tap();await p.locator('[data-ac=siege-solo378]').tap();found=!!await p.locator('[data-ac=hero-pick376][data-shape="4"]').count();if(!found)await p.locator('.ac-header [data-ac=menu]').tap();}assert(found);
await p.locator('[data-ac=hero-pick376][data-shape="4"]').tap();
await p.evaluate(()=>{const C=window.FormationsActionClocks290;window.trace396=[];window.FormationsActionClocks290={...C,create(...a){const s=C.create(...a);if(s?.siege378){window.ss=s;window.mine=C.controlled376(s,'host')[0]}return s;},act(...a){const r=C.act(...a);if(r){window.ss=r.state;window.trace396.push(a[2]);}return r;},tick(...a){const r=C.tick(...a);if(r?.siege378)window.ss=r;return r;}};});
await p.locator('[data-ac=hero-start376]').tap();await p.locator('#acBoard').waitFor();await p.waitForTimeout(120);
const hits=await p.evaluate(()=>{const C=FormationsActionClocks290,u=C.find(ss,mine),r=document.querySelector('#acBoard').getBoundingClientRect(),portrait=innerHeight>innerWidth;const conv=(x,y)=>({x:r.x+r.width*(portrait?y/100:x/1280),y:r.y+r.height*(portrait?1-x/1280:y/100)});let pts=[];for(const dx of [0,5,10,20,30])for(const dy of [0,-6,6]){const pt=conv(u.x+dx,u.y+dy),e=document.elementFromPoint(pt.x,pt.y);pts.push({dx,dy,...pt,hit:e?.outerHTML.slice(0,180),board:!!e?.closest('#acBoard'),stack:document.elementsFromPoint(pt.x,pt.y).slice(0,4).map(e=>e.className?.baseVal||e.className)})}return {u,pts,panel:!!document.querySelector('.ac-shop386'),selected:document.querySelector('.ac-unit.side0.selected')?.dataset.id};});console.log(w,h,JSON.stringify(hits));await p.screenshot({path:'/tmp/tfspawn397/spawn-'+w+'.png'});
const c=hits.pts[0],dest=hits.pts.find(x=>x.dx===30&&x.dy===0);
await p.touchscreen.tap(c.x,c.y);await p.waitForTimeout(650);
const cdp=await p.context().newCDPSession(p);
const touch=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id}))});
await touch('touchStart',[[c.x,c.y,1]]);await p.waitForTimeout(100);await touch('touchMove',[[dest.x,dest.y,1]]);await p.waitForTimeout(100);await touch('touchEnd',[]);
await p.waitForTimeout(350);console.log('direct drag',w,h,await p.evaluate(()=>({u:FormationsActionClocks290.find(ss,mine),trace:trace396})),errors);
await p.close();
}
}finally{await b.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
