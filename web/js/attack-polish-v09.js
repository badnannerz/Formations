/* Shape-specific traveling projectile glyphs; recorded replay effects only. */
(()=>{
 const ns='http://www.w3.org/2000/svg',before=f78BattleFX;
 const styles=['','comet','crescent','pierce','brace','slash','spiral','electric','wave','shuriken','radiant'];
 function profile(u,sh){const c=u?p241Corner(u):F83_CORNERS[sh]||1;return {c,style:styles[c]||'comet',off:u?p245Off(u):c===10||c%2===1};}
 function draw(el,e,delay){
  const arena=el.querySelector('.f78arena');if(!arena||e?.kind!=='attack')return;
  arena.classList.add('f13-modern');
  // Supersede legacy whole-distance beams, including shape-specific overlays.
  arena.querySelectorAll('.f78projectile,.f13-attack-layer,.p241-fx,.p292-strike,.p291-burst').forEach(n=>n.remove());
  const tile=id=>arena.querySelector('[data-unit="'+id+'"]');
  const a=tile(e.from),b=tile(e.to);if(!a||!b)return;
  const u=arena.p292Units?.get(String(e.from)),p=profile(u,e.sh);
  if(!av.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const rect=arena.getBoundingClientRect();if(!rect.width||!rect.height)return;
  const point=t=>{const q=(t.querySelector('svg')||t).getBoundingClientRect();return{x:q.left+q.width/2-rect.left,y:q.top+q.height/2-rect.top,r:Math.max(8,Math.min(27,q.width*.36))}};
  const s=point(a),t=point(b),dx=t.x-s.x,dy=t.y-s.y,len=Math.hypot(dx,dy);if(len<1)return;
  const ms=Math.max(22,Math.min(350,(Number(delay)||160)*.76)),color=F77_HEX[e.co]||'#e8dfc1';
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('class','f13-attack-layer');svg.setAttribute('viewBox','0 0 '+rect.width+' '+rect.height);svg.setAttribute('aria-hidden','true');svg.dataset.style=p.style;svg.dataset.role=p.off?'offense':'defense';svg.dataset.color=String(e.co);svg.dataset.strike=String(e.strikeIndex??0);svg.dataset.count=String(e.strikeCount??1);svg.style.setProperty('--f13-ms',ms+'ms');svg.style.setProperty('--f13-color',color);
  function node(tag,attrs,parent=svg){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);parent.append(n);return n}
  const poly=(n,r,inner=r)=>Array.from({length:n},(_,i)=>{const q=i*2*Math.PI/n-Math.PI/2,rr=i%2?inner:r;return Math.cos(q)*rr+','+Math.sin(q)*rr}).join(' ');
  function glyph(g,k,scale){
   const q=node('g',{transform:'scale('+scale+')',class:'f20-glyph'},g);
   const fill={fill:color,stroke:'#fff2d5','stroke-width':.75,'stroke-linejoin':'round'};
   const path=(d,attrs={})=>node('path',{d,...fill,...attrs},q);
   const ring=(r)=>node('circle',{r,fill:'none',stroke:color,'stroke-width':1.5},q);
   switch(k){
    case 1:node('circle',{r:5.2,...fill},q);node('circle',{cx:1.5,cy:-1.7,r:1.8,fill:'#fff5de'},q);node('ellipse',{cx:-7,rx:3.5,ry:2.2,fill:color,opacity:.36},q);break;
    case 2:path('M-5 -8Q10 -4 6 7Q2 3 -5 5Q4 -1 -5 -8Z');break;
    case 3:path('M9 0L-6 -4L-3 0L-6 4Z');break;
    case 4:node('rect',{x:-5.5,y:-5.5,width:11,height:11,rx:1,...fill},q);node('rect',{x:-2.7,y:-2.7,width:5.4,height:5.4,fill:'none',stroke:color,'stroke-width':1.7},q);break;
    case 5:node('polygon',{points:poly(5,5.5),...fill},q);node('circle',{r:1.7,fill:'#fff2d5'},q);break;
    case 6:node('polygon',{points:poly(6,6),...fill},q);path('M-3 0Q0 -5 4 0Q1 4 -1 1',{fill:'none','stroke-width':1.3});break;
    case 7:path('M-7 -6L1 -6L-2 -1L7 -1L-3 8L-1 2L-8 2Z');break;
    case 8:node('polygon',{points:poly(8,7),...fill},q);ring(9);break;
    case 9:node('polygon',{points:poly(6,8,2.5),...fill},q);node('circle',{r:1.3,fill:'#fff2d5'},q);break;
    case 10:node('polygon',{points:poly(10,8,3.4),...fill},q);node('circle',{r:2,fill:'#fff6d7'},q);break;
   }
  }
  function travel(from,to,k,kind,start,duration,scale=1){
   const g=node('g',{class:'f20-projectile f20-'+kind,'data-kind':kind});
   const ddx=to.x-from.x,ddy=to.y-from.y,l=Math.hypot(ddx,ddy)||1,angle=Math.atan2(ddy,ddx)*180/Math.PI;
   const curve=k===2?-.17:k===6?.14:0,px=-ddy/l,py=ddx/l;
   const route='M'+from.x+' '+from.y+' Q'+((from.x+to.x)/2+px*l*curve)+' '+((from.y+to.y)/2+py*l*curve)+' '+to.x+' '+to.y;
   const moving=node('g',{},g);
   glyph(moving,k,scale);
   node('animateMotion',{path:route,dur:duration+'ms',begin:start+'ms',fill:'freeze',rotate:k===9||k===10?'0':'auto'},g);
   if(k===9||k===10||k===6)node('animateTransform',{attributeName:'transform',type:'rotate',from:'0',to:'360',begin:start+'ms',dur:duration+'ms',fill:'freeze'},moving);
   g.setAttribute('opacity','0');node('animate',{attributeName:'opacity',values:'0;1;1;0',keyTimes:'0;.08;.83;1',begin:start+'ms',dur:duration+'ms',fill:'freeze'},g);
  }
  function contact(pt,damage,kind,at){
   const g=node('g',{class:'f13-contact f20-'+kind,transform:'translate('+pt.x+' '+pt.y+')'});
   g.style.animation='none';g.setAttribute('opacity','0');node('animate',{attributeName:'opacity',values:'0;1;0',keyTimes:'0;.2;1',begin:at+'ms',dur:Math.max(15,ms-at)+'ms',fill:'freeze'},g);
   if(damage>0){node('circle',{r:pt.r*.65,class:kind==='direct'?'f13-impact':'f20-splash-impact',fill:'none',stroke:color,'stroke-width':2,'stroke-dasharray':kind==='direct'?'none':'3 3'},g);for(let i=0;i<5;i++){const q=i*2*Math.PI/5;node('circle',{cx:Math.cos(q)*pt.r*.9,cy:Math.sin(q)*pt.r*.9,r:1.8,fill:color,stroke:'#fff2d5','stroke-width':.4},g);}}
   else node('path',{d:'M0 -'+pt.r+' L'+pt.r*.75+' -'+pt.r*.6+' V0 Q0 '+pt.r*1.3+' -'+pt.r*.75+' 0 V-'+pt.r*.6+'Z',class:'f13-block-contact',fill:'none','stroke-width':2},g);
  }
  const multi=(e.strikeCount||1)>1,flight=ms*.56,scale=multi?.82:p.c===4||p.c===8?1.25:1;
  travel(s,t,p.c,'direct',0,flight,scale);contact(t,e.damage,'direct',flight);
  const hitTargets=new Set();let last=t;
  for(const x of e.extra||[]){if(x.id===e.to||!(x.damage>0||x.killed)||hitTargets.has(x.id))continue;const dest=tile(x.id);if(!dest)continue;hitTargets.add(x.id);const pt=point(dest),chain=(e.shapeFX||[]).some(z=>z.kind==='chain'&&z.to===x.id),bounce=(e.shapeFX||[]).some(z=>z.kind==='ricochet'&&z.to===x.id),kind=chain?'chain':bounce?'ricochet':'splash';
   travel(chain?last:t,pt,chain?7:bounce?9:p.c,kind,flight,ms*.32,.72);contact(pt,x.damage,'splash',ms*.83);if(chain)last=pt;
  }
  svg.dataset.splash=String(hitTargets.size);
  arena.append(svg);
  const art=a.querySelector('svg');if(art&&(!multi||!e.strikeIndex)){const travel=Math.min(p.off?9:4,len*.12);art.style.setProperty('--f13-x',dx/len*travel+'px');art.style.setProperty('--f13-y',dy/len*travel+'px');art.style.setProperty('--f13-ms',ms+'ms');art.classList.add(p.off?'f13-thrust':'f13-brace');}
  setTimeout(()=>{svg.remove();art?.classList.remove('f13-thrust','f13-brace')},ms+25);
 }
 f78BattleFX=function(el,e,delay){const r=before.apply(this,arguments);draw(el,e,delay);return r;};
 window.FormationsAttackPolish=Object.freeze({profile});
})();
