// Revised GO 5/6: ladder ability sharing and positional shape auras.
(()=>{
const up='Ascending Dispersal: the rightmost high-corner commander shares 30% in 3s or 18% in 5s of its native shape ability with each living follower.';
const down='Descending Convergence: the rightmost low-corner commander receives 30% in 3s or 18% in 5s of each living follower’s native shape ability.';
const common=' Full unflipped 3s/5s; a 5-slot team can also use one contiguous 3- or 4-piece ladder (30% or 20% per living link). Step size does not change sharing. Original shape abilities remain. Borrowed powers use donor evolution and cannot be copied again by ladder sharing. Auras originate from the recipient at fractional strength. Opening health is permanent; active powers cease when the donor falls. Taunt and base stats are not copied. Other incomplete patterns, legacy 7s, Speed and flipped ladders retain legacy tactics.';
const pyramid='Pyramid Dispersal (5s): the high center shares 18% of its native ability with each living follower; inverted low center receives 18% of each other living recruit’s native ability. Side ladders do not stack separate shape rewards.';
const text=g=>(g.name==='Pyramid'?pyramid:g.name.startsWith('Ascending')?up:down)+common;
const match=g=>['Ascending corner ladder','Descending corner ladder','Pyramid'].includes(g?.name)&&[3,5].includes(g.ix.length);
const oldReason=f139Reason;f139Reason=function(g,b,c){if(match(g)&&g.ix.length===b.length&&hfLadderEligible(b,b.length))return text(g)+' Commander: '+p245Name(b[g.name==='Pyramid'?2:b.length-1])+'. Starting bonuses per recruit: +'+f104Num(g.bonus.a)+' ATK, +'+f104Num(g.bonus.h)+' HP, +'+f104Num(g.bonus.armor)+' shield.';return oldReason(g,b,c);};
const oldBenefit=r330Benefit;r330Benefit=function(g,e){return match(g)?text(g):oldBenefit(g,e);};
const oldGuide=f171Shapes;f171Shapes=function(){return oldGuide()+f171Card('Ladder commanders · experimental GO 5/6','<p>'+up+'</p><p>'+down+common+'</p><p>'+pyramid+'</p><p>Shape auras: outside sources provide 100% to the closest ally and 50% to the second ally. Inside sources keep their normal adjacent strength. The positions do not shift when recruits die.</p>');};
})();
