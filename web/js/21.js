
(()=>{
 if(document.documentElement.dataset.ruleset!=='pure')return;
 const panel=document.getElementById('panel'), seen=new WeakSet(), queue=[];let current=null, dialog=null;
 const valid=item=>!document.getElementById('overlay').hidden&&(item.session?f77===item.session&&f77.g?.phase==='recruit'&&!!panel.querySelector('.j294-match'):item.root?.isConnected);
 function advance(){if(dialog){dialog.remove();dialog=null;}current=null;while(queue.length){const next=queue.shift();if(!valid(next))continue;current=next;dialog=document.createElement('dialog');dialog.className='r337-briefing';dialog.setAttribute('aria-labelledby','r337-heading');dialog.style.setProperty('--jc',next.color||'#83f97c');dialog.innerHTML='<header><small>FORMATION JOURNEY</small><h2 id="r337-heading"></h2></header><div class="r337-content"></div><footer><button type="button" class="r337-next" autofocus>Continue ›</button></footer>';dialog.querySelector('h2').textContent=next.title;const content=dialog.querySelector('.r337-content');if(typeof next.body==='string')content.innerHTML=next.body;else content.append(next.body);const go=()=>{next.done?.();advance()};dialog.querySelector('.r337-next').onclick=go;dialog.addEventListener('cancel',e=>{e.preventDefault();go()});dialog.addEventListener('keydown',e=>e.stopPropagation());document.body.append(dialog);dialog.showModal();return;}}
 function add(item){queue.push(item);if(!current)advance();}
 window.r337Narrate=(root,key,body,done)=>{const session=root.classList.contains('j294-match')?f77:null;add({root,session,title:'Sunny',body,done,color:root.style.getPropertyValue('--jc')});};
 const previous=f77Render;f77Render=function(){previous();const root=panel.querySelector('.j294-match');if(!root||!f77||f77.g?.phase!=='recruit')return;const d=f77,color=root.style.getPropertyValue('--jc');const label=root.querySelector('.j294-matchlabel'),lesson=root.querySelector('.j295-lesson'),stars=root.querySelector('.j304-objectives'),target=root.querySelector('.j298-puzzle');if(!lesson&&!stars&&!target)return;
  const title=label?.textContent||'Stage objective';label?.remove();lesson?.remove();stars?.remove();target?.remove();
  const pages=()=>{const out=[];if(lesson)out.push({title:'Stage objective',body:lesson.cloneNode(true)});if(stars)out.push({title:'Star challenges',body:stars.cloneNode(true)});if(target){const node=target.cloneNode(true),reset=node.querySelector('#j298-reset');if(reset)reset.onclick=()=>{const old=target.querySelector('#j298-reset');queue.length=0;advance();old?.click();};out.push({title:'Target army',body:node});}return out.map(x=>({...x,root,session:d,color}));};
  const show=()=>{const items=pages();for(const item of items)add(item)};
  const top=panel.querySelector(':scope > .top');if(top&&!top.querySelector('.r337-objective')){const btn=document.createElement('button');btn.type='button';btn.className='r337-objective';btn.textContent='★ Objectives';btn.title=title;btn.onclick=show;top.insertBefore(btn,top.querySelector('#j294-save')||top.querySelector('#closeModal'));}
  if(!seen.has(d)){seen.add(d);show();}
 };
 const observer=new MutationObserver(()=>{if(current&&!valid(current))advance()});observer.observe(panel,{childList:true,subtree:true});observer.observe(document.getElementById('overlay'),{attributes:true,attributeFilter:['hidden']});
})();
