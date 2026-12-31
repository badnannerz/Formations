// Historical browser fixtures exercise the exact prior reach/order marker;
// v344 current-mode coverage runs without this preload.
const {chromium}=require('playwright');
const launch=chromium.launch.bind(chromium),legacySolo=process.env.TF344_LEGACY_SOLO==='1';
chromium.launch=async function(...args){
 const browser=await launch(...args),newPage=browser.newPage.bind(browser);
 browser.newPage=async function(...pageArgs){
  const page=await newPage(...pageArgs);
  await page.addInitScript(legacySolo=>{
   let value;
   Object.defineProperty(window,'FormationsActionClocks290',{configurable:true,get:()=>value,set(real){
    if(!real?.create){value=real;return;}
    value={...real,create(seed,opts={}){
     if(opts.rules344){const {rules344,...previous}=opts;opts={...previous,rules343:true};}
     if(legacySolo&&opts.rules342&&opts.soloPractice329){const {rules342,...previous}=opts;opts={...previous,rules340:true};}
     return real.create(seed,opts);
    }};
   }});
  },legacySolo);
  return page;
 };
 return browser;
};
