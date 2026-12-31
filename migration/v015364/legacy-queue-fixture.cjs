// Current .346 tests exercise real move-to-cast without this hook. Historical
// fixtures deliberately retain prior queue, pace, reach and solo rules.
const {chromium}=require('playwright');
const only359=process.env.TF359_ONLY==='1',only355=process.env.TF355_ONLY==='1',only350=process.env.TF350_ONLY==='1',launch=chromium.launch.bind(chromium),legacySolo=process.env.TF346_LEGACY_SOLO==='1',legacyRange=process.env.TF346_LEGACY_RANGE==='1',legacyPace=process.env.TF346_LEGACY_PACE==='1';
chromium.launch=async function(...args){
 const browser=await launch(...args),newPage=browser.newPage.bind(browser);
 browser.newPage=async function(...pageArgs){
  const page=await newPage(...pageArgs);
  await page.addInitScript(({legacySolo,legacyRange,legacyPace,only350,only355,only359})=>{
   let value;
   Object.defineProperty(window,'FormationsActionClocks290',{configurable:true,get:()=>value,set(real){
    if(!real?.create){value=real;return;}
    value={...real,create(seed,opts={}){
     if(opts.rules364){const {rules364,...previous}=opts;opts={...previous,rules363:true};}
     if(opts.rules363){const {rules363,...previous}=opts;opts={...previous,rules362:true};}
     if(opts.rules362){const {rules362,...previous}=opts;opts={...previous,rules359:true};}
     if(opts.rules359){const {rules359,...previous}=opts;opts={...previous,rules358:true};}
     if(only359)return real.create(seed,opts);
     if(opts.rules358){const {rules358,...previous}=opts;opts={...previous,rules357:true};}
     if(opts.rules357){const {rules357,...previous}=opts;opts={...previous,rules356:true};}
     if(opts.rules356){const {rules356,...previous}=opts;opts={...previous,rules355:true};}
     if(opts.rules355){const {rules355,...previous}=opts;opts={...previous,rules354:true};}
     if(only355)return real.create(seed,opts);
     if(opts.rules354){const {rules354,...previous}=opts;opts={...previous,rules353:true};}
     if(opts.rules353){const {rules353,...previous}=opts;opts={...previous,rules352:true};}
     if(opts.rules352){const {rules352,...previous}=opts;opts={...previous,rules351:true};}
     if(opts.rules351){const {rules351,...previous}=opts;opts={...previous,rules350:true};}
     if(opts.rules350){const {rules350,...previous}=opts;opts={...previous,rules348:true};}
     if(only350)return real.create(seed,opts);
     if(opts.rules348){const {rules348,...previous}=opts;opts={...previous,rules347:true};}
     if(opts.rules347){const {rules347,...previous}=opts;opts={...previous,rules346:true};}
     if(opts.rules346){const {rules346,...previous}=opts;opts={...previous,rules345:true};}
     if(legacyPace&&opts.rules345){const {rules345,movePct345,combatPct345,...previous}=opts;opts={...previous,rules344:true,speed305:combatPct345??100};}
     if(legacyRange&&opts.rules344){const {rules344,...previous}=opts;opts={...previous,rules343:true};}
     if(legacySolo&&opts.rules342&&opts.soloPractice329){const {rules342,...previous}=opts;opts={...previous,rules340:true};}
     return real.create(seed,opts);
    }};
   }});
  },{legacySolo,legacyRange,legacyPace,only350,only355,only359});
  return page;
 };
 return browser;
};
