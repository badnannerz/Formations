// Architect Arc design helper. Not an active Architect power until the roster is installed.
(()=>{
'use strict';
function eligible(tier,flipped=false){
 if(!Number.isInteger(tier)||tier<3||tier>6)return [];
 const weights=F112_SHAPE_WEIGHTS[tier];
 return P261_ARC.filter(d=>!!d[7]===!!flipped&&weights[d[3]-1]>0);
}
function preview(tier,flipped=false){return eligible(tier,flipped).map(d=>({key:d[0],name:d[1],color:d[2],corners:d[3],companions:[d[4],d[5]],flipped:!!d[7],description:d[6]}));}
window.FormationsArcDiscovery={eligible:preview,cost:5,minTier:3};
})();
