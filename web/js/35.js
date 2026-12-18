
// Pure personal hybrids. Casal collects fractional native powers, not ally stats or recursively copied powers.
const R358_COPY=[0,.20,.25,.30];
function r358Active(u){return u?.co===21&&!P238_SPEED&&!u.speedMode&&p260Live(u)}
function r358Donors(u,b=u.f148Team||[]){return r358Active(u)?(b||[]).filter(x=>x!==u&&x.co!==21&&x.co!==10&&p260Live(x)):[]}
function r358Native(x){return {...x,p261Arcs:[],perks:{},tribe:{},f148Team:[],p264VenomPen:0,p264ChainPen:0,p265RicochetPen:0,p267DirectPen:0,p268Pen:0}}
function r358Sum(u,b,fn){return (R358_COPY[u.lv]||.20)*r358Donors(u,b).reduce((s,x)=>s+Math.max(0,Number(fn(r358Native(x)))||0),0)}
const r358CopyBefore=p262Copy;
p262Copy=function(u,b,fn){if(!r358Active(u))return r358CopyBefore(u,b,fn);return Math.min(.75,r358Sum(u,b,fn))};
const r358EchoBefore=p260Casal;
p260Casal=function(u,b){if(!r358Active(u))return r358EchoBefore(u,b);const ds=r358Donors(u,b);return {red:Math.min(r359Cap(u,b,.9,2.2),r358Sum(u,b,x=>Math.max(0,f110Role(x).hit[x.co]-.8))),extra:Math.min(r359Cap(u,b,1.1,2.4),r358Sum(u,b,x=>f110Role(x).hit[x.co]*Math.max(0,f110Role(x).count[x.co]-1))),splash:Math.min(.85,r358Sum(u,b,x=>f110Role(x).splash[x.co]*f110Role(x).count[x.co])),heal:0,counter:Math.min(.7,r358Sum(u,b,x=>Math.max(0,f110Role(x).counter-1)+(x.co===20?.35:0))),names:ds.map(x=>F77_CO[x.co])}};
const r358BorrowBefore=f104Borrow;
f104Borrow=function(u,b){if(!r358Active(u))return r358BorrowBefore(u,b);const base=p260BorrowBase(u,b),x=p260Casal(u,b);return {...base,red:base.red+x.red,extra:base.extra+x.extra,splash:base.splash+x.splash,counter:base.counter+x.counter,heal:0,names:[...new Set([...base.names,...x.names])]}};
const r358PersonalBefore=r352Personal;
r352Personal=function(u,c,b){if(!r358Active(u))return r358PersonalBefore(u,c,b);return Math.min(.60,r358Sum(u,b,x=>r352Native(x,c)))};
const r358LinkBefore=r357Link;
r357Link=function(u,c,guard=false){if(!r358Active(u))return r358LinkBefore(u,c,guard);return 0}; // retire donor relay, including extra personal multiplier
// Copy personal shape effects; own shape and normal incoming auras still function.
const r358Damage=p241Damage,r358Guard=p241Guard,r358Vamp=p241Vamp,r358Ret=p241Retaliation,r358Pen=p242Pen,r358Res=p242Resistance,r358Extra=p241Extra,r358Collateral=p241Collateral;
p241Damage=function(u,b){return r358Damage(u,b)+(r358Active(u)?Math.min(.55,r358Sum(u,b,x=>r358Damage(x,[])+(p245Native(x)&&p241Corner(x)===3?p241Tier(x,[.10,.15,.20]):0))):0)};
p241Guard=function(u){const v=r358Guard(u);return r358Active(u)?Math.min(.75,v+Math.min(.35,r358Sum(u,undefined,x=>r358Guard(x)))):v};
p241Vamp=function(u,b){const v=r358Vamp(u,b);return r358Active(u)?Math.min(.40,v+r358Sum(u,b,x=>r358Vamp(x,[]))):v};
p241Retaliation=function(b,u){const v=r358Ret(b,u);return r358Active(u)?Math.min(1,v+r358Sum(u,b,x=>r358Ret([],x))):v};
p242Pen=function(u,type=p242Native(u)){const v=r358Pen(u,type);return r358Active(u)?Math.min(.85,v+Math.min(.35,r358Sum(u,undefined,x=>r358Pen(x,type)))):v};
p242Resistance=function(u,type){const v=r358Res(u,type);return v+(r358Active(u)?Math.min(45,r358Sum(u,undefined,x=>r358Res(x,type))):0)};
p241Extra=function(u,b,n){const v=r358Extra(u,b,n);if(!r358Active(u))return v;const budget=Math.min(1.2*n,r358Sum(u,b,x=>{const d=r358Extra(x,[],n);return d.own*d.ownRate}));if(!budget)return v;const add=Math.ceil(budget),own=v.own+add;return {...v,own,ownRate:(v.own*v.ownRate+budget)/own,count:v.count+add}};
p241Collateral=function(u,v,e){const out=r358Collateral(u,v,e);if(!r358Active(u))return out;const m=new Map();for(const x of r358Donors(u)){for(const [target,r] of r358Collateral(r358Native(x),v,e))m.set(target,(m.get(target)||0)+r*r359Rate(u,x))}for(const [target,r] of m)if(r>0)out.push([target,Math.min(.55,r)]);return out};
// Initial HP and armor use the actual formation roster before f148Team is assigned.
const r358Health=p241Health,r358Armor=p241Armor;
p241Health=function(u,b){return r358Health(u,b)+(r358Active(u)?Math.min(.30,r358Sum(u,b,x=>r358Health(x,[]))):0)};
p241Armor=function(u,b){return Math.min(.65,r358Armor(u,b)+(r358Active(u)?Math.min(.25,r358Sum(u,b,x=>r358Armor(x,[])+(p245Native(x)&&p241Corner(x)===2?p241Tier(x,[.10,.15,.20]):0))):0))};

