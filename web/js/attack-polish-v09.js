/* Shape-oriented contact animation, not a new combat rule. */
(()=>{
 const ns='http://www.w3.org/2000/svg',before=f78BattleFX;
 const styles=['','comet','crescent','pierce','brace','slash','spiral','electric','wave','shuriken','radiant'];
 function profile(u,sh){const c=u?p241Corner(u):F83_CORNERS[sh]||1;return {c,style:styles[c]||'comet',off:u?p245Off(u):c===10||c%2===1};}
 function draw(el,e,delay){
  const arena=el.querySelector('.f78arena');if(!arena||e?.kind!=='attack')return;
  arena.classList.add('f13-modern');
  arena.querySelectorAll('.f78projectile,.f13-attack-layer').forEach(n=>n.remove());
  const a=arena.querySelector('[data-unit="'+e.from+'"]'),b=arena.querySelector('[data-unit="'+e.to+'"]');
  if(!a||!b)return;
  const u=arena.p292Units?.get(String(e.from)),p=profile(u,e.sh);
  if(!av.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const rect=arena.getBoundingClientRect(),point=t=>{const q=(t.querySelector('svg')||t).getBoundingClientRect();return{x:q.left+q.width/2-rect.left,y:q.top+q.height/2-rect.top,r:Math.max(8,Math.min(28,q.width*.37))}};
  const s=point(a),t=point(b),dx=t.x-s.x,dy=t.y-s.y,len=Math.hypot(dx,dy);if(len<1||!rect.width||!rect.height)return;
  const angle=Math.atan2(dy,dx)*180/Math.PI,ms=Math.max(55,Math.min(340,(Number(delay)||160)*.75)),color=F77_HEX[e.co]||'#e8dfc1';
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('class','f13-attack-layer');svg.setAttribute('viewBox','0 0 '+rect.width+' '+rect.height);svg.setAttribute('aria-hidden','true');svg.dataset.style=p.style;svg.dataset.role=p.off?'offense':'defense';svg.style.setProperty('--f13-ms',ms+'ms');svg.style.setProperty('--f13-color',color);
  function node(tag,attrs,parent=svg){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);parent.append(n);return n}
  const g=node('g',{transform:'translate('+s.x+' '+s.y+') rotate('+angle+')'});
  const start=Math.min(s.r*.7,len*.2),end=Math.max(start+1,len-t.r*.55);
  const path=(d,cls='f13-trail',width=2)=>node('path',{d,class:cls,'stroke-width':width,fill:'none',pathLength:100,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  const line='M'+start+' 0 L'+end+' 0';
  // Each recorded strike gets one contact; only existing replay metadata draws
  // additional chain/ricochet or support targets. No fictitious damage events.
  switch(p.style){
   case 'comet':path(line,'f13-trail',4);path('M'+start+' -6 L'+end+' 0 L'+start+' 6','f13-fine',1.5);break;
   case 'crescent':path('M'+start+' -10 Q'+(len*.55)+' -22 '+end+' 0 Q'+(len*.55)+' -7 '+start+' -10','f13-trail',2.7);break;
   case 'pierce':path(line,'f13-trail',3);path('M'+(end-16)+' -6 L'+end+' 0 L'+(end-16)+' 6','f13-fine',2.4);break;
   case 'brace':path(line,'f13-trail',4);path('M'+(end-5)+' -11 V11 M'+(end-13)+' -8 V8','f13-fine',2);break;
   case 'slash':path('M'+start+' 8 Q'+len*.52+' -24 '+end+' -4','f13-trail',3);path('M'+(end-18)+' 10 L'+end+' -9','f13-fine',2.2);break;
   case 'spiral':path('M'+start+' 0 Q'+len*.32+' -19 '+len*.5+' 0 T'+end+' 0','f13-trail',3);break;
   case 'electric':{let d='M'+start+' 0';for(let j=1;j<6;j++)d+=' L'+(start+(end-start)*j/6)+' '+(j%2?7:-7);path(d+' L'+end+' 0','f13-trail',3);break}
   case 'wave':path(line,'f13-trail',3);path('M'+(end-18)+' -10 Q'+(end+2)+' 0 '+(end-18)+' 10','f13-fine',2.3);break;
   case 'shuriken':path(line,'f13-trail',2);path('M'+(end-13)+' 0 L'+end+' -10 L'+(end+3)+' 0 L'+end+' 10 Z','f13-fine',2);break;
   case 'radiant':path(line,'f13-trail',4);path('M'+(end-16)+' -9 L'+end+' 0 L'+(end-16)+' 9','f13-fine',2);break;
  }
  const contact=node('g',{class:'f13-contact',transform:'translate('+t.x+' '+t.y+')'});
  if(e.damage>0){
   node('circle',{r:t.r*.85,class:'f13-impact',fill:'none','stroke-width':2},contact);
   for(let i=0;i<4;i++){const rad=(i*90+45)*Math.PI/180;node('path',{d:'M'+Math.cos(rad)*t.r*.8+' '+Math.sin(rad)*t.r*.8+' L'+Math.cos(rad)*t.r*1.15+' '+Math.sin(rad)*t.r*1.15,class:'f13-fine',fill:'none','stroke-width':2},contact);}
  }else node('path',{d:'M0 -'+t.r+' L'+t.r*.75+' -'+t.r*.6+' V0 Q'+t.r*.5+' '+t.r*.8+' 0 '+t.r+' Q-'+t.r*.5+' '+t.r*.8+' -'+t.r*.75+' 0 V-'+t.r*.6+' Z',class:'f13-block-contact',fill:'none','stroke-width':2.5},contact);
  arena.append(svg);
  const art=a.querySelector('svg');if(art){const travel=Math.min(p.off?12:5,len*.16);art.style.setProperty('--f13-x',dx/len*travel+'px');art.style.setProperty('--f13-y',dy/len*travel+'px');art.style.setProperty('--f13-ms',ms+'ms');art.classList.add(p.off?'f13-thrust':'f13-brace');}
  setTimeout(()=>{svg.remove();art?.classList.remove('f13-thrust','f13-brace')},ms+40);
 }
 f78BattleFX=function(el,e,delay){const r=before.apply(this,arguments);draw(el,e,delay);return r;};
 window.FormationsAttackPolish=Object.freeze({profile});
})();
