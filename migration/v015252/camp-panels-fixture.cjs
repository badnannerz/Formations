// Existing browser fixtures predate the compact Guild menu. Expand only the
// relevant actual UI disclosure before an old action/assertion. Never bypass
// a disabled control, mutate application state, or open a panel outside camp.
const panels={start:'contracts','journey-start':'contracts','ticket-draw':'recruit','workshop':'roster','market-open':'trader','breed-open':'lineage','new-company':'settings','restore-company':'settings'};
function panelFor(selector){if(typeof selector!=='string')return null;const keys=[...selector.matchAll(/\[data-bou\s*=\s*["']?([\w-]+)/g)].map(m=>panels[m[1]]).filter(Boolean);if(new Set(keys).size>1)return null;if(keys.length)return keys[0];if(/\.bou-roster(?:\b|\s|[-.])/.test(selector))return 'roster';return null;}
exports.installCampPanels=page=>{
 const original=page.locator.bind(page);
 const expand=async panel=>{const toggle=original('[data-bou=camp-panel][data-panel="'+panel+'"]');if(await toggle.count()&&await toggle.isVisible()&&await toggle.getAttribute('aria-expanded')!=='true')await toggle.tap();};
 const chain=new Set(['locator','getByRole','getByText','getByLabel','getByPlaceholder','getByAltText','getByTitle','getByTestId','first','last','nth','filter','and','or']);
 const wrap=(loc,panel)=>new Proxy(loc,{get(target,key){const value=Reflect.get(target,key,target);if(typeof value!=='function')return value;if(chain.has(key))return (...args)=>wrap(value.apply(target,args),panel);if(['toString','_expect','page'].includes(key))return value.bind(target);return async(...args)=>{await expand(panel);return value.apply(target,args);};}});
 page.locator=(selector,...args)=>{const loc=original(selector,...args),panel=panelFor(selector);return panel?wrap(loc,panel):loc;};
 return expand;
};
