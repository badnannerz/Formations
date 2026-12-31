// Historical browser fixtures intentionally exercise the old Solo Practice layout.
// Current v342's actual five-unit practice, support, drag and reset are tested separately.
const {chromium}=require('playwright');
const launch=chromium.launch.bind(chromium);
chromium.launch=async function(...args){
 const browser=await launch(...args),newPage=browser.newPage.bind(browser);
 browser.newPage=async function(...pageArgs){
  const page=await newPage(...pageArgs);
  await page.addInitScript(()=>{
   let value;
   Object.defineProperty(window,'FormationsActionClocks290',{configurable:true,get:()=>value,set(real){
    if(!real?.create){value=real;return;}
    value={...real,create(seed,opts={}){
     if(opts.rules342&&opts.soloPractice329){const {rules342,...legacy}=opts;return real.create(seed,{...legacy,rules340:true});}
     return real.create(seed,opts);
    }};
   }});
  });
  return page;
 };
 return browser;
};
