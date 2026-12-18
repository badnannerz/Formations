# Unified armor balance report

## Controlled comparison
Run: https://github.com/badnannerz/Formations/actions/runs/50358509272
20 jobs, 48,504 actual engine battles. Baseline v0.5 and migrated v0.6 candidate, fixed seeds and swapped sides.
Same-shape tests use identical primary-color armies, all ten shapes and both orientations, all evolutions in 3s and gold in 5s/7s. Color tests use monochrome circles, pentagons, octagons and mixed even shapes. These are deliberately controlled, not representative of shop feasibility, drafting, or mixed-color support synergies.

### Key results
- Gold 3s same-shape win rates (old -> unified): Star 98.2 -> 98.2; Octagon 90.4 -> 90.4; Square 50.9 -> 57.9; Hexagon 53.1 -> 57.5; Pentagon 58.3 -> 48.7; Triangle 14.9 -> 15.4; Circle 3.5 -> 3.5.
- Solo platinum vs three same-shape primary golds (1620 battles per engine): Circle 11.1 -> 11.1; Pentagon 84.3 -> 83.1; Star 96.9 -> 96.1.
- Gold 3s monochrome color scores: Blue 11.0 -> 11.0; Red 44.9 -> 42.0; Yellow 26.5 -> 28.3; Orange 35.1 -> 36.3; Purple 65.8 -> 69.0; Green 63.1 -> 64.3.
- Gold 5s monochrome: Blue 24.4 -> 23.5; Red 48.8 -> 48.8; Yellow 28.3 -> 30.1; Orange 22.9 -> 24.4; Purple 64.6 -> 61.6; Green 62.8 -> 65.8.
- Support replacement in monochrome team: 3s White edge 85.4%, center 65.6%; Black edge 88.5%, center 84.4%; Casal edge 84.4%, center 87.5%. 5s White edge 67.7%, center 34.4%; Black edge 63.5%, center 41.7%; Casal edge 88.5%, center 77.1%. Brown's monochrome results are not a sound reason to buff its actual mixed-color power.
- Eight-player 3s CPU Arena runs still favor platinum. 5s and 7s each had a winner without platinum under unified armor (two seeds, not enough for inference).
- Preserve high-corner evolution scaling, armor/penetration and platinum base stats pending mixed-team tests.

## Targeted experiment
Run: https://github.com/badnannerz/Formations/actions/runs/50359062525
Control versus moderate (Blue direct +25%, Orange direct +5%, Purple damage -4%, extra Triangle neighbor aura +5 percentage points) and strong (+50%, +10%, -8%, +10pp). Temporary runtime experiments, not production tuning. Includes primary/secondary pairwise comparisons across Normal/Gold/Platinum, mixed support replacement and Triangle substitution across 3s/5s/7s.

## Targeted results and selected tuning
Control, moderate and strong: 9 jobs x 3,552 battles = 31,968. Selective: 3 jobs x 3,552 = 10,656. All completed.
Selective run: https://github.com/badnannerz/Formations/actions/runs/50359451357
Selected values: Blue direct unchanged Normal, +15% Gold, +40% Platinum; Yellow direct per hit +15% Normal and Gold, unchanged Platinum; Orange +10% direct per hit all evolutions; Purple -6% direct/splash; Triangle neighbor aura +5 percentage points (separate cap .20, original cap .40). No HP, armor, pen, or base evolution adjustments.
Gold results among each color's own group (primaries or secondaries):
| Color | 3s control -> selective | 5s | 7s |
|---|---:|---:|---:|
| Red | 80.2 -> 64.6 | 69.8 -> 52.1 | 45.8 -> 43.8 |
| Blue | 46.9 -> 40.6 | 50.0 -> 56.3 | 65.6 -> 64.6 |
| Yellow | 22.9 -> 44.8 | 30.2 -> 41.7 | 38.5 -> 41.7 |
| Green | 56.3 -> 53.1 | 65.6 -> 62.5 | 70.8 -> 69.8 |
| Purple | 67.7 -> 55.2 | 58.3 -> 43.8 | 60.4 -> 43.8 |
| Orange | 26.0 -> 41.7 | 26.0 -> 43.8 | 18.8 -> 36.5 |
Blue remains format-sensitive; 7s Green and Normal Blue remain strong. Do not infer overall Arena win rates. Same-color group comparisons do not represent mixed support teams or shop costs. Casal wins roughly 90–98% of matched mixed-team replacement tests and needs separate investigation. Brown mixed-team results warrant no change. Selection is a provisional candidate, not a published balance release.
