import json,sys,glob,statistics as st
from collections import defaultdict
files=glob.glob(sys.argv[1]+'/**/architect-balance-*.json',recursive=True)
games=[g for p in files for g in json.load(open(p))]
assert len({(g['size'],g['k'],g['mode']) for g in games})==len(games),'duplicate tournaments'
print('tournaments',len(games),'completed',sum(g['completed'] for g in games))
groups=defaultdict(list)
for g in games:
 if not g['completed']: continue
 for p in g['players']:groups[(g['mode'],g['size'],p['id'])].append(p)
rows=[]
for (mode,size,aid),ps in sorted(groups.items()):
 def avg(k):
  a=[p[k] for p in ps if p[k] is not None];return round(st.mean(a),2) if a else None
 row=dict(mode=mode,size=size,architect=aid,games=len(ps),win_rate=avg('win'),placement=avg('placement'),gold=avg('spent'),uses=avg('uses'),rounds=avg('rounds'),first_gold=avg('firstGold'),first_platinum=avg('firstPlat'),platinum_rate=round(sum(p['firstPlat'] is not None for p in ps)/len(ps),3),power=avg('power'),activation_rate=round(sum(p['uses'] for p in ps)/max(1,sum(p['rounds'] for p in ps)),3),battle_win_rate=round(sum(p['battleWins'] for p in ps)/max(1,sum(p['battles'] for p in ps)),3))
 rows.append(row)
 print(json.dumps(row))
json.dump({'tournaments':len(games),'completed':sum(g['completed'] for g in games),'rows':rows},open('architect-balance-summary.json','w'),indent=2)
