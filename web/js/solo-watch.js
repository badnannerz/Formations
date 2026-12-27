/* Read-only, opt-in friend viewing for solo play. No display-media permission,
   microphone, gameplay controls, or save data; visible game snapshots only. */
(()=>{
'use strict';
const protocol='formations-solo-watch-1',hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join(''),valid=t=>/^[a-f0-9]{32}$/.test(t),origin=location.origin;
let host=null,viewer=null;
function surface(){
 if(viewer||window.FormationsArenaRoom48?.active()||document.querySelector('#k12-shell[data-dev="1"]'))return null;
 const exp=document.querySelector('#k12-shell[data-mode="expedition"]');
 if(exp){const battle=document.querySelector('#exp-arena-overlay,#k12-combat');if(battle)return {mode:'Expeditions',doc:document,root:battle};try{const d=exp.querySelector('iframe')?.contentDocument;if(d?.body)return {mode:'Expeditions',doc:d,root:d.body}}catch{}return null;}
 if(f77?.mode==='cpu'&&f77.g&&!f77.g.settings.journey&&!f77.g.settings.campaign){const root=document.querySelector('#overlay');if(root&&!root.hidden)return {mode:'Arena',doc:document,root};}
 return null;
}
function scrub(root){
 for(const bad of root.querySelectorAll('script,iframe,object,embed,base,meta,link,style,video,audio,portal,foreignObject'))bad.remove();
 for(const el of [root,...root.querySelectorAll('*')]){
  for(const a of [...el.attributes]){
   const key=a.name.toLowerCase(),value=a.value.trim();
   if(key.startsWith('on')||['srcdoc','action','formaction','target','contenteditable','ping','autofocus','download','srcset'].includes(key)){el.removeAttribute(a.name);continue;}
   if(['href','xlink:href','src','poster'].includes(key)){
    const local=value.startsWith('#')||value.startsWith('data:image/');
    let safe=false;try{const u=new URL(value,origin+'/');safe=u.origin===origin&&/\.(png|gif|jpe?g|webp|svg|avif|ico|css)$/i.test(u.pathname)&&!u.username&&!u.password;}catch{}
    if(!local&&!safe)el.removeAttribute(a.name);
   }
   if(key.startsWith('data-')&&/token|secret|password|credential|auth/i.test(key))el.removeAttribute(a.name);
  }
  if(el.tagName==='INPUT'&&el.type==='password'){el.value='';el.removeAttribute('value');}
 }
 return root;
}
function capture(){
 const x=surface();if(!x)return null;
 const {doc,root,mode}=x,copy=root.cloneNode(true);
 if(mode==='Arena')for(const dialog of doc.querySelectorAll('dialog[open]'))copy.append(dialog.cloneNode(true));
 const original=[...root.querySelectorAll('canvas')],cloned=[...copy.querySelectorAll('canvas')];
 for(let i=0;i<cloned.length;i++)try{const img=doc.createElement('img'),c=original[i];img.src=c.toDataURL('image/webp',.65);img.style.cssText=c.style.cssText;img.width=c.width;img.height=c.height;img.className=c.className;cloned[i].replaceWith(img);}catch{}
 scrub(copy);
 const style=[...doc.querySelectorAll('style')].map(e=>e.textContent||'').join('\n').slice(0,450000);
 const links=[...doc.querySelectorAll('link[rel="stylesheet"]')].map(e=>{try{const u=new URL(e.href,origin);return u.origin===origin&&/\.css$/i.test(u.pathname)?u.pathname:''}catch{return ''}}).filter(Boolean).slice(0,20);
 const attrs={class:doc.body.className||'',style:doc.body.getAttribute('style')||''};
 const html=copy.tagName==='BODY'?copy.innerHTML:copy.outerHTML;
 if(html.length>650000)return null;
 return {mode,html,style,links,attrs};
}
function options(){return {host:'0.peerjs.com',port:443,path:'/',secure:true,key:'peerjs',config:{iceServers:roomIce74(),iceTransportPolicy:'all',sdpSemantics:'unified-plan'},debug:0};}
function stopHost(){const h=host;host=null;if(!h)return;clearInterval(h.timer);for(const link of h.links)try{link.c.close()}catch{};try{h.peer?.destroy()}catch{}}
function pump(link,snap){
 if(!link.open||!snap)return;
 const sig=snap.style+'|'+snap.links.join(',')+'|'+JSON.stringify(snap.attrs);
 if(snap.html===link.html&&sig===link.style&&snap.mode===link.mode)return;
 const content={mode:snap.mode,html:snap.html};if(sig!==link.style){content.style=snap.style;content.links=snap.links;content.attrs=snap.attrs;}
 const raw=JSON.stringify(content);if(raw.length>900000||link.c.dataChannel?.bufferedAmount>131072||link.c.bufferSize>32)return;
 const seq=++link.seq,total=Math.ceil(raw.length/6000);
 try{for(let i=0;i<total;i++)link.c.send(JSON.stringify({protocol,seq,i,total,part:raw.slice(i*6000,(i+1)*6000)}));link.html=snap.html;link.style=sig;link.mode=snap.mode;}catch{}
}
async function sync(enabled){
 const x=surface();if(!enabled||document.hidden||!x){stopHost();return;}
 if(host)return;
 const h=host={secret:hex(16),peer:null,links:new Set(),ready:false};
 try{const Peer=await roomLoadPeer74();if(host!==h)return;const p=h.peer=new Peer(protocol+'-'+h.secret,options());p.on('open',()=>{if(host!==h)return;h.ready=true;});
  p.on('connection',c=>{if(host!==h||!h.ready||h.links.size>=4||c.label!==protocol||c.metadata?.secret!==h.secret){c.close();return;}const link={c,seq:0,open:false,html:'',style:'',mode:''};h.links.add(link);c.on('open',()=>{link.open=true;pump(link,capture());});c.on('close',()=>h.links.delete(link));c.on('error',()=>h.links.delete(link));});
  p.on('error',()=>stopHost());h.timer=setInterval(()=>{if(host!==h||document.hidden||!surface()){stopHost();return;}if(h.links.size){const snap=capture();for(const l of h.links)pump(l,snap);}},750);
 }catch{stopHost()}
}
const token=()=>host?.ready&&surface()?host.secret:'';
function cleanupViewer(){const v=viewer;viewer=null;if(!v)return;try{v.c?.close();v.peer?.destroy()}catch{};v.shell.remove();try{f77Title()}catch{}}
function safeCSS(s){return String(s||'').slice(0,450000).replace(/<\/style/gi,'\\3C /style');}
function present(v,data){
 if(viewer!==v||typeof data.html!=='string'||data.html.length>650000||!['Arena','Expeditions'].includes(data.mode))return;
 if(typeof data.style==='string'){v.css=safeCSS(data.style);v.links=Array.isArray(data.links)?data.links.filter(x=>typeof x==='string'&&/^\/[a-z0-9_.\/-]+\.css$/i.test(x)).slice(0,20):[];v.attrs=data.attrs&&typeof data.attrs==='object'?data.attrs:{};}
 const d=new DOMParser().parseFromString('<body>'+data.html+'</body>','text/html');scrub(d.body);
 const css=v.css||'',links=(v.links||[]).map(x=>'<link rel="stylesheet" href="'+esc(origin+x)+'">').join('');
 const attrs=v.attrs||{},cls=typeof attrs.class==='string'?attrs.class.slice(0,200):'',sty=typeof attrs.style==='string'?attrs.style.slice(0,1000):'';
 // Opaque sandbox and restrictive CSP, even if a friend sends malicious markup.
 const csp="default-src 'none'; script-src 'none'; style-src 'unsafe-inline' "+origin+"; img-src data: "+origin+"; font-src "+origin+"; connect-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'";
 v.frame.srcdoc='<!doctype html><html data-formations-ready="1"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+esc(csp)+'"><meta name="viewport" content="width=device-width,initial-scale=1">'+links+'<style>'+css+'\nhtml,body{pointer-events:none!important;overflow:hidden!important}*{user-select:none!important}</style></head><body class="'+esc(cls)+'" style="'+esc(sty)+'">'+d.body.innerHTML+'</body></html>';
 v.status.textContent='Watching '+data.mode+' · Live view';v.mode=data.mode;
}
async function watch(secret){
 if(!valid(secret)||viewer||f77||window.FormationsArenaRoom48?.active())return;
 stopHost();const shell=document.createElement('section');shell.id='solo-watch-shell';shell.style.cssText='position:fixed;inset:0;z-index:20000;display:grid;grid-template-rows:auto 1fr;background:#0a1813;color:#e0f0df';shell.innerHTML='<header style="display:flex;align-items:center;justify-content:space-between;padding:8px;background:#142b20"><b role="status">Connecting to friend…</b><button>Leave</button></header><iframe title="Read-only friend game view" sandbox="" style="width:100%;height:100%;border:0;pointer-events:none;background:#0a1813"></iframe>';
 document.body.append(shell);const v=viewer={shell,frame:shell.querySelector('iframe'),status:shell.querySelector('[role=status]'),seq:0,parts:[],css:'',links:[],attrs:{},mode:''};shell.querySelector('button').onclick=cleanupViewer;
 try{const Peer=await roomLoadPeer74();if(viewer!==v)return;const p=v.peer=new Peer(options());p.on('open',()=>{if(viewer!==v)return;const c=v.c=p.connect(protocol+'-'+secret,{label:protocol,serialization:'json',reliable:true,metadata:{secret}});c.on('open',()=>v.status.textContent='Connected · waiting for game…');c.on('data',raw=>{if(viewer!==v||typeof raw!=='string'||raw.length>45000)return;let x;try{x=JSON.parse(raw)}catch{return}if(x.protocol!==protocol||!Number.isInteger(x.seq)||!Number.isInteger(x.i)||!Number.isInteger(x.total)||x.total<1||x.total>150||typeof x.part!=='string'||x.part.length>6000)return;
 if(x.i===0){v.seq=x.seq;v.parts=[];}if(x.seq!==v.seq||x.i!==v.parts.length)return;v.parts.push(x.part);if(v.parts.length===x.total){try{present(v,JSON.parse(v.parts.join('')))}catch{}v.parts=[];}});
 c.on('close',()=>{v.status.textContent='Friend stopped sharing. You can leave.';});c.on('error',()=>{v.status.textContent='Connection lost.';});});p.on('error',()=>{if(viewer===v)v.status.textContent='Friend is no longer available to watch.';});}catch{if(viewer===v)v.status.textContent='Could not connect to the friend.';}
}
window.FormationsSoloWatch=Object.freeze({sync,token,watch,watching:()=>viewer?.mode||null,stopHost,leave:cleanupViewer});
})();
