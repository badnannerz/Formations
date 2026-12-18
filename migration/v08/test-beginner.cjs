const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const page=await b.newPage({viewport:{width:792,height:360},serviceWorkers:'block'});await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsBeginner);
 const results=await page.evaluate(()=>{
  const check=(s,v)=>{if(!v)throw Error(s);};const out=[];
  for(let seed=1;seed<=12;seed++){
   const g=f89New({beginner08:true,shapes:3,arena:4,hp:100,difficulty:0,architects06:true,flipEnabled:true},1,seed),p=g.p[0];
   check('3s rules',g.settings.shapes===3&&g.p.length===4&&!g.settings.architects06&&!g.settings.flipEnabled&&g.p.every(q=>q.tierCap===2&&q.gold===9));
   check('guided opening',p.shop.slice(0,3).map(u=>F83_CORNERS[u.sh]).join()==='1,2,3');
   check('empty army blocked',!f77Action(g,0,{act:'ready'}));check('advanced action blocked',!f77Action(g,0,{act:'flipteam'}));
   for(let r=0;r<50&&g.champion===null;r++){
    for(let i=0;i<4;i++){
     const q=g.p[i];if(q.hp<=0)continue;
     if(i===0){while(q.board.length<3&&q.gold>=3&&q.shop.length){if(!f77Action(g,i,{act:'buy',i:0}))break;}if(g.round>=3&&q.tier===1&&q.gold>=f77Upgrade(q))f77Action(g,i,{act:'tier'});check('player ready',f77Action(g,i,{act:'ready'}));}
     else {let steps=0;for(const _ of f123CPUPlan(g,i))if(++steps>30)throw Error('CPU loop');}
     check('valid state',q.ready&&q.gold>=0&&q.tier<=2&&[...q.board,...q.shop].every(u=>[0,1,3].includes(u.co)&&F83_CORNERS[u.sh]<=4&&u.lv<=2));
    }
    f89ResolveCore(g,false);if(g.champion===null)f89Round(g);
   }
   out.push({seed,round:g.round,winner:g.champion});
  }
  const full=f89New({shapes:5,arena:4,hp:125,architects06:true,flipEnabled:true},1,101);
  check('custom unaffected',full.settings.shapes===5&&full.settings.architects06&&full.settings.flipEnabled&&full.p[0].tierCap===6);
  return out;
 });
 console.log('BEGINNER '+JSON.stringify(results));
 await page.evaluate(()=>f77Start('cpu',{beginner08:true,shapes:3,arena:4,hp:100,difficulty:0,speed:0}));
 const legend=page.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
 await page.locator('.a08-beginner').waitFor({state:'visible'});
 if(!await page.locator('.a08-beginner-hint').isVisible())throw Error('hint not visible');
 if(await page.locator('.a08-beginner .f91modes').isVisible())throw Error('advanced crafting visible');
 await page.screenshot({path:'menu-beginner.png'});
 await page.evaluate(()=>p290Write());
 await page.evaluate(()=>f77Title());
 await page.locator('#p290-continue').click();
 if(!await page.evaluate(()=>f77.g.settings.beginner08&&f77.g.p[0].tierCap===2))throw Error('beginner save lost rules');
 console.log('Beginner visual guidance and save/resume passed');
}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});
