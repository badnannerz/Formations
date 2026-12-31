/* Save tools, lifecycle checkpoints and offline setup. */
(()=>{
 const flush=()=>{if(FormationsSave.status().locked)return;try{if(p290Eligible())p290Write();window.p294Journey?.checkpoint();}catch(e){console.warn('Checkpoint failed',e);}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();});window.addEventListener('pagehide',flush);
 let offline='Offline not prepared';let registration=null;
 let updating=false,updateMessage='',lastCheck=0,checking=false,installPrompt=null;
 function mainMenu(){
  const home=document.querySelector('#panel .a08-menu[data-page="home"] .r315-home');
  return home&&!home.hidden&&home.getClientRects().length&&!document.querySelector('dialog[open],#exp1,#k12-shell')&&!window.FormationsKingdoms?.active?.()&&!window.FormationsExpeditions?.active?.()?home:null;
 }
 function renderInstall(){
  const home=mainMenu(),existing=document.getElementById('fs-install');
  const native=document.getElementById('android-immersive-ui'),standalone=window.matchMedia?.('(display-mode: standalone)').matches||window.matchMedia?.('(display-mode: fullscreen)').matches||navigator.standalone===true;
  if(!home||!installPrompt||standalone||native){existing?.remove();return;}
  if(existing)return;
  const b=document.createElement('button');b.id='fs-install';b.className='r315-link';b.style.gridColumn='1/-1';b.style.fontSize='14px';b.textContent='Install app';b.title='Install Formations as a fullscreen app';
  b.onclick=async()=>{const p=installPrompt;if(!p)return;installPrompt=null;renderInstall();try{await p.prompt();await p.userChoice;}catch{}};
  home.append(b);
 }
 window.addEventListener('beforeinstallprompt',e=>{if(document.getElementById('android-immersive-ui'))return;e.preventDefault();installPrompt=e;renderInstall();});
 window.addEventListener('appinstalled',()=>{installPrompt=null;renderInstall();});
 function renderUpdate(){
  const home=mainMenu(),existing=document.getElementById('fs-update');
  if(!home||!registration?.waiting){if(!updating)existing?.remove();return;}
  let button=existing;
  if(!button){button=document.createElement('button');button.id='fs-update';button.className='r315-link';button.style.gridColumn='1/-1';button.style.fontSize='15px';button.style.color='#e8d294';button.onclick=applyUpdate;home.append(button);}
  button.textContent=updating?'Applying verified update…':updateMessage||'Update ready · tap to install';
  button.disabled=updating;
 }
 async function applyUpdate(){
  if(!mainMenu()||!registration?.waiting||updating)return;
  flush();updating=true;updateMessage='';renderUpdate();
  // Block new runs while the worker verifies/activates. No reload is initiated
  // for background installs, initial service-worker registration or other tabs.
  const panel=document.getElementById('panel');if(panel)panel.inert=true;
  const reset=message=>{updating=false;updateMessage=message;if(panel)panel.inert=false;renderUpdate();};
  const channel=new MessageChannel();
  const timer=setTimeout(()=>{channel.port1.close();reset('Update timed out · try again');},120000);
  channel.port1.onmessage=e=>{
   if(!e.data?.ok){clearTimeout(timer);channel.port1.close();reset(e.data?.message||'Update not ready · try again');}
  };
  try{registration.waiting.postMessage({type:'FORMATIONS_ACTIVATE_UPDATE'},[channel.port2]);}
  catch(e){clearTimeout(timer);channel.port1.close();reset('Update not ready · try again');}
 }
 function watch(reg){
  if(registration===reg)return;
  registration=reg;
  reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')renderUpdate();});});
  renderUpdate();
 }
 async function checkUpdate(force=false){
  if(!registration||document.hidden||!mainMenu()||checking||(!force&&Date.now()-lastCheck<60000))return;
  checking=true;lastCheck=Date.now();
  try{await registration.update();}catch{}finally{checking=false;renderUpdate();}
 }
 async function prepare(){if(!('serviceWorker'in navigator)){offline='Offline caching unavailable in this browser';return;}try{
  watch(await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}));
  await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Cache installation timed out')),90000))]);
  // The page's release, not an old hardcoded version. A waiting worker is
  // available only after the install-time hash verification has completed.
  const release=document.title.match(/Formations (v[\d.]+)/)?.[1];
  if(!release||!await caches.has('formations-offline-'+release)||!(await (await caches.open('formations-offline-'+release)).match(new URL('index.html',location.href))))throw Error('Release cache missing');
  offline=registration.waiting?'Update ready · return to Main menu to install.':'Offline cache ready';renderUpdate();
 }catch(e){offline='Offline setup failed. Retry when connected.';}}
 function download(data){const a=document.createElement('a');const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=u;a.download='formations-save-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);}
 function tools(){flush();const d=document.createElement('dialog');d.style.cssText='max-width:min(92vw,540px);max-height:88dvh;overflow:auto;background:#0b1715;color:#e4f2e9;border:1px solid #6b9b86;border-radius:12px;padding:16px';d.innerHTML='<h2>Save & offline</h2><p id="fs-status"></p><div style="display:grid;gap:9px"><button id="fs-export">Export progress</button><label>Import a backup <input id="fs-import" type="file" accept=".json,application/json" style="max-width:100%"></label><button id="fs-previous">Restore previous revisions</button><button id="fs-offline">Prepare offline / protect storage</button><small>Offline requires a completed download. Online multiplayer needs internet. Speed rounds are not resumable.</small><button id="fs-close">Back</button></div>';document.body.append(d);const status=d.querySelector('#fs-status');const refresh=()=>{const s=FormationsSave.status();status.textContent=[offline,s.recovered?'Recovered '+s.recovered+' damaged save entries.':'',s.warning].filter(Boolean).join(' · ');};refresh();d.addEventListener('close',()=>d.remove(),{once:true});d.addEventListener('keydown',e=>e.stopPropagation());d.querySelector('#fs-close').onclick=()=>d.close();d.querySelector('#fs-export').onclick=()=>{try{flush();download(FormationsSave.snapshot());}catch(e){status.textContent='Export failed: '+e.message;}};d.querySelector('#fs-import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>8e6)throw Error('Backup too large');const data=FormationsSave.parse(await f.text());window.FormationsConfirm.ask('Restore backup?','This replaces your local Formations progress. Export your current progress first.','Restore backup',()=>{try{FormationsSave.restore(data);location.reload();}catch(err){status.textContent='Import refused: '+err.message;}});}catch(e){status.textContent='Import refused: '+e.message;}};d.querySelector('#fs-previous').onclick=()=>{try{const data=FormationsSave.snapshot(true).data;if(!Object.keys(data).length){status.textContent='No previous revisions yet.';return;}window.FormationsConfirm.ask('Restore previous revisions?','Recent progress may be lost. Export current progress first.','Restore revisions',()=>{try{FormationsSave.restore(data,false);location.reload();}catch(err){status.textContent='Restore failed: '+err.message;}});}catch(e){status.textContent='Restore failed: '+e.message;}};d.querySelector('#fs-offline').onclick=async()=>{status.textContent='Preparing offline files…';let durable=false;try{durable=!!(await navigator.storage?.persist?.());}catch{}await prepare();refresh();status.textContent+=' · '+(durable?'Persistent storage granted':'Browser storage may be cleared; export backups regularly.');};d.showModal();}
 function decorate(){const menu=document.querySelector('.r315-menu');if(!menu)return;const page=menu.querySelector('[aria-label="Settings"] .r315-controls');if(page&&!page.querySelector('#fs-tools')){const b=document.createElement('button');b.id='fs-tools';b.textContent='Save & offline';b.onclick=tools;page.append(b);}const s=FormationsSave.status();if(s.recovered||s.warning){const home=menu.querySelector('.r315-home');if(home&&!home.querySelector('#fs-warning')){const b=document.createElement('button');b.id='fs-warning';b.textContent=s.warning?'Save warning · review backup':'Save recovered · review backup';b.onclick=tools;home.append(b);}}}
 const old=f77Title;f77Title=function(){old();decorate();};decorate();
 if(!document.getElementById('android-immersive-ui')&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
  if('serviceWorker'in navigator){
   navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updating)location.reload();});
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdate();});
   window.addEventListener('focus',()=>checkUpdate());
   setInterval(()=>{renderUpdate();renderInstall();checkUpdate();},2000);
  }
  prepare();
 }
})();
