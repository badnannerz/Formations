# Formations: Kingdoms — design bible (GO 1)
Status: experimental proposal, 2026-12-20. Arena baseline v0.13.8.64, commit e7f9f6b6392a8e9941253be3911ebaff68816169. Kingdoms is a distinct single-player adventure. Numbers represent living recruits, never mathematical formation requirements. Nothing here changes Arena or ROOTED.

## Experience pillars
1. Home: a beautiful, recognizable castle that becomes more developed through play. Returning from an expedition is a reward in itself.
2. Expedition: choose how far to venture, which guarded resources to claim and when to retreat.
3. Army: build regiments from existing shapes and colors; form geometry and Arcane combinations, protect key anchors, and endure real casualties.
4. Kingdom: turn captured resources into lasting infrastructure and new recruitment options.
5. Stakes: neutral enemies and rival heroes can wipe out an expedition. A home garrison and stockpile offer a path to rebuild; losing the final owned castle and army is campaign defeat.

## First campaign: Seedling Grove
One handcrafted region, one home castle, one rival castle, one rival hero, neutral shape armies, six resource types, quests and a final rival conquest objective. Start with five army slots (three occupied), a reserve garrison at home, and only a few recruit types. No online multiplayer, procedural campaign generation, multiple player-controlled heroes, or extensive equipment tree for the first slice. Additional kingdoms follow only once this loop is enjoyable.

## Castle — priority and art direction
The town is a scene, not a grid of menu cards. Original painted panoramic woodland landscape, warm light, ancient trees, streams, a path from the gate to the central hall. A low, slightly elevated oblique camera shows facades, roofs and landscape rather than a top-down tactical map. Fixed viewpoint, stable composition, generous empty sky and landscape. The camera and composition must remain identical as individual buildings appear.
- Background: terrain, distant ridges, sky, stream, paths. No buildings baked into the background other than permanent scenery.
- Layers: separate transparent artwork per structure, aligned to a common 1600×900 logical scene; stable ground-contact coordinates, occlusion by trees/foreground. Building stages may replace art at the same anchor. No floating or shifting buildings.
- Lighting/ambient layers: slow water movement, drifting clouds, smoke after relevant building is built, fluttering flags and fireflies. Prefer low-cost CSS/canvas animation, pause when hidden, reduced-motion option.
- Buildings are actual clickable objects, with keyboard focus, name on hover/tap, status and a short description. Unbuilt sites show a subtle outline or a construction-plan marker on demand, not permanent clutter. Use normalized polygon/rectangle hotspots and an accessible text list as fallback.
- Thin resource HUD at top; army strip and garrison/recruit actions at bottom. A tap opens a compact contextual panel. Avoid modal walls and keep scenery visible. On narrow portrait displays, use a fitted or pannable scene and compact bottom drawer, never shrink text into illegibility. Landscape is the primary immersive composition; portrait must remain functional.
- Seedling Grove music on home entry, smooth crossfade to map/battle music. Respect current volume, mute and reduced-motion settings. Use existing licensed game assets where applicable; create original castle imagery, not copies of Heroes III town screens.
- GO 2 should be judged first by visual cohesion and working hotspots, before expanding simulation scope. Prototype can have deterministic prebuilt/unbuilt scene toggles and no campaign persistence.

## Time, movement, and map
Turn-based days, no real-time clocks. Each day grants 12 movement points (initial tuning); roads cost 1 per tile, grass 2, woods/hills 3, water impassable until a later transport feature. End Day explicitly: income accrues once, movement resets, rival takes a turn (when implemented), weekly recruitment on days 8,15,... . No automatic day advancement by opening menus or switching screens. One construction per castle per day; complete immediately for first slice. Fog of war: visible within 3 tiles, explored terrain stays remembered. Objects are interacted with from their tile or an adjacent accessible tile. Never silently march through a hostile army; confirm encounter and show known danger. Defeated neutral guards do not respawn in first campaign. Guarded passages, quest completion and enemy control—not arbitrary resource tolls—gate new regions.

## Resources and acquisition (prototype values, not balanced)
| Resource | Main purpose | Captured site / daily yield |
|---|---|---|
| Gold | recruits, construction | treasury / 250 |
| Wood | early structures | lumber camp / 2 |
| Stone | fortifications | quarry / 2 |
| Ore | advanced structures | mine / 2 |
| Crystal | high-tier dwellings | crystal deposit / 1 |
| Essence | advanced color recruitment | essence spring / 1 |

Starting stock: 1000 gold, 12 wood, 10 stone, 6 ore, 0 crystal, 0 essence. Home Hall contributes 300 gold/day, credited once at End Day. Pickups give immediate one-time resources; captured sites yield from the next daily tick. Captured sites belong to their last controller; rival capture rules added later. Treasure chest choice: gold or hero XP (XP feature GO 7). Marketplace exchanges at a deliberately unfavorable rate, initially 3 common resources for 1 common resource, rare exchange rates to be tuned; no profitable buy/sell cycles. Gold always whole nonnegative integer. Resource spend and recruitment atomic and validated. No debt.

## Building tree (illustrative initial costs)
Resource abbreviations G gold, W wood, S stone, O ore, C crystal, E essence. Castle starts with Hall and Barracks; ten building types total including the two starting buildings.
| Structure | Requires | Cost | Unlock / use |
|---|---|---|---|
| Hall | starting | — | home, 300 G/day |
| Barracks | starting | — | Circle, Moon, Triangle, primary colors |
| Garrison | Barracks | 500 G, 5 W, 4 S | Square, Pentagon |
| Foundry | Garrison | 800 G, 5 S, 5 O | Hexagon, Octagon |
| Storm Tower | Foundry | 1000 G, 4 O, 2 C | Lightning Bolt, Ninja Star |
| Celestial Sanctum | Storm Tower | 1600 G, 5 C, 3 E | Star |
| Chromatic Alchemy | Garrison | 650 G, 4 W, 2 O, 1 E | Secondary color recruitment; no tertiary/support tiers yet |
| Arcane Library | Chromatic Alchemy | 600 G, 4 W, 2 C | visual recipes and discovery journal, not required to activate recipes |
| Marketplace | Hall | 400 G, 4 W | resource trading |
| Castle Walls | Garrison | 700 G, 6 S, 2 O | home garrison defense, implementation GO 9 |

No daily construction lockout on recruitment or transfers. Each dwelling has independent stock per unlocked shape, shared across its available colors so changing color does not multiply weekly growth. Recruits accumulate in stock rather than vanish each week. Primary palette offered initially; secondaries cost extra resources or gold (to tune); no Arena merge/split crafting or evolution for first campaign. Later kingdoms can specialize in distinct palettes without changing base Arena mechanics.

## Numbered army and battle contract
Army stack = {id, shape, color, count}, positive integer count, at most five deployed slots. Garrison separate five-slot roster for initial campaign. Exact shape+color stacks can combine and split by number; no color or shape transformation, no generic mathematical bonus, no Gold/Platinum fusion in MVP. Transfer/merge/split conserve counts; moving between hero and garrison only at owned castle. Full/zero slots reject invalid transfers; zero count removes stack. No recruitment into incompatible occupied slots without explicit rearrangement.

Initial recruitment hypothesis (per shape, per week, per recruit cost in gold):
Circle 12/35; Moon 10/45; Triangle 8/55; Square 7/75; Pentagon 6/90; Hexagon 5/115; Lightning Bolt 4/145; Octagon 4/150; Ninja Star 3/190; Star 2/250. Starting hero 8 red Circles, 5 blue Moons, 4 yellow Triangles. Castle garrison 3 red Circles; stock initialized at weekly growth less starting grants only if explicitly granted from stock (starting army is a free campaign grant, so initial stock is full). These values are hypotheses, not imported Arena balance.

GO 4 must create a mode-scoped combat adapter, not enable old number formations or globally change f86/f77 behavior. Use existing native shape identities, color counters and geometry/Arcane selection where suitable. Treat each regiment as one ability-bearing formation slot; stack size scales base damage and health, not percentage auras or count of formation participants. No extra actions solely from population. Followups, splash, shields and healing use existing semantics adapted to stack HP. Explicitly test high-population versus rare small regiments and avoid permanent stun/heal loops.
- Battle starts with N × per-recruit max HP, and base attack scaled by surviving count. A living stack has ceil(remaining intrinsic HP / per-recruit HP) members, bounded by its starting count. Temporary shields never count as intrinsic HP. Damage can kill multiple recruits; count falls immediately, next attack uses living population. Healing restores wounded living members only (cap = current count × per-recruit HP); no resurrection unless an explicit future ability says so. Track casualties separately from temporary opening HP bonuses: normalize or implement opening bonus as a shield in this adapter, never create free recruits.
- At battle end commit surviving whole members once, with remaining wounded survivors restored to full health for next encounter (no fractional overworld HP). Zero survivors removes the stack. A wiped anchor ends its ongoing Arcane effect; use current eligible geometry/Arcane rules at opening and existing living-link behavior during combat. Do not revive dead recruits after victory.
- Combat seed and result are deterministic for a stored encounter; simulation/preview cannot mutate campaign state. Snapshot start army, resolve and commit exactly once with battle ID. No loot twice on save/reload. If engine integration needs a different HP representation, document it and demonstrate the same casualty invariants.
- Neutral encounters show estimated danger, enemy stack sizes if scouted, and likely losses only if backed by simulation. Do not promise a win. Retreat, if implemented, returns surviving army to home at a defined cost; for first slice allow declining before combat, no mid-battle retreat. Defeat wipes the expedition army; surviving castle garrison/stock remain. If all castles are lost and no viable force remains, campaign defeat. No Arena HP or consolation gold.

## Hero, quest, rival
Use existing Architects as original playable hero portraits and identities; start with one hero, no complex inventory before GO 7. XP from fights and quests, small capped bonuses rather than compounding exponential boosts. First quests teach mine capture, resource return, constructing Garrison, recruit reinforcement and crossing a guarded pass. Final quest conquers rival castle; rival AI uses the same movement and income constraints, no spawning free armies mid-turn. Rival behavior starts with deterministic scripted patrols and becomes budget-aware at GO 9. Rival encounter is a real risk, not automatic forced combat while viewing the castle. Captured castle allows rebuilding in later expansion; first campaign victory ends on conquest.

## Technical architecture, isolation and save
Separate feature branch kingdoms; keep main and development Arena branches stable. New mode entry only after prototype is ready; use feature flag or separate route while experimental. Namespaced modules and CSS; no global overrides for Arena or Journey. Reuse game artwork, music, shape renderers and combat functions only through mode-specific adapters. Independent save key e.g. formations:kingdoms:v1 and versioned schema; validate before loading, retain backup, deterministic seed. Save day, resources, sites, quest flags, positions, visibility, castle structures and stocks, hero/garrison/army, encounter result ledger and RNG state. Persist atomic actions, never increment income on load. Offline assets listed and hashed when packaged; audio respects current preferences. Mobile touch targets, keyboard accessibility, no layout shifts, no network dependency in first slice.

## Vertical-slice success criteria
A new player can enter home, recruit, walk out, capture a mine with casualties, end day, return, construct a building, recruit an unlocked shape, fight a harder guard and progress toward a rival. Returning to home should visually show progress. Verify saving/restoring at each step, resource conservation, recruitment stock depletion/growth, one-time battle commit, casualty persistence, no Arena regression, landscape/portrait usability, offline launch. No balance claims until simulations and actual playtest.

## GO 2 implementation notes
The separate route web/kingdoms/index.html contains an original layered SVG prototype (1600×900); each of ten buildings has its own aligned group and stable ground anchor. The first visual style is illustrated vector art rather than finished hand-painted assets. Starting Hall and Barracks, plan markers, single-building preview toggles, developed/founding presets, fit/pan modes, contextual details, six-resource HUD and five numbered army slots are implemented. The preview has no economy mutation or save state. Seedling Grove music is user-initiated, volume-adjustable, paused when hidden; reduced-motion supported. Full integration with existing audio preferences, painted assets, and hosted offline caching are deferred. GO 3 should replace preview-only state with the isolated campaign model rather than coupling to Arena.

## GO 3 implementation notes
The standalone Kingdoms page now uses campaign.js, a deterministic, isolated model with validated immutable transactions and a five-slot hero army and five-slot garrison. Each building completes immediately and consumes its planned costs once per day. Dwellings start with one weekly allotment on construction; all available colors share stock for each shape. Secondary colors cost 25% more gold rounded up per recruit after Alchemy. End Day adds 300 gold, with stock growth on days 8,15,... . Marketplace exchanges three wood/stone/ore for one other common resource. No rare resources are generated at home; the upper tree remains gated until exploration (GO 6). Transfer, split, combine and reorder conserve counts. Local storage key formations:kingdoms:v1 with validated backup, JSON export/import and confirmed reset; local-file persistence depends on browser support. No Arena, combat, map, hero progression or mining changes.

## GO 4 implementation notes
Numbered combat reuses the unmodified Arena .64 battle implementation in a separate sandboxed iframe runtime. Kingdoms-specific temporary wrappers restore population counts and scale base attack, health and opening stat budgets per recruit, leaving n=1 so mathematical patterns remain disabled. Each regiment remains one shape/color ability slot; normal Arena shape abilities, counters, geometric and Arcane selection are reused. Opening HP bonuses modify effective per-recruit HP for that battle (count is still capped at starting population); opening armor is distinct. Existing casualty updates reduce attack proportionally; additional monotonic-count and healing clamps prevent resurrection. Living survivors return to full health between encounters. Empty roster slots are compressed for Arena ordering, but returned casualties retain original campaign slot indices. Shared 3s/5s battle size currently follows the larger army, matching Arena engine behavior; mixed-size formation tuning remains pending.
Three fixed-seed neutral encounters can be previewed without save mutation or fought once with permanent casualties. No loot, movement, or rival yet. The battle ledger is optional in schema 1 to accept GO3 saves, and commits only a validated survivor roster for the unchanged starting army. Draws/time limits also consume the one-time prototype encounter and preserve surviving counts. The standalone ZIP bundles an inline engine document into an opaque-origin sandbox; the repository route uses runtime.html with original Arena script paths. This is not the final campaign encounter system; GO 5/6 will integrate movement and resource capture.
