"""Local aggregate of voluntarily submitted Formations playtest reports.
Usage: python3 beta/summarize.py reports/*.json
One final report per tester; identical exports are skipped. No network.
"""
import argparse, hashlib, json
from pathlib import Path
def summarize(paths):
    seen=set(); reports=[]; duplicates=0
    for path in paths:
        raw=Path(path).read_bytes()
        if len(raw)>200000: raise ValueError("Report too large")
        x=json.loads(raw)
        if x.get("format")!="formations-playtest" or x.get("schema")!=1 or x.get("version")!="0.10" or x.get("enabled") is not True: raise ValueError("Unsupported or disabled report")
        lessons=x.get("lessons"); r=x.get("retention")
        if not isinstance(lessons,list) or len(lessons)!=11 or not isinstance(r,dict): raise ValueError("Invalid lesson/retention report")
        def cnt(v): return type(v) is int and 0<=v<=100000000
        if not all(isinstance(l,dict) and all(cnt(l.get(k)) for k in ("starts","completions","exits")) for l in lessons): raise ValueError("Invalid lesson counts")
        if not cnt(r.get("observedThroughDay")) or r["observedThroughDay"]>365 or any(type(r.get(k)) is not bool for k in ("day1","day7")): raise ValueError("Invalid retention")
        # Canonical hash for exact duplicate exports, ignoring whitespace.
        digest=hashlib.sha256(json.dumps(x,sort_keys=True,separators=(",",":")).encode()).hexdigest()
        if digest in seen: duplicates+=1;continue
        seen.add(digest);reports.append(x)
    def rate(n,d): return {"numerator":n,"denominator":d,"percent":round(100*n/d,1) if d else None}
    starters=[x for x in reports if any(l["starts"] for l in x["lessons"][:5])]
    out={"reports":len(reports),"duplicate_reports_skipped":duplicates,
         "basic_completion":rate(sum(all(l["completions"]>0 for l in x["lessons"][:5]) for x in starters),len(starters)),
         "lessons":[{"lesson":i+1,"testers_started":sum(x["lessons"][i]["starts"]>0 for x in reports),"testers_completed":sum(x["lessons"][i]["completions"]>0 for x in reports),"exit_events":sum(x["lessons"][i]["exits"] for x in reports)} for i in range(11)]}
    for day in (1,7):
        eligible=[x for x in reports if x["retention"]["observedThroughDay"]>=day]
        out["day"+str(day)]=rate(sum(x["retention"]["day"+str(day)] for x in eligible),len(eligible))
    return out
def self_test():
    from tempfile import TemporaryDirectory
    with TemporaryDirectory() as tmp:
        def report(day,complete):
            return {"format":"formations-playtest","schema":1,"version":"0.10","enabled":True,"lessons":[{"starts":1 if i<5 else 0,"completions":int(complete and i<5),"exits":0} for i in range(11)],"retention":{"observedThroughDay":day,"day1":day>=1,"day7":day>=7}}
        a,b,c=[Path(tmp)/f"{i}.json" for i in range(3)]
        a.write_text(json.dumps(report(7,True)));b.write_text(json.dumps(report(0,False)));c.write_text(a.read_text())
        x=summarize([a,b,c]);assert x["reports"]==2 and x["duplicate_reports_skipped"]==1
        assert x["basic_completion"]["percent"]==50.0 and x["day7"]["denominator"]==1 and x["day1"]["percent"]==100.0
        assert summarize([])["day1"]["percent"] is None
        print("Beta aggregation self-test passed (synthetic fixtures only).")
if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("reports",nargs="*");p.add_argument("--self-test",action="store_true");args=p.parse_args()
    if args.self_test:self_test()
    else:print(json.dumps(summarize(args.reports),indent=2))
