/* Shape-specific traveling projectile glyphs; recorded replay effects only. */
(()=>{
 const ns='http://www.w3.org/2000/svg',before=f78BattleFX;
 const styles=['','comet','crescent','pierce','brace','slash','spiral','electric','wave','shuriken','radiant'];
 function profile(u,sh){const c=u?p241Corner(u):F83_CORNERS[sh]||1;return {c,style:styles[c]||'comet',off:u?p245Off(u):c===10||c%2===1};}
 function draw(el,e,delay,opts){
  const arena=el.querySelector('.f78arena');if(!arena||e?.kind!=='attack')return;
  arena.classList.add('f13-modern');
  // Supersede legacy whole-distance beams, including shape-specific overlays.
  arena.querySelectorAll((opts||el.a106Burst)?'.f78projectile,.p241-fx,.p292-strike,.p291-burst':'.f78projectile,.f13-attack-layer,.p241-fx,.p292-strike,.p291-burst').forEach(n=>n.remove());
  const tile=id=>arena.querySelector('[data-unit="'+id+'"]');
  const a=tile(e.from),b=tile(e.to);if(!a||!b)return;
  const u=arena.p292Units?.get(String(e.from)),p=profile(u,e.sh);
  if(!av.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const rect=arena.getBoundingClientRect(),width=arena.clientWidth,height=arena.clientHeight;if(!width||!height)return;
  // A fixed-size paint container prevents animated SVG geometry from contributing to scrollable overflow.
  let layer=arena.querySelector(':scope > .f844-projectiles');if(!layer){layer=document.createElement('div');layer.className='f844-projectiles';layer.setAttribute('aria-hidden','true');arena.append(layer);}
  // A replay can have many simultaneous SVG timelines. Keep the latest effects bounded,
  // and spend detail on the visible strike rather than redundant particles.
  while(layer.childElementCount>=20){const oldest=layer.firstElementChild;if(oldest.f844Dispose)oldest.f844Dispose();else oldest.remove();}
  const dense=layer.childElementCount>=2||(e.extra||[]).length>=3||(e.strikeCount||1)>=4;
  const points=new Map(),point=t=>{if(points.has(t))return points.get(t);const q=(t.querySelector('svg')||t).getBoundingClientRect();const point={x:q.left+q.width/2-rect.left-arena.clientLeft,y:q.top+q.height/2-rect.top-arena.clientTop,r:Math.max(8,Math.min(27,q.width*.36))};points.set(t,point);return point;};
  const s=point(a),t=point(b),dx=t.x-s.x,dy=t.y-s.y,len=Math.hypot(dx,dy);if(len<1)return;
  const ms=opts?opts.flight+opts.tail:Math.max(22,Math.min(820,(Number(delay)||260)*.78)),color=F77_HEX[e.co]||'#e8dfc1';
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('class','f13-attack-layer');svg.setAttribute('viewBox','0 0 '+width+' '+height);svg.setAttribute('width',String(width));svg.setAttribute('height',String(height));svg.setAttribute('overflow','hidden');svg.setAttribute('aria-hidden','true');svg.dataset.style=p.style;svg.dataset.detail=dense?'compact':'full';svg.dataset.role=p.off?'offense':'defense';svg.dataset.color=String(e.co);svg.dataset.strike=String(e.strikeIndex??0);svg.dataset.count=String(e.strikeCount??1);svg.style.setProperty('--f13-ms',ms+'ms');svg.style.setProperty('--f13-color',color);
  function node(tag,attrs,parent=svg){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);parent.append(n);return n}
  const poly=(n,r,inner=r)=>Array.from({length:n},(_,i)=>{const q=i*2*Math.PI/n-Math.PI/2,rr=i%2?inner:r;return Math.cos(q)*rr+','+Math.sin(q)*rr}).join(' ');
  function glyph(g,k,scale,kind){
   const q=node('g',{transform:'scale('+scale+')',class:'f20-glyph'},g);
   const cosmetic=kind==='direct'&&!el.closest('#exp-arena-overlay')?window.FormationsMasteryProjectile?.(e.co):null;
   if(cosmetic){const {family,key,variant}=cosmetic;svg.dataset.masteryProjectile=key;q.setAttribute('class','f20-glyph mastery-projectile');const paths={Red:['M-8 1Q-13 -3 -5 -2L-2 -7Q6 -8 8 0Q6 8 -2 6Z','M-11 4 -5 -4 2 -7 8 -2 6 5 -1 7Z','M-7 -5Q9 -10 8 3Q3 11 -8 4Q-3 0 -7 -5Z','M-10 5 -3 -2 -8 -6 0 -3 7 -8 6 1 10 4 0 4Z','M-14 1 -5 -2 -1 -6 7 -3 9 2 4 7 -3 5Z'],Blue:['M5 -8Q12 2 5 7Q-2 10 -6 4Q-9 0 5 -8Z','M-10 5Q-4 -9 5 -6Q11 -3 4 1Q0 0 -1 5Z','M-8 0 1 -8 9 0 1 8Z','M-7 0A7 7 0 1 0 7 0A7 7 0 1 0 -7 0Z','M-9 0Q-5 -11 7 -7Q12 4 1 7Q-7 9 -5 1Q-3 -3 2 -1Z'],Yellow:['M-8 -7H2L-1 -1H9L-3 8 0 2H-10Z','M-12 -2 8 -5 8 5 -12 2Z','M-8 0 0 -8 2 -2 8 0 2 2 0 8 -2 2Z','M0 -9 3 -3 9 -3 5 2 6 8 0 5 -6 8 -5 2 -9 -3 -3 -3Z','M-10 4 -5 -5 0 2 5 -5 10 2 4 -1 0 7 -5 0Z']};const shade={Red:'#f98453',Blue:'#76dafa',Yellow:'#ffe275'}[family];node('path',{d:paths[family][variant]||paths[family][0],fill:shade,stroke:color,'stroke-width':1.4,'stroke-linejoin':'round'},q);node('circle',{r:2,cx:3,cy:-1,fill:'#fff4dd',opacity:.85},q);return;}
   node('circle',{r:8.4,fill:color,opacity:.13},q);
   const fill={fill:color,stroke:'#fff2d5','stroke-width':.7,'stroke-linejoin':'round'};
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
   glyph(moving,k,scale,kind);
   node('animateMotion',{path:route,dur:duration+'ms',begin:start+'ms',fill:'freeze',rotate:k===9||k===10?'0':'auto'},g);
   if(k===9||k===10||k===6)node('animateTransform',{attributeName:'transform',type:'rotate',from:'0',to:'360',begin:start+'ms',dur:duration+'ms',fill:'freeze'},moving);
   g.setAttribute('opacity','0');node('animate',{attributeName:'opacity',values:'0;1;1;0',keyTimes:'0;.15;.82;1',begin:start+'ms',dur:duration+'ms',fill:'freeze'},g);
  }
  function contact(pt,damage,kind,at){
   const g=node('g',{class:'f13-contact f20-'+kind,transform:'translate('+pt.x+' '+pt.y+')'});
   g.style.animation='none';g.setAttribute('opacity','0');node('animate',{attributeName:'opacity',values:'0;.85;0',keyTimes:'0;.35;1',begin:at+'ms',dur:Math.max(15,ms-at)+'ms',fill:'freeze'},g);
   if(damage>0){node('circle',{r:pt.r*.85,class:kind==='direct'?'f13-impact':'f20-splash-impact',fill:'none',stroke:color,'stroke-width':2.4,'stroke-dasharray':kind==='direct'?'none':'3 3'},g);if(!dense||kind==='direct'){const ring=node('circle',{r:pt.r*.35,fill:'none',stroke:color,'stroke-width':1.6},g);node('animate',{attributeName:'r',from:pt.r*.35,to:pt.r*1.20,begin:at+'ms',dur:Math.max(15,ms-at)+'ms',fill:'freeze'},ring);}for(let i=0;i<(dense?(kind==='direct'?2:0):5);i++){const q=i*2*Math.PI/5;node('circle',{cx:Math.cos(q)*pt.r*.9,cy:Math.sin(q)*pt.r*.9,r:1.8,fill:color,stroke:'#fff2d5','stroke-width':.4},g);}}
   else node('path',{d:'M0 -'+pt.r+' L'+pt.r*.75+' -'+pt.r*.6+' V0 Q0 '+pt.r*1.3+' -'+pt.r*.75+' 0 V-'+pt.r*.6+'Z',class:'f13-block-contact',fill:'none','stroke-width':2},g);
  }
  const opening=(e.shapeFX||[]).find(z=>z.kind==='rush'&&z.rate>0),multi=(e.strikeCount||1)>1,flight=opts?opts.flight:ms*.68,scale=(multi?1.30:p.c===4||p.c===8?1.72:1.55)*(opening?1.25:1);
  travel(s,t,p.c,'direct',0,flight,scale);contact(t,e.damage,'direct',flight);
  const markers=e.shapeFX||[];
  // A distinct warm-white burst on the source and impact, per recorded opening strike.
  if(opening){
   const first=node('g',{class:'f1539-first-strike',opacity:0});
   for(const [pos,start] of [[s,0],[t,flight]]){const ring=node('circle',{cx:pos.x,cy:pos.y,r:pos.r*.55,fill:'none',stroke:'#fff2b4','stroke-width':3,opacity:0},first);node('animate',{attributeName:'opacity',values:'0;.95;0',begin:start+'ms',dur:Math.max(50,ms-start)+'ms',fill:'freeze'},ring);node('animate',{attributeName:'r',from:pos.r*.55,to:pos.r*1.45,begin:start+'ms',dur:Math.max(50,ms-start)+'ms',fill:'freeze'},ring);}
   first.setAttribute('opacity','1');
  }

  if(markers.some(z=>z.kind==='flurry')){const g=node('g',{class:'f133-flurry',transform:`translate(${s.x} ${s.y})`,opacity:0});for(let k=-1;k<=1;k++)node('path',{d:`M${-s.r*.7+k*5} ${-s.r} l5 -5 l5 5`,fill:'none',stroke:'#ffd89d','stroke-width':2,'stroke-linecap':'round'},g);node('animate',{attributeName:'opacity',values:'0;1;0',dur:Math.max(60,flight)+'ms',fill:'freeze'},g);}

  if(markers.some(z=>z.kind==='rush')&&!e.strikeIndex){const g=node('g',{class:'f132-rush',opacity:0});const ux=dx/(len||1),uy=dy/(len||1);for(let k=-1;k<=1;k++){const X=s.x-uy*k*5,Y=s.y+ux*k*5;node('path',{d:`M${X-ux*22} ${Y-uy*22} L${X+ux*3} ${Y+uy*3}`,fill:'none',stroke:color,'stroke-width':k?1.8:3,'stroke-linecap':'round'},g);}node('animate',{attributeName:'opacity',values:'0;.9;0',dur:Math.max(60,flight)+'ms',fill:'freeze'},g);}
  if(markers.some(z=>z.kind==='triangle')){const g=node('g',{class:'f132-empower',transform:`translate(${s.x} ${s.y})`,opacity:0});node('polygon',{points:`0,${-s.r*1.35} ${s.r*1.17},${s.r*.68} ${-s.r*1.17},${s.r*.68}`,fill:'none',stroke:'#ffba78','stroke-width':2.4,'stroke-linejoin':'round'},g);node('animate',{attributeName:'opacity',values:'0;.85;0',dur:Math.max(60,flight)+'ms',fill:'freeze'},g);}

  function liquidSplash(origin,targets,at){
   if(!targets.length)return;
   const life=Math.max(dense?(opts&&opts.flight<=60?95:130):190,ms-at),r=origin.r,burst=node('g',{class:'f1031-liquid-splash','data-splash-targets':targets.length,transform:`translate(${origin.x} ${origin.y})`,opacity:0});
   node('animate',{attributeName:'opacity',values:'0;1;.88;0',keyTimes:'0;.12;.45;1',begin:at+'ms',dur:life+'ms',fill:'freeze'},burst);
   const puddle=node('g',{},burst);const lobes=Array.from({length:dense?16:32},(_,i)=>{const a=i*Math.PI/(dense?8:16),R=r*(i%4===0?1.25:i%2===0?.92:.70);return `${Math.cos(a)*R} ${Math.sin(a)*R*.68}`}).join(' L');
   node('path',{d:'M'+lobes+' Z',fill:color,stroke:'#fff4e5','stroke-width':1.2,'stroke-linejoin':'round','fill-opacity':.52},puddle);
   node('animateTransform',{attributeName:'transform',type:'scale',values:'.25;1.55;2.0',keyTimes:'0;.42;1',begin:at+'ms',dur:life+'ms',fill:'freeze'},puddle);
   for(let i=0;i<(dense?2:multi?4:6);i++){const a=i*Math.PI/3,dx=Math.cos(a),dy=Math.sin(a),g=node('g',{},burst),size=r*(.13+(i%3)*.025);node('path',{d:`M0 ${-size*2.4} Q${size*1.2} ${-size*.1} ${size} ${size*.65} A${size} ${size} 0 1 1 ${-size} ${size*.65} Q${-size*1.2} ${-size*.1} 0 ${-size*2.4}Z`,fill:color,stroke:'#fff4e5','stroke-width':.65},g);node('animateMotion',{path:`M${dx*r*.3} ${dy*r*.3} Q${dx*r*1.65} ${dy*r*1.65-r*.85} ${dx*r*2.1} ${dy*r*2.1}`,begin:at+'ms',dur:life+'ms',fill:'freeze',rotate:'auto'},g);}
   for(const pt of targets){const dx=pt.x-origin.x,dy=pt.y-origin.y,d=Math.hypot(dx,dy)||1,px=-dy/d,py=dx/d;for(let j=0;j<=0;j++){const g=node('g',{},burst),sz=r*(j===0?.22:.13);node('ellipse',{rx:sz*1.65,ry:sz,fill:color,stroke:'#fff4e5','stroke-width':.7},g);node('animateMotion',{path:`M0 0 Q${dx*.48+px*j*r} ${dy*.48+py*j*r-r*.65} ${dx+px*j*r*.35} ${dy+py*j*r*.35}`,begin:at+'ms',dur:Math.round(life*.68)+'ms',fill:'freeze',rotate:'auto'},g);}}
  }
  const hitTargets=new Set(),liquidTargets=[],ordinary=new Set();let last=t,chainIndex=0;
  const chainMarks=(e.shapeFX||[]).filter(z=>z.kind==='chain'),chainCount=chainMarks.length;
  for(const x of e.extra||[]){if(x.id===e.to||!(x.damage>0||x.killed||x.shapeCollateral))continue;const dest=tile(x.id);if(!dest)continue;hitTargets.add(x.id);const pt=point(dest),chain=x.shapeCollateral&&chainMarks.some(z=>z.to===x.id),bounce=x.shapeCollateral&&(e.shapeFX||[]).some(z=>z.kind==='ricochet'&&z.to===x.id);
   if(chain){const span=Math.max(20,(ms-flight)*.80),start=flight+chainIndex*span/Math.max(1,chainCount),dur=Math.max(12,span/Math.max(1,chainCount)),ddx=pt.x-last.x,ddy=pt.y-last.y,L=Math.hypot(ddx,ddy)||1,px=-ddy/L,py=ddx/L;let route=`M${last.x} ${last.y}`;for(let k=1;k<6;k++){const a=k/6,z=(k%2?1:-1)*Math.min(8,L*.15);route+=` L${last.x+ddx*a+px*z} ${last.y+ddy*a+py*z}`;}route+=` L${pt.x} ${pt.y}`;const arc=node('path',{d:route,fill:'none',stroke:color,'stroke-width':3.3,'stroke-linecap':'round',opacity:0,class:'f131-chain-arc'});node('animate',{attributeName:'opacity',values:'0;1;.7;0',begin:start+'ms',dur:Math.max(50,dur+45)+'ms',fill:'freeze'},arc);travel(last,pt,7,'chain',start,dur,1.10);contact(pt,x.damage,'splash',start+dur);last=pt;chainIndex++;}
   else if(bounce){const dur=Math.max(15,(ms-flight)*.65);travel(t,pt,9,'ricochet',flight,dur,1.20);contact(pt,x.damage,'splash',flight+dur);}
   else if(!ordinary.has(x.id)){ordinary.add(x.id);liquidTargets.push(pt);contact(pt,x.damage,'splash',flight);}
  }
  if((e.shapeFX||[]).some(z=>z.kind==='execute131')){const g=node('g',{class:'f131-execute',transform:`translate(${t.x} ${t.y})`,opacity:0});node('path',{d:'M-17 -17 L17 17 M17 -17 L-17 17',fill:'none',stroke:'#fff0b8','stroke-width':3.5,'stroke-linecap':'round'},g);node('animate',{attributeName:'opacity',values:'0;1;0',begin:flight+'ms',dur:Math.max(60,ms-flight)+'ms',fill:'freeze'},g);}
  if(markers.some(z=>z.kind==='vamp')){const at=flight,life=Math.max(40,ms-at),g=node('g',{class:'f132-vamp-return',opacity:0});const d=`M${t.x} ${t.y} Q${(s.x+t.x)/2+dy*.12} ${(s.y+t.y)/2-dx*.12} ${s.x} ${s.y}`;node('path',{d,fill:'none',stroke:'#e78eb5','stroke-width':2,'stroke-dasharray':'4 5','stroke-linecap':'round'},g);const drop=node('circle',{r:3,fill:'#ffbbd5',stroke:'#fff','stroke-width':.6},g);node('animateMotion',{path:d,begin:at+'ms',dur:life+'ms',fill:'freeze'},drop);node('animate',{attributeName:'opacity',values:'0;.85;.65;0',begin:at+'ms',dur:life+'ms',fill:'freeze'},g);}
  liquidSplash(t,liquidTargets,flight);
  svg.dataset.splash=String(hitTargets.size);
  layer.append(svg);
  const art=a.querySelector('svg');if(art&&(!multi||!e.strikeIndex)){const travel=Math.min(p.off?3:1.5,len*.12);art.style.setProperty('--f13-x',dx/len*travel+'px');art.style.setProperty('--f13-y',dy/len*travel+'px');art.style.setProperty('--f13-ms',ms+'ms');art.classList.add(p.off?'f13-thrust':'f13-brace');}
  const marker=Symbol();if(art)art.b108Marker=marker;const splashLife=dense?(opts&&opts.flight<=60?95:130):190;let timer;const dispose=()=>{clearTimeout(timer);svg.remove();delete svg.f844Dispose;if(art?.b108Marker===marker)art.classList.remove('f13-thrust','f13-brace');};svg.f844Dispose=dispose;timer=setTimeout(dispose,Math.max(ms,liquidTargets.length?flight+splashLife:0)+25);
 }
 f78BattleFX=function(el,e,delay){const r=before.apply(this,arguments);draw(el,e,delay);return r;};
 window.FormationsAttackPolish=Object.freeze({profile,draw});
})();
