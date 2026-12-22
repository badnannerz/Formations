# Journey curriculum audit — v0.15.26

Baseline: v0.15.25 at 2b316bdb8c08b87c8fa1700ff499bc4fa81f8337. Read the effective encounter definitions *after* historical patches, the current engine, Arena presets, released Architect roster, crafting, evolution, collection and training guides. This is a curriculum audit, not a new combat balance pass.

## Findings and changes

- The old story had 71 encounters (41 main / 30 side), 213 possible stars, all eight champion prerequisite paths intact, and valid target sizes and objective handlers. Geometry was already well aligned: Resonance, Amplification, Dispersal, Convergence and five-shape pyramids. No new 7s; legacy saves remain supported.
- Legacy Journey did not opt into current Arena evolution pricing or tier gating. New encounters use the current marked economy. Royal Edgework now has 12g for Gold Add (5g), Platinum Trim (5g), and 2g mastery. Ordinary Gold fusion T2 / Platinum T4; modification T3/T5. Architects Gold T3 / Platinum T5. The normal story retains curated caps, tools and fixed opponents where intentionally limited.
- The split lesson incorrectly said primaries never split. Current even-corner primary and pure White/Black recruits can split once per lineage; primary Moons and Rainbow cannot. Composite decomposition retains one evolved half. Rainbow fusion does not require adjacency. The chapter now explains that and the Refraction exception.
- Tertiary specialization had been overwritten by an Architect lesson. Added Six Hues workshop (six formulas, three required constructions), Inherited Flame (secondary Arcane survives tertiary promotion), and a full 3s Tertiary Arena.
- Support is a distinct pool without secondary/tertiary recruits. Added Three Roots, One Guard using the actual Red+Blue+Yellow Brown recipe, plus a full 5s Support Arena. Updated White/Black/Brown, hybrid vulnerabilities, Hexagon, Octagon, taunt, thorns, Chain Lightning and Ninja Star lessons. No blanket base retaliation or same-color combat bonus. Arcane lessons distinguish crew relationships and Formation Book discovery from Expedition-only scroll locking.
- Late Journey previously used legacy Ray, Quadrant, Congruence, Eclipse, Horizon, Secant and Section. Replaced those lessons with Dispersion, Quadrature, Amplitude, Phi, Apex, Reflection, Radius, retaining encounter IDs. Added Compass and Refraction. Existing Intersection, Prism, Tessellation, Gradient, Arc, Vector and Parity are retained. All sixteen released Architects now have a dedicated lesson; new Journey drafts use the released roster. Full Architect challenges use the actual 5-tier color pool; the final eight-player draft offers two families per seat. The six-player Gilded tournament is now four-player to match the main Arena sizes.
- Added optional full Wild Arena with all 22 colors, Architects, fusion and Arcane; guidance notes custom color pools and settings in normal Arena. The initial complete Arena teaches refresh, hold, freeze, scouting, recruit costs and income. T3 encounter teaches Gray Shield/taunt. Mode bridge guidance now points late chapters to Architects rather than Wild, unless Wild is the actual authored match.
- Updated the all-stars milestone to reflect 79 encounters (41 main / 38 side, 237 stars); 168-star achievement preserved. New Game+ inherits the revised lessons while respecting Architect T5. No change to existing earned stars or world unlocks; snapshot old definitions for in-progress v3 checkpoints, including changed puzzles and former six-player arena. New starts use curriculum version 4. No generic Flip; Parity is specifically an Architect.
- Expeditions and Kingdoms are separate adventure modes. Do not force their run-specific scroll, patrol or castle rules into the shared Arena Journey. Analysis Tools, multiplayer rooms and settings are available through their own screens; the Wild optional lesson points players toward Formation Book and Analysis Tools.

## New optional encounters

| ID | Purpose |
|---|---|
| 2-tertiary-alchemy | Six Hues: real secondary + constituent primary color-only formulas |
| 2-tertiary-arcane | Inherited Flame: Greater Arcane retention after tertiary promotion |
| 2-tertiary-arena | Full standard Tertiary 3s match |
| 5-brown-trio | Support Arena direct Brown recipe |
| 5-support-arena | Full Support 5s match |
| 8-compass | Guaranteed chosen shape, not color |
| 8-refraction | Two Normal Rainbows of any shape + normal donor → Gold Rainbow |
| 8-wild-arena | Full Wild custom-pool concepts |

## Validation and limitations

Static audit traverses all 79 stages and prerequisites, checks all 237 goal handlers, available color groups, target sizes, current released Architect roster and frozen version-3 definitions. Actual browser preflight initializes every regular encounter and exercises authored workshops, Gray Shield, tertiary inheritance, Refraction and Architect powers. The CI run is the authoritative outcome for browser checks. Not a full 79-battle win-rate or three-star difficulty rebalance; targeted playtesting of the revised lessons remains worthwhile. The prior game's established mechanics remain authoritative, not the text of old guides.
