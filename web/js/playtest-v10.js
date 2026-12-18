/* Local-first, explicitly opt-in playtest counts. No analytics requests. */
(()=>{
 'use strict';
 const key='formations:playtest-metrics:v1',DAY=86400000,IDLE=300000;
 const modes=['basic','advanced','beginner','custom','journey','online'];
 const groups={buy:'recruit',buyat:'recruit',buyheld:'recruit',heldat:'recruit',move:'position',reversearmy:'position',confirmfusion:'fusion',adjustshape:'craft',partycombine:'craft',shopcombine:'craft',colorsplit:'craft',splitrandom:'craft',architectpower:'architect',flipteam:'flip',ready:'ready',roll:'shop',freeze:'shop',tier:'tier'};
 const fresh=()=>({schema:1,enabled:false,firstDay:null,days:{},lessons:Array.from({length:11},()=>({starts:0,completions:0,exits:0})),modes:Object.fromEntries(modes.map(k=>[k,{starts:0,rounds:0,finishes:0,wins:0,exits:0}])),actions:{},sessions:0,activeSeconds:0});
 let d=fresh(),failed=false,last=0,seconds=0,seen=new WeakMap();
 const count=x=>Number.isSafeInteger(x)&&x>=0?Math.min(x,100000000):0;
 try{const v=JSON.parse(localStorage.getItem(key)||'null');if(v?.schema===1&&v.enabled===true){
  d.enabled=true;d.firstDay=Number.isInteger(v.firstDay)&&v.firstDay>=0?v.firstDay:null;
  for(let i=0;i<=365;i++)if(v.days?.[i])d.days[i]=count(v.days[i]);
  for(let i=0;i<11;i++)for(const k of Object.keys(d.lessons[i]))d.lessons[i][k]=count(v.lessons?.[i]?.[k]);
  for(const m of modes)for(const k of Object.keys(d.modes[m]))d.modes[m][k]=count(v.modes?.[m]?.[k]);
  for(const k of new Set(Object.values(groups)))if(v.actions?.[k])d.actions[k]={accepted:count(v.actions[k].accepted),rejected:count(v.actions[k].rejected)};
  d.sessions=count(v.sessions);d.activeSeconds=count(v.activeSeconds);
 }}catch{failed=true;}
 function save(){try{if(d.enabled)localStorage.setItem(key,JSON.stringify(d));else localStorage.removeItem(key);failed=false;}catch{failed=true;}}
 function touch(){if(!d.enabled||document.hidden)return false;const t=Date.now(),day=Math.floor(t/DAY);
  if(d.firstDay===null)d.firstDay=day;const offset=day-d.firstDay;
  if(!last||t-last>IDLE||t<last){d.sessions++;if(offset>=0&&offset<=365)d.days[offset]=(d.days[offset]||0)+1;}
  else{seconds+=Math.max(0,Math.min(30,(t-last)/1000));const n=Math.floor(seconds);d.activeSeconds+=n;seconds-=n;if(offset>=0&&offset<=365&&!d.days[offset])d.days[offset]=1;}
  last=t;save();return true;
 }
 function consent(value){if(!value){d=fresh();seen=new WeakMap();last=0;seconds=0;save();}else if(!d.enabled){d=fresh();d.enabled=true;seen=new WeakMap();last=0;seconds=0;touch();}}
 function observe(){if(!d.enabled||!f77)return;let v;try{v=f86View()}catch{return;}if(!v||!['recruit','battle','over'].includes(v.phase))return;
  let q=seen.get(f77);const i=v.settings?.tutorial08,lesson=Number.isInteger(i)&&i>=0&&i<11?i:null;
  const m=lesson!==null?(lesson<5?'basic':'advanced'):v.settings?.journey?'journey':v.settings?.beginner08?'beginner':f77.mode==='online'?'online':'custom';
  if(!q){if(!touch())return;q={mode:m,lesson,round:0,ended:false};seen.set(f77,q);d.modes[m].starts++;if(lesson!==null)d.lessons[lesson].starts++;}
  if(v.phase==='battle'&&v.round>q.round){q.round=v.round;d.modes[m].rounds++;}
  if(v.phase==='over'&&!q.ended){q.ended=true;d.modes[m].finishes++;if((v.champion??f77.g?.champion)===f77.side)d.modes[m].wins++;if(lesson!==null)d.lessons[lesson].completions++;}
  save();
 }
 const render=f77Render,stop=f77Stop,send=f86Send;
 f77Render=function(){const r=render.apply(this,arguments);observe();return r;};
 f77Stop=function(){if(d.enabled&&f77){const q=seen.get(f77);if(q&&!q.ended){q.ended=true;d.modes[q.mode].exits++;if(q.lesson!==null)d.lessons[q.lesson].exits++;save();}}return stop.apply(this,arguments);};
 f86Send=function(m){const local=f77?.mode==='cpu',group=Object.hasOwn(groups,m?.act)?groups[m.act]:null,r=send.apply(this,arguments);if(local&&group&&d.enabled&&touch()&&(r===true||r===false)){const a=d.actions[group]||(d.actions[group]={accepted:0,rejected:0});a[r?'accepted':'rejected']++;save();}return r;};
 document.addEventListener('pointerdown',touch,{passive:true});document.addEventListener('keydown',touch,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){last=0;seconds=0;save();}else if(d.enabled)touch();});
 function report(){const {firstDay,...metrics}=d;return JSON.parse(JSON.stringify({format:'formations-playtest',version:'0.10',...metrics,retention:{day1:!!d.days[1],day7:!!d.days[7],observedThroughDay:firstDay===null?0:Math.max(0,Math.min(365,Math.floor(Date.now()/DAY)-firstDay))}}));}
 async function share(){const text=JSON.stringify(report(),null,2),p=window.Capacitor?.Plugins;if(p?.Filesystem&&p?.Share){const file=await p.Filesystem.writeFile({path:'formations-playtest.json',data:text,directory:'CACHE',encoding:'utf8'});await p.Share.share({title:'Formations playtest report',files:[file.uri]});return;}const u=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='formations-playtest.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);}
 function dialog(){const el=document.createElement('dialog');el.className='f12-dialog f14-metrics';el.setAttribute('aria-labelledby','f14-title');el.innerHTML='<h2 id="f14-title">Playtest data</h2><p>Optional. Counts of lessons, Arena/Journey sessions, rounds, outcomes, action success and approximate active time stay on this device. Nothing is sent automatically. No names, account IDs, device IDs, chat, IP addresses or exact timestamps in the report.</p><label><input type="checkbox" id="f14-opt"> Record local playtest data</label><p id="f14-summary" aria-live="polite"></p><button id="f14-export">Export report</button><button id="f14-clear">Erase playtest data</button><button id="f14-back">Back</button>';
  const opt=el.querySelector('#f14-opt'),sum=el.querySelector('#f14-summary'),exp=el.querySelector('#f14-export'),clear=el.querySelector('#f14-clear');
  function refresh(){opt.checked=d.enabled;exp.disabled=!d.enabled;clear.disabled=!d.enabled;sum.textContent=failed?'Local storage unavailable. Data may not persist.':d.enabled?d.sessions+' sessions · '+Math.floor(d.activeSeconds/60)+' estimated active minutes · '+d.lessons.slice(0,5).filter(x=>x.completions>0).length+'/5 basic lessons completed':'Off · no metrics retained';}
  opt.onchange=()=>{consent(opt.checked);refresh();};exp.onclick=()=>share().catch(()=>{sum.textContent='Export failed.';});clear.onclick=()=>window.FormationsConfirm.ask('Erase playtest data?','Game saves are unaffected. Recording will be turned off.','Erase data',()=>{consent(false);refresh();});el.querySelector('#f14-back').onclick=()=>el.close();el.addEventListener('close',()=>el.remove(),{once:true});el.addEventListener('keydown',e=>e.stopPropagation());document.body.append(el);refresh();el.showModal();
 }
 function decorate(){const p=document.querySelector('.r315-page[aria-label="Settings"] .r315-controls');if(!p||p.querySelector('#f14-data'))return;const b=document.createElement('button');b.id='f14-data';b.textContent='Playtest data (optional)';b.onclick=dialog;p.append(b);}
 const title=f77Title;f77Title=function(){const r=title.apply(this,arguments);decorate();return r;};decorate();
 window.FormationsPlaytest=Object.freeze({report,enabled:()=>d.enabled});
})();
