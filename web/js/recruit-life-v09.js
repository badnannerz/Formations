/* Presentation only: motion identity for living geometric recruits.
 * Keep the original SVG silhouette, badges, text, fills, IDs and combat art.
 * No timers, game-state changes, new assets or event handlers. */
(()=>{
 const before=f77Shape;
 const moods=['','breathe','float','lean','brace','step','sway','flick','settle','pivot','shimmer'];
 f77Shape=function(u,combat=false){
  const art=before(u,combat);
  if(combat||!u)return art;
  const c=p241Corner(u),m=moods[c];
  if(!m)return art;
  const phase=Math.abs(Number(u.id)||0)%5|0;
  return art.replace('aria-hidden="true"', 'aria-hidden="true" data-f09-life="'+m+'" data-f09-flip="'+(p245Flip(u)?1:0)+'" data-f09-phase="'+phase+'"');
 };
 window.FormationsRecruitLife=Object.freeze({version:1,moods:Object.freeze(moods.slice(1))});
})();
