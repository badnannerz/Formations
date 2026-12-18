# Evolution economy and coordinated team experiments

Development-only tests; production web assets, saves and ROOTED unchanged.

## Previous baseline
Six seeds per policy, normal 3s/100HP/4-seat Arena. Corrected run: https://github.com/badnannerz/Formations/actions/runs/50334140868. Normal 2/6, fixed platinum circle 1/6, adaptive platinum rush 5/6. All rushes reached platinum on rounds 11,7,10,10,9,8. CPU recruitment took 175.053s, battle resolution 4.232s across 18 games; 1,278,082 formation evaluations, 814,469 power evaluations, 2,018,597 fusion previews. Nested timing overlaps. Longest measured CPU generator step 1082.4ms. Headless instrumented timings, not device measurements.

## Solo platinum vs three same-color same-shape recruits
https://github.com/badnannerz/Formations/actions/runs/50336043338
5,040 Lab battles, ten standard shapes, red/blue/yellow, six seeds and swapped sides. Cross comparison: platinum circle won 1080/1080 vs normal trios and 120/1080 vs gold trios; platinum star won 1080/1080 vs normal trios and 1045/1080 vs gold trios. Same shape and same color mirror platinum vs gold trio: 348/360 platinum wins. No draws. This is not an Arena economy test.

## Crafted gold counters
https://github.com/badnannerz/Formations/actions/runs/50336704260
Generated 18,495 ordered trios, screened 365 in combat, retested 30 finalists. All gold Orange 4-7-10, Orange/Casal/Green 4-7-10, Orange/Umbral/Green 6-8-10 each won 36/36 vs solo red/blue/yellow platinum stars. The selection is heuristic, not exhaustive; opponent colors and arrangements limited. Acquisition cost/time not assessed.

## Tier-gated Arena CPU prototype
https://github.com/badnannerz/Formations/actions/runs/50336355265
Gold fusion tier 2, gold modification tier 3, platinum fusion tier 3 or 4, platinum modification tier 5. Individual merge/add/trim/split restricted; team flip unaffected. Six seeds per policy under each ruleset (all contestants share restrictions). Normal adaptive CPU 2/6 with either gate. Platinum-focused CPU 5/6 at tier 3 and 6/6 at tier 4, acquired platinum in all games, mean round 9.33 or 10.17. Existing planner resumes after rush and attempts anchor crafting. Tier boundary tests for fusion/add/merge passed. Manual UI, saved state, Speed/Journey and live multiplayer have not been changed or tested for these new rules. Gates alone did not make rush less dominant in this small sample. No production balance change.

## Higher-price experiment
https://github.com/badnannerz/Formations/actions/runs/50336947765
Experimental tier 4 platinum gate plus gold trim/add 3/5, platinum trim/add 5/9, gold+normal merge fee 4, gold+gold 3, platinum+normal 8, platinum+gold 7, platinum+platinum 6. Shape+color adds 2 for evolved merges. Normal prices and split fees unchanged. Test-only. Compare with identical seeds above; no results assumed until workflow completes.

Completed pricing result: normal adaptive CPU 3/6 Arena victories, platinum-rushing CPU 5/6, compared with 2/6 and 6/6 using tier 4 gates and original prices. Both policies faced three normal CPU opponents under the same rules. All six rushes reached platinum; mean acquisition round 10.17 (unchanged from gate-only sample). All 12 boundary checks passed in both jobs. Small paired-seed sample; not a direct head-to-head or conclusive parity result. No production changes.
