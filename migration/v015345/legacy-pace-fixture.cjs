// Current .345 tests exercise both real sliders without this hook. Historical
// fixtures deliberately retain their former single-clock timing and markers.
const {chromium}=require('playwright');
const launch=chromium.launch.bind(chromium),legacySolo=process.env.TF345_LEGACY_SOLO==='1',legacyRange=process.env.TF345_LEGACY_RANGE==='1';
chromium.launch=async function(...args){
 const browser=await launch(...args),newPage=browser.newPage.bind(browser);
 browser.newPage=async function(...pageArgs){
  const page=await newPage(...pageArgs);
  await page.addInitScript(({legacySolo,legacyRange})=>{
   let value;
   Object.defineProperty(window,'FormationsActionClocks290',{configurable:true,get:()=>value,set(real){
    if(!real?.create){value=real;return;}
    value={...real,create(seed,opts={}){
     if(opts.rules345){const {rules345,movePct345,combatPct345,...previous}=opts;opts={...previous,rules344:true,speed305:combatPct345??100};}
     if(legacyRange&&opts.rules344){const {rules344,...previous}=opts;opts={...previous,rules343:true};}
     if(legacySolo&&opts.rules342&&opts.soloPractice329){const {rules342,...previous}=opts;opts={...previous,rules340:true};}
     return real.create(seed,opts);
    }};
   }});
  },{legacySolo,legacyRange});
  return page;
 };
 return browser;
};
