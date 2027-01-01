/* Team Fight private PeerJS room. Transport only; the host validates all gameplay intents. */
(()=>{
'use strict';
const WIRE='formations-teamfight-375', ALPHABET='ABCDEFGHJKLMNPQRSTUVWXYZ23456789', LIMIT=240000, PART=8000, MAX_PARTS=30, MAX_QUEUE=64;
let session=null;
const normalize=v=>String(v||'').trim().toUpperCase().replace(/[\s-]/g,''), validCode=v=>typeof v==='string'&&/^[A-HJ-NP-Z2-9]{6}$/.test(v);
const roomId=c=>WIRE+'-'+c.toLowerCase();
const randomCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>ALPHABET[v&31]).join('');
const nonce=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
const isNonce=v=>typeof v==='string'&&/^[0-9a-f]{32}$/.test(v);
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const clone=v=>v==null?v:JSON.parse(JSON.stringify(v));
function size(v,max){try{return JSON.stringify(v).length<=max;}catch{return false;}}
function snapshot(n=session){return n?clone({role:n.role,side:n.role==='host'?0:1,code:n.code,status:n.status,connected:n.status==='connected',config:n.config,localReady:n.localReady,remoteReady:n.remoteReady,localRoster:n.localRoster,remoteRoster:n.remoteRoster,...(n.config?.manualStarter?{localAutoBuy:n.localAutoBuy??null,remoteAutoBuy:n.remoteAutoBuy??null}:{}),error:n.error}):null;}
function notify(n){if(session===n)try{n.callbacks.onUpdate?.(snapshot(n));}catch(e){console.warn('Team Fight room UI',e);}}
function status(n,s,error=''){if(session!==n)return;n.status=s;n.error=error;notify(n);}
function packet(n,m){if(session===n)try{n.callbacks.onPacket?.(clone(m),snapshot(n));}catch(e){console.warn('Team Fight room packet',e);}}
function drop(n,l){if(n.link===l)n.link=null;clearTimeout(l.timer);clearTimeout(l.handshake);l.queue.length=0;l.incoming=null;try{l.c.close();}catch{}}
function destroy(n){clearTimeout(n.timer);if(n.link)drop(n,n.link);const p=n.peer;n.peer=null;try{p?.destroy();}catch{}}
function failed(n,message){if(session!==n||n.closing)return;destroy(n);status(n,'error',message);}
function disconnected(n,message='Friend disconnected. Start a new room to play again.'){if(session!==n||n.closing)return;destroy(n);status(n,'disconnected',message);}
function close(){const n=session;if(!n)return;session=null;n.closing=true;clearTimeout(n.timer);const l=n.link;if(l?.ready){l.send({type:'leave',token:n.token},true);l.flush(true);setTimeout(()=>destroy(n),150);}else destroy(n);}
function validConfig(c){return obj(c)&&[1,2,3].includes(c.size)&&['elimination','capture'].includes(c.objective)&&int(c.captureSeconds,10,120)&&c.captureSeconds%5===0&&int(c.movePct,50,200)&&c.movePct%5===0&&int(c.combatPct,50,200)&&c.combatPct%5===0&&Number.isFinite(c.width)&&(c.long===undefined?c.width>=100&&c.width<=500:c.long===true&&c.bridge===true&&c.hero===true&&c.size===1&&c.objective==='capture'&&c.width===(c.prep===true?window.FormationsActionClocks290?.longWidth400:window.FormationsActionClocks290?.longWidth380))&&(c.hero===undefined||c.hero===true&&c.size===1)&&(c.bridge===undefined?c.bridgeSeed===undefined:c.bridge===true&&c.hero===true&&c.size===1&&c.objective==='capture'&&int(c.bridgeSeed,0,0xffffffff)&&window.FormationsActionClocks290?.bridgeDraft377?.(c.bridgeSeed)?.length===20)&&(c.siege===undefined||c.siege===true&&c.bridge===true&&c.hero===true&&c.size===1&&c.objective==='capture')&&(c.progress===undefined||c.progress===true&&c.long===true&&c.siege===true)&&(c.spec===undefined||c.spec===true&&c.progress===true)&&(c.ult===undefined||c.ult===true&&c.spec===true)&&(c.major===undefined||c.major===true&&c.ult===true)&&(c.weapons===undefined||c.weapons===true&&c.major===true)&&(c.hues===undefined||c.hues===true&&c.weapons===true)&&(c.weaponActive===undefined||c.weaponActive===true&&c.hues===true)&&(c.weaponActives===undefined||c.weaponActives===true&&c.weaponActive===true)&&(c.pace===undefined||c.pace===true&&c.weaponActives===true)&&(c.farm===undefined||c.farm===true&&c.pace===true)&&(c.wave===undefined||c.wave===true&&c.farm===true)&&(c.prep===undefined||c.prep===true&&c.wave===true)&&(c.tower===undefined||c.tower===true&&c.prep===true)&&(c.autoBuy===undefined||c.autoBuy===true&&c.tower===true)&&(c.fortress===undefined||c.fortress===true&&c.autoBuy===true)&&(c.lane===undefined||c.lane===true&&c.fortress===true)&&(c.heroic===undefined||c.heroic===true&&c.lane===true)&&(c.opposed===undefined||c.opposed===true&&c.heroic===true&&c.siege===true&&c.hero===true&&c.size===1)&&(c.shield===undefined||c.shield===true&&c.heroic===true&&c.siege===true)&&(c.crown===undefined||c.crown===true&&c.shield===true&&c.siege===true)&&(c.xp===undefined||c.xp===true&&c.crown===true&&c.siege===true&&c.progress===true)&&(c.build===undefined||c.build===true&&c.xp===true&&c.siege===true)&&(c.shopDepth===undefined||c.shopDepth===true&&c.build===true&&c.siege===true)&&(c.range===undefined||c.range===true)&&(c.late===undefined||c.late===true&&c.shopDepth===true&&c.range===true&&c.long===true&&c.siege===true)&&(c.stats===undefined||c.stats===true&&c.late===true&&c.siege===true)&&(c.lens===undefined||c.lens===true&&c.stats===true&&c.siege===true)&&(c.diamond===undefined||c.diamond===true&&c.lens===true&&c.siege===true)&&(c.minion===undefined||c.minion===true&&c.diamond===true&&c.siege===true)&&(c.ring===undefined||c.ring===true&&c.minion===true&&c.siege===true)&&(c.roll===undefined||c.roll===true)&&(c.weave===undefined||c.weave===true&&c.ring===true&&c.roll===true&&c.siege===true)&&(c.focusHue===undefined||c.focusHue===true&&c.weave===true&&c.siege===true)&&(c.familyHue===undefined||c.familyHue===true&&c.focusHue===true&&c.siege===true)&&(c.martialHue===undefined||c.martialHue===true&&c.familyHue===true&&c.siege===true)&&(c.pentagonBlade===undefined||c.pentagonBlade===true&&c.martialHue===true&&c.siege===true)&&(c.selfishHue===undefined||c.selfishHue===true&&c.pentagonBlade===true&&c.siege===true)&&(c.universalSupport===undefined||c.universalSupport===true&&c.selfishHue===true&&c.siege===true)&&(c.universalMartial===undefined||c.universalMartial===true&&c.universalSupport===true&&c.siege===true)&&(c.wingHue===undefined||c.wingHue===true&&c.universalMartial===true&&c.siege===true)&&(c.goldPace===undefined||c.goldPace===true&&c.wingHue===true&&c.siege===true)&&(c.manualStarter===undefined||c.manualStarter===true&&c.goldPace===true&&c.siege===true)&&(c.chooseAny===undefined||c.chooseAny===true&&c.bridge===true&&c.hero===true&&c.size===1)&&(c.ringBounce===undefined||c.ringBounce===true&&c.chooseAny===true&&c.siege===true&&c.roll===true)&&(c.pinkHammer===undefined||c.pinkHammer===true&&c.ringBounce===true)&&(c.respawnPace===undefined||c.respawnPace===true&&c.pinkHammer===true&&c.siege===true)&&(c.decagon===undefined||c.decagon===true&&c.respawnPace===true&&c.siege===true)&&(c.towerNoShield===undefined||c.towerNoShield===true&&c.decagon===true&&c.siege===true)&&(c.crownEnemySwap===undefined||c.crownEnemySwap===true&&c.towerNoShield===true&&c.siege===true)&&(c.blackVuln===undefined||c.blackVuln===true&&c.crownEnemySwap===true&&c.siege===true)&&(c.yellowRate===undefined||c.yellowRate===true&&c.blackVuln===true&&c.siege===true)&&(c.normalHue===undefined||c.normalHue===true&&c.yellowRate===true&&c.siege===true)&&(c.sustain===undefined||c.sustain===true&&c.normalHue===true&&c.siege===true)&&(c.staffHue===undefined||c.staffHue===true&&c.sustain===true&&c.siege===true)&&(c.paidKit===undefined||c.paidKit===true&&c.staffHue===true&&c.siege===true)&&(c.octBody===undefined||c.octBody===true&&c.paidKit===true&&c.siege===true)&&(c.passiveRegen===undefined||c.passiveRegen===true&&c.octBody===true&&c.siege===true)&&(c.cooldowns===undefined||c.cooldowns===true&&c.passiveRegen===true&&c.siege===true)&&(c.octRupture===undefined||c.octRupture===true&&c.cooldowns===true&&c.siege===true)&&(c.heroicTempo===undefined||c.heroicTempo===true&&c.octRupture===true&&c.siege===true)&&(c.orbit===undefined||c.orbit===true&&c.heroicTempo===true&&c.siege===true)&&(c.stormfield===undefined||c.stormfield===true&&c.orbit===true&&c.siege===true)&&(c.heroicIdentity===undefined||c.heroicIdentity===true&&c.stormfield===true&&c.siege===true)&&(c.heroicGuard===undefined||c.heroicGuard===true&&c.heroicIdentity===true&&c.siege===true)&&(c.heroicSustain===undefined||c.heroicSustain===true&&c.heroicGuard===true&&c.siege===true)&&(c.heroicCounter===undefined||c.heroicCounter===true&&c.heroicSustain===true&&c.siege===true)&&(c.bankTempo===undefined||c.bankTempo===true&&c.heroicCounter===true&&c.siege===true)&&(c.heroicAI===undefined||c.heroicAI===true&&c.bankTempo===true&&c.siege===true)&&Object.keys(c).every(k=>['size','objective','captureSeconds','movePct','combatPct','width','hero','bridge','bridgeSeed','siege','long','progress','spec','ult','major','weapons','hues','weaponActive','weaponActives','pace','farm','wave','prep','tower','autoBuy','fortress','lane','heroic','opposed','shield','crown','xp','build','shopDepth','range','late','stats','lens','diamond','minion','ring','roll','weave','focusHue','familyHue','martialHue','pentagonBlade','selfishHue','universalSupport','universalMartial','wingHue','goldPace','manualStarter','chooseAny','ringBounce','pinkHammer','respawnPace','decagon','towerNoShield','crownEnemySwap','blackVuln','yellowRate','normalHue','sustain','staffHue','paidKit','octBody','passiveRegen','cooldowns','octRupture','heroicTempo','orbit','stormfield','heroicIdentity','heroicGuard','heroicSustain','heroicCounter','bankTempo','heroicAI'].includes(k));}
function safeReady(m,n,sender){if(!(obj(m)&&m.type==='ready'&&Array.isArray(m.roster)&&m.roster.length===n.config.size&&new Set(m.roster).size===m.roster.length&&m.roster.every(v=>int(v,1,20))&&(n.config.manualStarter?typeof m.autoBuy==='boolean'&&Object.keys(m).length===3&&Object.keys(m).every(k=>['type','roster','autoBuy'].includes(k)):Object.keys(m).every(k=>['type','roster'].includes(k)))))return false;
 if(n.config.bridge&&!n.config.chooseAny){const draft=window.FormationsActionClocks290.bridgeDraft377(n.config.bridgeSeed),offers=sender==='host'?draft.slice(0,3):draft.slice(3,6);if(!offers.includes(m.roster[0]))return false;}
 if(n.config.hero&&!n.config.opposed&&sender==='guest'){const ownHost=n.role==='host',hostReady=ownHost?n.localReady:n.remoteReady,hostRoster=ownHost?n.localRoster:n.remoteRoster;if(!hostReady||!Array.isArray(hostRoster)||hostRoster.includes(m.roster[0]))return false;}return true;
}
function safeIntent(m,n){if(!(obj(m)&&m.type==='intent'&&obj(m.action)&&typeof m.action.type==='string'&&m.action.type.length<=40&&(!Object.hasOwn(m.action,'redirect395')||m.action.type==='move'&&m.action.redirect395===true)&&(m.action.type!=='heroic413'||[0,1].includes(m.action.choice))&&(m.action.type!=='late426'||n?.config?.late===true&&Number.isSafeInteger(m.action.id)&&(['A','B','ward','battle'].includes(m.action.choice)||n.config.wingHue===true&&m.action.choice==='wing')&&Object.keys(m.action).length===3&&Object.keys(m.action).every(k=>['type','id','choice'].includes(k)))&&size(m,4096)))return false;
 if(m.action.type==='late426'&&m.action.id!==n.lateGuestId426)return false;
 if(n.config.manualStarter&&m.action.type==='auto-buy405'&&(!Number.isSafeInteger(n.lateGuestId426)||m.action.id!==n.lateGuestId426||typeof m.action.enabled!=='boolean'||Object.keys(m.action).length!==3||!Object.keys(m.action).every(k=>['type','id','enabled'].includes(k))))return false;
 if(!n?.config?.opposed&&!n?.config?.manualStarter&&!n?.config?.chooseAny)return true;
 // Bind the opposed guest to its authoritative side-one recruit after the first
 // accepted native snapshot. Other targets (enemy, ally, minion) remain legal
 // input fields; the host still validates every gameplay action natively.
 const a=m.action,id=n.config.opposed?n.opposedGuestId417:n.config.chooseAny?n.chooseAnyGuestId445:n.lateGuestId426;if(!Number.isSafeInteger(id))return false;
 return ['group-move','focus','basic-target'].includes(a.type)?Array.isArray(a.ids)&&a.ids.length===1&&a.ids[0]===id:a.id===id;
}
function safeState(m,n){if(!(obj(m)&&m.type==='state'&&obj(m.state)&&size(m,LIMIT-512)))return false;const range=m.state.range425;if(range!==(n?.config?.range===true?true:undefined)||m.state.late426!==(n?.config?.late===true?true:undefined)||n?.config?.late!==true&&m.state.lateState426!==undefined||m.state.stats428!==(n?.config?.stats===true?true:undefined)||n?.config?.stats!==true&&m.state.statsState428!==undefined||m.state.lens429!==(n?.config?.lens===true?true:undefined)||m.state.diamond430!==(n?.config?.diamond===true?true:undefined)||m.state.minion431!==(n?.config?.minion===true?true:undefined)||m.state.ring432!==(n?.config?.ring===true?true:undefined)||m.state.rollRefresh432!==(n?.config?.roll===true?true:undefined)||m.state.weave433!==(n?.config?.weave===true?true:undefined)||m.state.focusHue434!==(n?.config?.focusHue===true?true:undefined)||m.state.familyHue435!==(n?.config?.familyHue===true?true:undefined)||m.state.martialHue436!==(n?.config?.martialHue===true?true:undefined)||m.state.pentagonBlade437!==(n?.config?.pentagonBlade===true?true:undefined)||m.state.selfishHue439!==(n?.config?.selfishHue===true?true:undefined)||m.state.universalSupport440!==(n?.config?.universalSupport===true?true:undefined)||m.state.universalMartial441!==(n?.config?.universalMartial===true?true:undefined)||m.state.wingHue442!==(n?.config?.wingHue===true?true:undefined)||m.state.goldPace443!==(n?.config?.goldPace===true?true:undefined)||m.state.manualStarter444!==(n?.config?.manualStarter===true?true:undefined)||m.state.chooseAny445!==(n?.config?.chooseAny===true?true:undefined)||m.state.ringBounce447!==(n?.config?.ringBounce===true?true:undefined)||m.state.pinkHammer449!==(n?.config?.pinkHammer===true?true:undefined)||m.state.respawnPace451!==(n?.config?.respawnPace===true?true:undefined)||m.state.decagon452!==(n?.config?.decagon===true?true:undefined)||m.state.towerNoShield453!==(n?.config?.towerNoShield===true?true:undefined)||m.state.crownEnemySwap455!==(n?.config?.crownEnemySwap===true?true:undefined)||m.state.blackVuln457!==(n?.config?.blackVuln===true?true:undefined)||m.state.yellowRate458!==(n?.config?.yellowRate===true?true:undefined)||m.state.normalHue459!==(n?.config?.normalHue===true?true:undefined)||m.state.sustain460!==(n?.config?.sustain===true?true:undefined)||m.state.staffHue461!==(n?.config?.staffHue===true?true:undefined)||m.state.paidKit462!==(n?.config?.paidKit===true?true:undefined)||m.state.octBody464!==(n?.config?.octBody===true?true:undefined)||m.state.passiveRegen465!==(n?.config?.passiveRegen===true?true:undefined)||m.state.cooldown466!==(n?.config?.cooldowns===true?true:undefined)||m.state.octRupture468!==(n?.config?.octRupture===true?true:undefined)||m.state.heroicTempo469!==(n?.config?.heroicTempo===true?true:undefined)||m.state.orbit470!==(n?.config?.orbit===true?true:undefined)||m.state.stormfield471!==(n?.config?.stormfield===true?true:undefined)||m.state.heroicIdentity472!==(n?.config?.heroicIdentity===true?true:undefined)||m.state.heroicGuard473!==(n?.config?.heroicGuard===true?true:undefined)||m.state.heroicSustain474!==(n?.config?.heroicSustain===true?true:undefined)||m.state.heroicCounter475!==(n?.config?.heroicCounter===true?true:undefined)||m.state.bankTempo476!==(n?.config?.bankTempo===true?true:undefined)||m.state.heroicAI477!==(n?.config?.heroicAI===true?true:undefined))return false;if((n?.config?.range===true||n?.config?.roll===true)&&!window.FormationsActionClocks290?.valid(m.state))return false;if(n?.config?.chooseAny){const c=n.config,s=m.state,C=window.FormationsActionClocks290,host=n.role==='host'?n.localRoster:n.remoteRoster,guest=n.role==='guest'?n.localRoster:n.remoteRoster;
  if(!C?.valid(s)||!Array.isArray(host)||!Array.isArray(guest)||!s.bridge377||!s.hero376||s.bridgeSeed377!==c.bridgeSeed||s.worldWidth335!==c.width||s.objective310!=='capture'||s.captureSeconds335!==c.captureSeconds||s.movePct345!==c.movePct||s.combatPct345!==c.combatPct||(s.opposed417===true)!==(c.opposed===true))return false;
  const r=C.bridgeRosters445?.(c.bridgeSeed,[host[0],guest[0]],!!c.opposed,true),same=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&new Set(a).size===a.length&&b.every(x=>a.includes(x)),h=C.find(s,s.heroOwners376?.host),g=C.find(s,s.heroOwners376?.guest);
  if(!r||!same(s.teamRoster310,r.team)||!same(s.enemyRoster321,r.enemy)||h?.shape!==host[0]||g?.shape!==guest[0]||h.side!==0||g.side!==(c.opposed?1:0))return false;
 }
 if(!n?.config?.long)return m.state.heroic416===undefined&&m.state.opposed417===undefined&&m.state.shield418===undefined&&m.state.crown420===undefined&&m.state.xp421===undefined&&m.state.build423===undefined&&m.state.buildState423===undefined&&m.state.shopDepth424===undefined;
 const c=n.config,s=m.state,C=window.FormationsActionClocks290,host=n.role==='host'?n.localRoster:n.remoteRoster,guest=n.role==='guest'?n.localRoster:n.remoteRoster;
 if((s.opposed417===true)!==(c.opposed===true)||(s.shield418===true)!==(c.shield===true)||(s.crown420===true)!==(c.crown===true)||(s.xp421===true)!==(c.xp===true)||(s.build423===true)!==(c.build===true)||(s.shopDepth424===true)!==(c.shopDepth===true))return false;
 if(c.manualStarter&&!n.starterSnapshot444){const hostPref=n.role==='host'?n.localAutoBuy:n.remoteAutoBuy,guestPref=n.role==='guest'?n.localAutoBuy:n.remoteAutoBuy;if(typeof hostPref!=='boolean'||typeof guestPref!=='boolean'||C?.autoBuy405(s,s.heroOwners376?.host)?.enabled!==hostPref||C?.autoBuy405(s,s.heroOwners376?.guest)?.enabled!==guestPref)return false;}
 if(c.opposed){if(!Array.isArray(host)||!Array.isArray(guest)||!C?.valid(s))return false;
  const rosters=C?.opposedRosters417?.(c.bridgeSeed,[host[0],guest[0]],!!c.chooseAny),same=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&new Set(a).size===a.length&&b.every(x=>a.includes(x));
  if(!rosters||!same(s.teamRoster310,rosters.team)||!same(s.enemyRoster321,rosters.enemy)||!Array.isArray(s.cpuSides)||s.cpuSides.length||C.find(s,s.heroOwners376?.host)?.side!==0||C.find(s,s.heroOwners376?.guest)?.side!==1)return false;
 }
 return !!C?.valid(s)&&s.longBridge380===true&&s.bridge377===true&&s.hero376===true&&s.worldWidth335===c.width&&s.bridgeSeed377===c.bridgeSeed&&s.objective310==='capture'&&s.captureSeconds335===c.captureSeconds&&s.movePct345===c.movePct&&s.combatPct345===c.combatPct&&(s.siege378===true)===(c.siege===true)&&(s.progress381===true)===(c.progress===true)&&(s.spec383===true)===(c.spec===true)&&(s.ult384===true)===(c.ult===true)&&(s.major385===true)===(c.major===true)&&(s.weapons386===true)===(c.weapons===true)&&(s.hues387===true)===(c.hues===true)&&(s.weaponActive390===true)===(c.weaponActive===true)&&(s.weaponActives391===true)===(c.weaponActives===true)&&(s.pace392===true)===(c.pace===true)&&(s.farm396===true)===(c.farm===true)&&(s.wave398===true)===(c.wave===true)&&(s.prep400===true)===(c.prep===true)&&(s.tower404===true)===(c.tower===true)&&(s.autoBuy405===true)===(c.autoBuy===true)&&(s.fortress406===true)===(c.fortress===true)&&(s.lane407===true)===(c.lane===true)&&(s.heroic416===true)===(c.heroic===true)&&(!c.heroic||s.teamfight414===true)&&Array.isArray(host)&&Array.isArray(guest)&&C.find(s,s.heroOwners376.host)?.shape===host[0]&&C.find(s,s.heroOwners376.guest)?.shape===guest[0];
}
function receive(n,l,m){
 if(session!==n||n.link!==l||!obj(m)||typeof m.type!=='string')return;
 if(!l.ready){
  if(n.role==='host'){
   if(m.type!=='hello'||m.wire!==WIRE||m.code!==n.code||!isNonce(m.nonce)){drop(n,l);status(n,'waiting');return;}
   l.ready=true;n.token=nonce();clearTimeout(l.handshake);clearTimeout(n.timer);
   if(!l.send({type:'welcome',wire:WIRE,code:n.code,nonce:m.nonce,token:n.token,config:n.config})){disconnected(n);return;}
   status(n,'connected');
  }else{
   if(m.type!=='welcome'||m.wire!==WIRE||m.code!==n.code||m.nonce!==n.nonce||!isNonce(m.token)||!validConfig(m.config)){failed(n,'Room handshake failed. Update Formations and try again.');return;}
   n.token=m.token;n.config=clone(m.config);l.ready=true;clearTimeout(l.handshake);clearTimeout(n.timer);status(n,'connected');
  }
  return;
 }
 if(m.token!==n.token)return;
 if(m.type==='leave'){disconnected(n,'Friend left the room. Start a new room to play again.');return;}
 const clean={...m};delete clean.token;
 if(safeReady(clean,n,n.role==='host'?'guest':'host')&&!n.remoteReady){n.remoteReady=true;n.remoteRoster=clone(clean.roster);if(n.config.manualStarter)n.remoteAutoBuy=clean.autoBuy;notify(n);packet(n,clean);return;}
 if(n.role==='host'&&safeIntent(clean,n)){packet(n,clean);return;}
 if(n.role==='guest'&&safeState(clean,n)){if(n.config.opposed)n.opposedGuestId417=clean.state.heroOwners376.guest;if(n.config.late)n.lateGuestId426=clean.state.heroOwners376.guest;if(n.config.manualStarter)n.starterSnapshot444=true;if(n.config.chooseAny)n.chooseAnyGuestId445=clean.state.heroOwners376.guest;packet(n,clean);return;}
}
function connectLink(n,c){
 if(n.link){try{c.close();}catch{}return;}
 const l={c,open:false,ready:false,tx:0,rx:0,incoming:null,queue:[],timer:0,handshake:0};n.link=l;
 l.flush=(force=false)=>{clearTimeout(l.timer);l.timer=0;if((session!==n&&!force)||!l.open)return;try{let sent=0;while(l.queue.length&&sent++<32&&(c.dataChannel?.bufferedAmount||0)<65536&&(c.bufferSize||0)<32)c.send(l.queue.shift());if(l.queue.length&&session===n)l.timer=setTimeout(l.flush,20);}catch{disconnected(n);}};
 l.send=(m,force=false)=>{if(!l.open||(session!==n&&!force))return false;let raw;try{raw=JSON.stringify(m);}catch{return false;}if(!raw||raw.length>LIMIT)return false;const total=Math.ceil(raw.length/PART);if(total>MAX_PARTS||l.queue.length+total>MAX_QUEUE)return false;const seq=++l.tx;for(let i=0;i<total;i++)l.queue.push(JSON.stringify({wire:WIRE,seq,total,i,part:raw.slice(i*PART,(i+1)*PART)}));l.flush(force);return true;};
 const ended=()=>{if(session!==n||n.link!==l)return;const was=l.ready;drop(n,l);if(n.role==='host'&&!was){status(n,'waiting');return;}disconnected(n);};
 c.on('data',raw=>{
  if(session!==n||n.link!==l||!l.open||typeof raw!=='string'||raw.length>50000)return;
  let f;try{f=JSON.parse(raw);}catch{return;}
  if(f?.wire!==WIRE||!int(f.seq,1,Number.MAX_SAFE_INTEGER)||f.seq<=l.rx||!int(f.total,1,MAX_PARTS)||!int(f.i,0,f.total-1)||typeof f.part!=='string'||f.part.length>PART)return;
  if(f.i===0){if(l.incoming&&f.seq<=l.incoming.seq)return;l.incoming={seq:f.seq,total:f.total,parts:[]};}
  const a=l.incoming;if(!a||a.seq!==f.seq||a.total!==f.total||a.parts.length!==f.i)return;a.parts.push(f.part);
  if(a.parts.length!==a.total)return;l.incoming=null;l.rx=a.seq;let m;try{m=JSON.parse(a.parts.join(''));}catch{return;}receive(n,l,m);
 });
 c.on('open',()=>{if(session!==n||n.link!==l)return;l.open=true;if(n.role==='guest'&&!l.send({type:'hello',wire:WIRE,code:n.code,nonce:n.nonce}))failed(n,'Could not open room handshake.');});
 c.on('close',ended);c.on('error',ended);l.handshake=setTimeout(ended,20000);
}
function launch(n,Peer){
 const opts={host:'0.peerjs.com',port:443,path:'/',secure:true,key:'peerjs',config:{iceServers:typeof roomIce74==='function'?roomIce74():[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}],iceTransportPolicy:'all',sdpSemantics:'unified-plan'},debug:0};
 if(session!==n)return;
 const p=n.role==='host'?new Peer(roomId(n.code),opts):new Peer(opts);n.peer=p;
 p.on('open',()=>{if(session!==n||n.peer!==p)return;if(n.role==='host'){clearTimeout(n.timer);status(n,'waiting');}else{try{const c=p.connect(roomId(n.code),{label:WIRE,serialization:'json',reliable:true,metadata:{wire:WIRE}});if(!c)throw Error('No connection');connectLink(n,c);}catch{failed(n,'Could not open room. Check the code.');}}});
 p.on('connection',c=>{if(session!==n||n.peer!==p||n.role!=='host'||n.status!=='waiting'||c.label!==WIRE||c.metadata?.wire!==WIRE){try{c.close();}catch{}return;}connectLink(n,c);});
 p.on('error',e=>{if(session!==n||n.peer!==p)return;if(n.role==='host'&&e?.type==='unavailable-id'&&n.retries++<4&&!n.link){n.peer=null;try{p.destroy();}catch{}n.code=randomCode();notify(n);launch(n,Peer);return;}if(n.link?.ready&&e?.type==='network')return;failed(n,e?.type==='peer-unavailable'?'Room not found. Check the code and try again.':'Room connection failed. Check internet or TURN relay.');});
 p.on('disconnected',()=>{if(session!==n||n.peer!==p||n.closing)return;if(!n.link?.ready)try{p.reconnect();}catch{failed(n,'Lost signaling connection. Try again.');}});
}
// Team Fight prefers the version-pinned, same-origin dependency. Keep the shared
// historical CDN loader as a fallback; other game modes retain their existing behavior.
let teamPeerLoad417=null;
function teamPeer417(){
 if(typeof window.Peer==='function')return Promise.resolve(window.Peer);
 if(teamPeerLoad417)return teamPeerLoad417;
 const load=(async()=>{
  try{
   if(typeof document==='undefined'||!document.head)throw Error('Local PeerJS unavailable');
   await new Promise((resolve,reject)=>{
    const script=document.createElement('script');let done=false;
    const finish=ok=>{if(done)return;done=true;clearTimeout(timer);script.onload=script.onerror=null;if(ok)resolve();else{script.remove();reject(Error('Local PeerJS unavailable'));}};
    const timer=setTimeout(()=>finish(false),8000);
    script.async=true;script.integrity='sha384-x0YgkOr/3UOZP2CRDxGW9e0Q+2Qjyr3uJrm4xU32Y7ZCNAo7Cc7bjhrZMi/dwczu';
    script.src=new URL('vendor/peerjs-1.5.5/peerjs.min.js',document.baseURI).href;
    if(new URL(script.src).origin!==window.location.origin){finish(false);return;}
    script.onload=()=>finish(typeof window.Peer==='function');script.onerror=()=>finish(false);
    document.head.append(script);
   });
   return window.Peer;
  }catch(error){if(typeof window.Peer==='function')return window.Peer;if(typeof roomLoadPeer74==='function')return roomLoadPeer74();throw error;}
 })();
 teamPeerLoad417=load;load.catch(()=>{if(teamPeerLoad417===load)teamPeerLoad417=null;});return load;
}
async function start(role,config,callbacks={}){
 const code=role==='host'?randomCode():normalize(config);if(!validCode(code)||role==='host'&&!validConfig(config))return false;
 close();
 const n={role,code,config:role==='host'?clone(config):null,callbacks:callbacks||{},status:'connecting',error:'',localReady:false,remoteReady:false,localRoster:null,remoteRoster:null,token:null,nonce:nonce(),timer:0,peer:null,link:null,closing:false,retries:0};
 session=n;notify(n);n.timer=setTimeout(()=>failed(n,'Connection timed out. Check your internet or TURN relay.'),45000);
 try{const Peer=await teamPeer417();if(session!==n)return false;if(typeof Peer!=='function')throw Error('Peer unavailable');launch(n,Peer);return true;}catch{failed(n,'Could not load multiplayer networking.');return false;}
}
function send(m){
 const n=session,l=n?.link;if(!n||n.status!=='connected'||!l?.ready||!obj(m)||Object.hasOwn(m,'token'))return false;
 if(!(safeReady(m,n,n.role)&&!n.localReady||n.role==='host'&&safeState(m,n)||n.role==='guest'&&safeIntent(m,n)))return false;
 // A fresh state supersedes a skipped update; never backlog large state packets.
 if(m.type==='state'&&(l.queue.length||(l.c.dataChannel?.bufferedAmount||0)>65536||(l.c.bufferSize||0)>=32))return false;
 if(!l.send({...clone(m),token:n.token}))return false;
 if(m.type==='state'&&n.config.opposed)n.opposedGuestId417=m.state.heroOwners376.guest;if(m.type==='state'&&n.config.late)n.lateGuestId426=m.state.heroOwners376.guest;
 if(m.type==='state'&&n.config.manualStarter)n.starterSnapshot444=true;if(m.type==='state'&&n.config.chooseAny)n.chooseAnyGuestId445=m.state.heroOwners376.guest;
 if(m.type==='ready'){n.localReady=true;n.localRoster=clone(m.roster);if(n.config.manualStarter)n.localAutoBuy=m.autoBuy;notify(n);}
 return true;
}
window.FormationsTeamFightOnline375=Object.freeze({host:(config,callbacks)=>start('host',config,callbacks),join:(code,callbacks)=>start('guest',code,callbacks),send,close,snapshot,active:()=>!!session,roomId});
})();
