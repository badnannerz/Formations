# Evolution economy balance (v0.6 candidate)

## Experiment
27 completed CPU Arenas (21 control / Gold-discount / tier6 games, 6 large-jump games), four players, 100 HP, Architects disabled to isolate economy. Fixed seeds with one dedicated rush, two formation and one counter CPU. Same seeds across variants, but shops and battle randomness diverge after different actions. Small samples; not human balance or population win rates. Cumulative spending includes the whole army and all recruitment actions, not only the anchor.

| Variant | 3s rush wins | 5s rush wins |
|---|---:|---:|
| Control | 4/6 | 0/3 |
| Gold modification discount 1g | 3/6 | 0/3 |
| Tier 6 Platinum crafting | 2/3 | not tested |
| Large Platinum shape surcharge | 3/6 | not tested |

Control 3s rush first Platinum rounds: 10,13,9,13,11,12. Complex Platinum rounds: 15,20,13,15,19,14; cumulative spent: 111,151,90,98,147,88. Complex defined as shape >=4 and non-primary/non-rainbow color. Large-jump first Platinum rounds unchanged; complex rounds: 15,20,19,17,19,16; spend: 111,151,147,119,148,108. Mean delay +1.67 rounds; mean cumulative spending +16.5g. Rush win count fell by one. Selected as a provisional targeted rule, not conclusive balance proof.

## Authoritative price audit
At T5, Circle + 9-corner normal shop donor: Normal 4g, Gold 7g, Platinum 11g same color; shape+color 5/9/13g. Donor already owned excludes 3g purchase price. Shop-only normal shape+color fee 2g before buying. No claim these examples guarantee shop availability. Tier5 income cap 11g, Tier6 13g; selling can increase available gold.
Selected surcharge on Platinum shape and shape+color merges: +0 for donor 1–3 corners, +1 for 4–6, +2 for 7–9. A 10-corner donor cannot form a valid shape merge. No changes to normal/Gold, pure color merges, add/trim, split, fusion timing or Architect prices. T5 remains the unlock. New Arena rules only; existing non-v0.6 saves unchanged. Large combined shop merge can cost 15g, so requires sale proceeds or buying donor separately in an earlier round.

## Runs
- Initial: https://github.com/badnannerz/Formations/actions/runs/50362044688
- Fresh seeds: https://github.com/badnannerz/Formations/actions/runs/50362352451
- Price audit: https://github.com/badnannerz/Formations/actions/runs/50362515353
- Large-jump: https://github.com/badnannerz/Formations/actions/runs/50362679428
