const assert=require('assert/strict'),{chromium}=require('playwright'),fs=require('fs'),path=require('path');const http=require('http'),root=path.resolve(process.argv[2]||'web');let BASE=process.env.BASE_URL;const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.mp3':'audio/mpeg','.wav':'audio/wav','.json':'application/json','.webmanifest':'application/manifest+json'};const server=http.createServer((req,res)=>{try{const n=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,n);if(!f.startsWith(root+path.sep))throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f));}catch(e){res.statusCode=404;res.end();}});fs.mkdirSync('/tmp/tf382',{recursive:true});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{if(!BASE){await new Promise(r=>server.listen(0,'127.0.0.1',r));BASE='http://127.0.0.1:'+server.address().port;}const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(BASE+'/?pan382');
 await p.getByRole('button',{name:'Alternate Modes',exact:true}).click();
 await p.getByRole('button',{name:'Combat · Team Fight',exact:true}).click();
 await p.locator('[data-ac-movement]').evaluate(e=>{e.value=200;e.dispatchEvent(new Event('input',{bubbles:true}))});
 let square=false;for(let i=0;i<35&&!square;i++){await p.locator('[data-ac=bridge-menu378]').click();await p.locator('[data-ac=siege-solo378]').click();square=!!await p.locator('[data-ac=hero-pick376][data-shape="4"]').count();if(!square)await p.locator('.ac-header [data-ac=menu]').click();}assert(square,'Square draft');await p.locator('[data-ac=hero-pick376][data-shape="4"]').click();await p.locator('[data-ac=hero-start376]').click();
 const board=p.locator('#acBoard'),owned=p.locator('.ac-unit.side0[data-ac=unit]');await board.waitFor();
 const cdp=await p.context().newCDPSession(p);
 const touch=async(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id])=>({x,y,id}))});
 const world=()=>owned.evaluate(e=>({x:1280*(1-parseFloat(e.style.top)/100),y:parseFloat(e.style.left)}));
 const center=async()=>{const r=await owned.boundingBox();return {x:r.x+r.width/2,y:r.y+r.height/2};};
 const status=()=>owned.evaluate(e=>({style:e.style.cssText,id:e.dataset.id,selected:e.classList.contains('selected'),moving:e.classList.contains('moving')}));
 const beforeSkill=()=>p.locator('#acActions').innerText();
 async function go(x,y,portrait=true){const b=await board.boundingBox(),px=portrait?b.x+b.width*y/100:b.x+b.width*x/1280,py=portrait?b.y+b.height*(1-x/1280):b.y+b.height*y/100;assert(px>=0&&px<(portrait?390:844)&&py>=0&&py<(portrait?844:390));await p.touchscreen.tap(px,py);await p.waitForFunction(({x,y,portrait})=>{const e=document.querySelector('.ac-unit.side0[data-ac=unit]');return e&&Math.abs((portrait?1-parseFloat(e.style.top)/100:parseFloat(e.style.left)/100)*1280-x)<3&&Math.abs(parseFloat(portrait?e.style.left:e.style.top)-y)<3&&!e.classList.contains('moving');},{x,y,portrait},{timeout:18000});}
 async function points(portrait){return p.evaluate(portrait=>{const empty=(x,y)=>{const e=document.elementFromPoint(x,y);return e?.closest('#acBoard')&&!e.closest('.ac-unit,.ac-npc378,.ac-shadowhero380,[data-ac],[data-land-ac]');};if(portrait){for(const y of [610,590,640,570,550,530])for(const x of [245,255,220,135])if(empty(x,y)&&empty(x+31,y))return [[x,y,1],[x+31,y,2]];}else{for(const x of [540,570,510,620])for(const y of [245,230,260,120])if(empty(x,y)&&empty(x,y+25))return [[x,y,1],[x,y+25,2]];}return null;},portrait);}
 async function pan(portrait,delta=150){const initial=await points(portrait);assert(initial,'empty start points');const move=initial.map(([x,y,id])=>[x+(portrait?0:delta),y+(portrait?-delta:0),id]);await touch('touchStart',[initial[0]]);await delay(60);await touch('touchStart',initial);await delay(60);for(let i=1;i<=5;i++){await touch('touchMove',initial.map(([x,y,id],j)=>[x+(move[j][0]-x)*i/5,y+(move[j][1]-y)*i/5,id]));await delay(20);}await touch('touchEnd',[move[1]]);await delay(60);await touch('touchEnd',[]);await delay(600);}
 // Reach interior lane with the real native one-finger move; then pan.
 await go(178,30);await delay(150);const a=await center(),w=await world(),s=await status(),sk=await beforeSkill();assert(s.selected&&!s.moving);
 await pan(true);const after=await center(),ss=await status();console.log('portrait',a,after);
 assert(after.y>a.y+100,'upward pan places hero lower');assert.deepEqual(await world(),w);assert.equal(ss.id,s.id);assert(ss.selected&&!ss.moving);assert.equal(await beforeSkill(),sk);
 await p.screenshot({path:'/tmp/tf382/pan-portrait.png'});
 // Camera continues to follow same shifted anchor after moving forward, with true inverse input.
 await go(245,30);await delay(150);const follow=await center();assert(Math.abs(follow.y-after.y)<6,JSON.stringify({follow,after}));assert((await world()).x>240);
 // New portrait anchor survives rotation canonically: ahead bias points to left in landscape.
 await p.setViewportSize({width:844,height:390});await delay(350);
 const rotated=await center();assert(rotated.x<320,JSON.stringify(rotated));const a2=await status(),oldRect=await board.boundingBox();
 // Recenter using actual menu item, then rightward drag looks ahead.
 await p.locator('[data-ac=land-menu]').click();await p.locator('[data-ac=center-camera382]').click();await delay(100);const centered=await center();assert(Math.abs(centered.x-422)<8);
 await pan(false);const shifted=await center(),s2=await status();console.log('landscape',centered,shifted);assert(shifted.x<centered.x-100);assert(s2.selected&&!s2.moving&&s2.id===a2.id);
 await p.screenshot({path:'/tmp/tf382/pan-landscape.png'});
 // Pointer cancellation consumes the releases and keeps the selected hero, no movement.
 const ps=await points(false);await touch('touchStart',ps);await touch('touchMove',ps.map(([x,y,id])=>[x-50,y,id]));await touch('touchCancel',[]);await delay(550);assert((await status()).selected&&!(await status()).moving);
 // Existing inverse coordinate still issues ordinary move after cancellation.
 await go(300,30,false);assert((await status()).selected);
 // Explicit center button is always available and follows without altering the hero.
 await p.locator('[data-ac=land-menu]').click();await p.locator('[data-ac=center-camera382]').click();await delay(150);assert(Math.abs((await center()).x-422)<10);
 // Existing Square held recruit chord: hero touch + second touch is never a camera pan.
 const own=await center(),before=await board.boundingBox();assert(!await p.locator('#acActions [data-ac=defend]').isDisabled());await touch('touchStart',[[own.x,own.y,1]]);await delay(70);await touch('touchStart',[[own.x,own.y,1],[own.x-80,own.y+65,2]]);await delay(70);await touch('touchEnd',[[own.x-80,own.y+65,2]]);await touch('touchEnd',[]);await delay(350);console.log('chord',await p.locator('#acNotice').innerText(),await beforeSkill(),await status());assert(await p.locator('#acActions [data-ac=defend]').isDisabled(),'native Steel cooldown');const afterChord=await board.boundingBox();assert(Math.abs(afterChord.x-before.x)<4,'chord preserves camera');assert((await status()).selected&&!(await status()).moving);
 // Rotation mid-pan drains pending touch IDs rather than leaking a command.
 const rs=await points(false);await touch('touchStart',rs);await touch('touchMove',rs.map(([x,y,id])=>[x-45,y,id]));await p.setViewportSize({width:390,height:844});await delay(200);await touch('touchCancel',[]);await delay(550);assert((await status()).selected&&!(await status()).moving);await go(340,30,true);
 assert.deepEqual(errors,[]);console.log('PASS native held Square chord Steel, rotation-mid-gesture and inverse touch; PASS two-finger long Bridge anchor, both orientations, camera follow, cancel, real ordinary move, recenter, no cast or select');
 }finally{await b.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
