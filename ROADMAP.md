# v0.15.63 — Ambush HP
Baseline v0.15.62 main 4876fa3aa2876e5cc9a509a3083f439c0f9fce5d. Immediate chained expedition ambushes are decided before any victory auto-heal. Preserve actual survivor HP fractions and fallen slots in saved party with next battle checkpoint; suppress victory recovery message/VFX until final safe victory, then restore all recruits as before. Retreat recovery, reward/turn ordering and later independent encounter behavior unchanged. Native actual controller three-chain and mobile two-chain HP, no intermediate revive, safe final heal/reload verified. Existing active-battle reload rule preserved. Android versionCode 77, wire unchanged.

# v0.15.62 — Late Grove
Baseline v0.15.61 main 5cffcdf83f9bc30526c2f3bb01ecbe4f8dffb395. Fresh reinforcements on Grove surface and depths 1–2 may have a lone Gold commander after 180 spent turns on that floor (15% per successful spawn; 25% after 240). Saved marker retains grade; old active patrols and authored enemies unchanged. Existing successful-spawn shape ramp retained, capped to 5/6/7 corners respectively and 1.8× late reinforcement scaling. No Platinum or evolved companions on early depths. Menus, real idle time, blocked spawns and merchant stock cannot unlock extra growth; standard Gold loot unchanged. Native 12k seed rolls per tier/depth, blocked spawn, rebuild/legacy and loot regression; actual mobile wait creates Gold Square, reload retains it, idle/menu/center do not age floor. Android versionCode 76, wire unchanged.

# v0.15.61 — Hero Wait
Baseline v0.15.60 main 5ad23f07435cf8572ddbd16e865c1ec7ee48e35c. Expedition hero tap/current tile waits one existing enemy turn on empty or consumed sites; occupied actionable objects retain priority. Center toolbar control restores follow with no time cost. Hero inner disc is interactive, decorative outer halo non-interactive; native touch pan and duplicate clicks suppressed, battle lock preserved. Keyboard current tile supports wait/interact, repeated keydowns suppressed. Actual mobile waits, occupied scroll, center, drag, menu and active battle guards tested; native sticky camera and discovery checks passed. No battle math or music changes. Android versionCode 75, multiplayer wire unchanged.

# v0.15.60 — Projectile Performance
Baseline v0.15.59 main d4854e26d97db8fa0c23a5dcd7d2083e31a22ffb. Replay presentation only: dense volleys and large splash use reduced decorative contact dots, droplets, ring duplication, filter and lingering splash tail; preserve ten glyphs, direct impacts, every splash target, chain/ricochet/first-strike cues, motion setting and authoritative replay cadence. Hard cap 20 effect layers with cancelled eviction timers, cleanup 0. Mobile-width Chromium synthetic 150× four-target attacks every 12ms, peak SVG descendants 1675→715–718, layer peak 19→14, draw P95 6.2→1.9–2.3ms; frame P95 variable, no device FPS claim. Actual First Strike browser regression passed. Android versionCode 74, wire unchanged.

# v0.15.59 — Shard Grades
Baseline v0.15.58 main fc0257a190e948d834f9ff316a53184877de77a7. Shard growth: Normal 1, Gold 2, Platinum 3 per corner; whole party costs sum, no stale or insufficient spends, atomically rollback if save fails. Free trim returns at most one shard with Normal 25%, Gold 50%, Platinum 100% using same persisted seeded serial. Distinct Growth Potion retains existing one-corner effect and consumption. Android versionCode 73, multiplayer wire unchanged.

# v0.15.58 — Rare Square
Baseline v0.15.57 main cd9c598deb286ab4573ef4d9b3b2c650efc9f558. Seedling Grove second descent now rolls a 6% chance for Square leaders on ordinary patrols, replacing Triangle outcomes in the same random roll. Treasure guards, Arcane rules, guardian, other floors and final dungeon evolution rules unchanged; all enemies remain Normal before depth 3. Android versionCode 72, multiplayer wire unchanged. ZIP Formations-v0.15.58-Rare-Square.zip.

# v0.15.57 — Triangle Stock
Baseline v0.15.56 main 8f0826a27fab9241b76b0b6b7d89732e21499638. Grove merchants no longer offer Triangle fusion elements; Ironroot and later regions retain standard regular and greater Triangle stock/prices. This is a post-stock filter, so prior purchases/index keys and existing inventory remain unchanged; first-area enemy and treasure loot, Circle/Moon stock and shape shards unaffected. Existing save shop views and stale purchase keys enforce the same rule. Native tests across four regions and legacy shop fixtures passed, plus actual mobile existing-save Grove merchant and Ironroot normal 33g purchase. Android versionCode 71, APK not compiled; multiplayer wire unchanged. ZIP Formations-v0.15.57-Triangle-Stock.zip.

# v0.15.56 — Expedition Trim
Baseline v0.15.55 main 481039ea54a19935c263f1da7e7da0c711bc74b7. Free Trim shape action in Your party and Run items, outside combat, movement, castle/unsafe states, or pending battle/rewards. One corner per action; Circle minimum, no growth cost change, existing color, grade, wound and fallen state preserved. A saved monotonic action serial and seeded 32-bit mixing provide a deterministic 25% shard recovery on successful trim; shape, shard and serial saved atomically, invalid/stale taps and failed saves cannot advance or reroll. Existing saves lazily acquire the serial; Unfused retains Normal. Obsolete trim potion no longer sold, legacy bottles preserved without consumption; rare obsolete random potion reward converts to healing potion without extra rewards or growth. Existing merchant row keys unchanged. 20,000 seeded rolls measured 25.18%, native test verifies save rollback and restrictions; actual mobile Unfused party/items/reload passed, rolled gear and replayability regressions passed. Android versionCode 70, APK not compiled; multiplayer wire unchanged. ZIP Formations-v0.15.56-Expedition-Trim.zip.

# v0.15.55 — Expedition Flip
Baseline v0.15.54 main d49a904131caf80628bbc2fd746c61a70839c74d. Native Expedition battle units already receive their explicit expeditionEnemyFlip flag and use the existing alternative shape attack/defense abilities. The combat snapshot omitted that flag; now every frame preserves it and the mobile renderer compares it for updates, so sprites and names agree with actual combat. No additional or duplicate stance multiplier, no balance tweak; same seeded combat. Native verification confirms flipped Square/Diamond outgoing damage 0.8 → 1.9 and armor penetration increase; flipped Pentagon/Shield incoming damage 0.7 → 0.5 and armor increase. Synthetic mobile tactical board verifies both sides' center units have correct alternate glyphs, names, and normal Square unchanged. Prior v0.15.54 map changes retained. v0.15.34 historical finale static expectation (2 vs 1 naked Blue Star wins) also reproduces on v0.15.53; unrelated and not modified. Android versionCode 69, APK not compiled; multiplayer wire unchanged. ZIP Formations-v0.15.55-Expedition-Flip.zip.

# v0.15.54 — Expedition Paths
Baseline v0.15.53 main 99f1e2f648bb6b2ad902a2ccdda536c2947bfa85. New Expedition runs use routeV=1: every surface and dungeon floor varies seeded two-, three-, or four-way entrances and additional branch paths. Some two-way openings feature an offset open pocket; surface lattice allows more dead-end paths while preserving connected routes. The wandering merchant is placed only on a reachable unused road at least six walking steps from entrance and strictly closer to first stairs by actual shortest-path distance. Placement occurs after final terrain/events. Existing saved runs retain old route generation and event positions. Tested 96 deterministic regional maps, all event/stair/guardian connectivity and merchant distance, Astral generation/keyed-vault regressions, mobile 5-recruit new run/resume and tactical combat. No combat rules, music or multiplayer wire change. Android versionCode 68, APK not compiled. ZIP Formations-v0.15.54-Expedition-Paths.zip.

# v0.15.53 — Multiplayer Continue
Baseline v0.15.52 main 8492f8ea7b59d01fde14121930a2c3a1c7bc2d2a. Every human player sees Continue after replay regardless of outcome. Battle Analyzer and existing defeat advice are optional; the room stays on the resolved round until all humans explicitly confirm. Already-ready players see Waiting for other players; unchanged readiness packets do not close another player's analyzer. Host owns an authenticated per-seat readiness array and saves it with compact initial/final replay frames. Guest refresh and host refresh preserve the resolved round and previous Continue acknowledgement, while older room snapshots without readiness restore using the old next-round behavior. No timeout marks players ready; existing replay request and rejoin recovery retained. Spectators cannot submit readiness and occupy no human seat. Mobile-sized real PeerJS-simulated host/guest/spectator test covers both Continue orders, remaining in battle, analyzer staying open, forged spectator ack, guest refresh and host restore. No combat rules changed. Android versionCode 67, APK not compiled. Wire formations-arena-1553, prior room resume retained. ZIP Formations-v0.15.53-Multiplayer-Continue.zip.

# v0.15.52 — Battle Pivots
Baseline v0.15.51 main 2a5f61daffabcb22127665441e44b6c9beb22d7e. Tap to Analyze Defeat appears only on the actual losing army in any completed matchup; uses the existing bounded combat search with recorded Architect effects and estimated gold, not a heuristic answer. Draws and victors have no defeat action. Independent left/Team A and right/Team B imports preserve the unselected analyzer army; Load both imports both. Optional Analyze matchups action on final results and elimination; completed rounds from the current match are retained locally (up to 100) with latest default and round selector. No opponent shops or bench captured or transmitted. Browser regression exercises real losing-side search, one/both imports, two-round archive, optional final-results entry, persistence, guest view and spectator isolation. No combat-rule changes. Android versionCode 66, APK not compiled. Wire formations-arena-1552; earlier room resume retained. ZIP Formations-v0.15.52-Battle-Pivots.zip.

# v0.15.51 — Battle Analyzer
Baseline v0.15.50 main a01119fadf65e43360295b290a6e2a739ec334a3. Arena header and Formation Matchup Analyzer header now open the last completed round, with all actual pairings (including ghosts), visual deployed shape/color/evolution previews, participant names, Tier, outcome, selectable matchup and actual combat replay. Import a complete pair of equal 3s/5s into the existing neutral Formation Matchup Analyzer; incomplete matchups remain replayable. Stores only latest completed round locally; old builds cannot reconstruct previous pairings. Multiplayer host publishes completed-round deployed armies, not private shop or bench; spectators never persist the record or get analyzer controls. No combat rules changed. Mobile-sized browser regression covers a four-seat actual round, imported teams, saved reload, guest view, and spectator isolation. Android versionCode 65; web release only, APK not compiled. Wire formations-arena-1551 with previous room resume retained. ZIP Formations-v0.15.51-Battle-Analyzer.zip.

# v0.15.50 — Solo Watch

Stage 3: optional friend-only live solo Arena and Expeditions viewing via periodic visible DOM snapshots over a private ephemeral PeerJS token. Opt-in separate from presence sharing. No microphone, GPS, screen-recording permission, game saves or remote gameplay controls; up to four viewers. Host can disable sharing, leave mode, or hide tab to terminate peer. Receiver uses opaque script-free iframe and strict CSP; snapshots of visible gameplay are intentionally lower-frame-rate than video. Accepted friends receive token only when online and viewing allowed; backend adds a guarded SQLite column without data loss. Test real mobile-sized solo Arena and newly generated Expedition world, updated snapshot, no scripts and safe exit. VersionCode 64.

# v0.15.49 — Friends

Stage 2: private friend codes, browser-persistent random credential (server stores only SHA-256 digest), mutual requests, revoke/remove, opt-in activity sharing and online status with two-minute expiry, 3s/5s Arena type and recruitment/battle, Expedition/Kingdoms/Journey status. Accepted friends get a Spectate button for watch-enabled multiplayer Arena rooms. Browser can delete its friend profile independently of game saves. No public directory, no account password, no paid service or plan upgrade. Worker uses SQLite Durable Object with bounded 5,000 identities, 32 contacts/requests per player, signup throttling, cache bypass, origin and bearer validation. Stage 3 remains solo Arena/Expedition live viewing. Native backend and real mobile-sized friend UI tests; Wrangler deployment dry-run validates config. Android code63; friends service is online Cloudflare web app only, not offline APK/itch.

# v0.15.48 — Spectate

Stage 1 friend-room spectator mode: up to four read-only spectators can join via the code (including after start), switch live human recruitment views and watch actual battle frames; host may disable watching before start. Spectators occupy no player seats, cannot send actions or end the room, and cannot delay round completion. Names/restore compatibility retained. Browser test exercises disabled permission, live recruiting and shop roll, switching players, forged actions and cancel, late join, battle playback, leaving, and player/host resume. Stage 2: persistent friend codes, mutual friend relationships, opt-in online and game activity status, click spectate for a permitted Arena room. Stage 3: watch solo Arena and live Expeditions, without using a game seat. VersionCode 62.

# v0.15.47 — Prism

Prism permanent recolor targets only primaries for 1/2/3g by grade and secondaries for 2/4/6g, existing Tier 3 secondary/Gold and Tier 5 Platinum gates. Support destinations removed; Dispersion retains temporary support recolor. VersionCode 61 and previous room resume compatibility.

# v0.15.46 — Aura Scaling

Moon aura strength 8/14/20% by evolution (previously 8/12/16%). Normal unchanged, additive living donor coverage and 50% cap retained. Triangle aura becomes 8/16/24% (previously 10/15/20%), 40% cap and personal 20/30/40% retained. Speed no longer applies an additional legacy 5% Triangle aura, so the displayed aura matches all modes. Native aura and guide updated; tests span Arena, Speed and Expeditions. VersionCode 60; existing room resume data retained.
Room lobby now reuses the Grove presentation for host waiting and guest joining. Player name defaults to Player, not Pilgrim; the name field is visible and saved immediately on room creation or join. Save name no longer calls removed ROOTED cabinet functions. Phone-size browser test creates and joins rooms with typed names, checks Grove and Back UI, and repeats host/guest recovery.
Crimson Surge is now Hidden, independent of a visible family. No public blueprint or undiscovered name; Arc draws the Red Bolt with clues for Pentagon and Star, with existing discovery records preserved. Browser tests cover 64 recipes including the seeded Crimson Surge clue draw.

# v0.15.45 — Support Specialist

Dispersion retains 1g once-per-round active ability from T1, but targets enabled White, Black or Brown instead of secondary colors. Existing and temporarily converted support recruits receive 10% maximum HP in battle even if the power is unused. The original color returns after combat. Journey Borrowed Palette lesson and validation updated. Phi remains free at T2. Compatible with prior room resumes after all players update; versionCode 59.

# v0.15.44 — Crimson Surge

Baseline v0.15.43, main/development 367735171d615e4822e9ce8f2eb6c593222aebb5. Crimson Surge is a unique Lesser Arcane with Red Lightning Bolt anchor and Pentagon + Star companions (5–7–10). A defeated opponent from the anchor's direct strike or native chain triggers a cooldown reset once per scheduled attack (one surviving companion halves remaining interval, both alive grants next action one tick later). The bonus action cannot reset, revival does not count as defeat, no reset when anchor falls, native chain only, no Arcane activation in Speed. In learned Expeditions the full reset takes place within the same exchange. No duplicate anchor or shape trio exists in the prior catalogue; 64 standard recipes now. No new Greater branches yet. Formation Book omits empty transformation branches. VersionCode 58; wire formations-arena-1544; v0.15.43 resumable room save can carry forward when all clients upgrade. Web/itch release, no APK compiled.
Counter check: 192 paired equal-evolution Arena cases (two companion color sets, all three grades, each side, one seed) against 16 opponents. Black Octagon + Red Star + White Square won 12/12; Black Octagon + Vermillion Ninja Star + White Pentagon won 12/12; White Octagon + Red Star + Black Hexagon won 12/12. Triple Blue Star lost 12/12 even with reset disabled. Keep the bounded reset; counters exist, and the underlying comp is strong. Phi remains free at Tier 2, once per match.

## Previous notes

# v0.15.43 — Room recovery, Arcane Hexagon and crafting balance

Baseline v0.15.42, main and development 80eea8a326007a10e7741fc7b66ba75c891c5a2e. Multiplayer protocol formations-arena-1543. An authenticated per-browser random resume token preserves a disconnected guest's authoritative seat, recruits, gold and round; Multiplayer shows Rejoin room. Room code alone cannot claim an existing seat. Host checkpoint persists room code, seat assignments and authoritative game on each state update. Restore room recovers the same game on the original host browser; resolved battle resumes at next round/results rather than replaying stored frames. Disconnect no longer destroys an ongoing room. Explicit Leave ends the room. Resume depends on browser storage and original host reconnecting; no durable central server. Both players must update. Prior v0.15.42 live games cannot be retroactively restored.

Splitting is limited to chromatic secondaries and tertiaries across Arena/Speed and Section; Brown, primaries, supports/support hybrids and Rainbow cannot split. Color-only merges cost 1/3/5g by higher evolution; shape/combined fees unchanged. Apex guarantees one above top unlocked shop corner count (cap Star). Prism primary 1/2/3g; secondary and White/Black/Brown 2/4/6g, T3+; Gold crafting T3 and Platinum T5, enabled color pool respected. Journey/tooltips updated.

New Hexagon family: Lesser Bloodwell (Red Hexagon + Square + Lightning Bolt (4–6–7)) restores 6/10/15% of direct HP damage as bonus healing; Orange Emberwell heals weakest living companion for half the bonus; Purple Amethyst Well converts unused bonus healing to armor capped at 15% of anchor max HP per battle. Living companion scaling, native abilities, Greater tertiary inheritance, learned Expedition scroll gate and exclusivity retained. Ironroot merchant may stock Hexagon recipe. Recipe diagrams show only anchor filled; companions outlined, including Arena menu, Arc blueprints and Formation Book. Pulse Engine (Yellow Circle + Moon + Square) now charges from companion HP-damaging hits, capped at three. Charges release one bonus direct hit on the next volley after First Strike; Orange Combustion strengthens its first direct hit and Green Cascade adds splash. Ordinary cadence and opening damage are unchanged. Standard catalog 63 recipes. Circle First Strike reduced to 12/24/36% across the full first attack action (including every multihit and collateral); ordinary cadence unchanged. Tests: actual simulated PeerJS browser host/guest refresh recovery and seat authentication; native 66 split cases, 5 Apex tiers, 15 Prism recolors, 18 merge prices, 9 companion effect cases and 3 recipe definitions. Android versionCode 57; web release only, APK not compiled.

## Previous notes

# v0.15.42 — Multiplayer dialog stability and soundtrack
Baseline v0.15.41, main/development commit 20d753eb6c13356c9e4e1d49fe3d7dec24689e0a. Pure Red 6% balance adjustment and regional Expedition floors remain unchanged.
Recruitment dialogs keep their actual DOM, controls, listeners, selection and scroll when another human acts without changing local state. Actual local changes, battle/round transitions and rematches invalidate stale actions. BATTLE locks in and a lock icon marks the reversible waiting state. Multiplayer Arena music has an independent Confluence Valley default and optional local soundtrack selection. Wire compatibility unchanged (formations-arena-1541); Android versionCode 56. Web/itch release; APK not compiled.

## Previous notes

## v0.15.36 — Rainbow identity

Rainbow retains matching-shape/evolution wildcard fusion and Refraction retains its special fusion. Directional color merges preserve the recipient’s shape and evolution; consuming a Rainbow resets a color, consuming another color on a Rainbow binds that color. No Rainbow shape addition. Combat uses a deterministic battle-local primary roll, or an enabled non-Rainbow color and +15% attack for Refraction. Expeditions adds portable reset/binding essences, and Kingdoms adds a Prismatic Sanctuary. Journey explains both crafting and fusion.

# v0.15.35 — Expedition color-family and corner-affinity gear

Baseline v0.15.34 431b190a92870edc663e0075fcb06156210d81f1. Equipment catalog grows from 26 stable IDs to 40 base types (14 weapons, 11 armor, 15 charms). Broad chromatic role families include matching secondaries and tertiaries: Red/Orange/Purple/Vermillion/Magenta, Yellow/Orange/Green/Amber/Chartreuse, Blue/Green/Purple/Cyan/Indigo. Support families include White/Spectral/Astral, Black/Astral/Umbral, Brown/Spectral/Umbral. Rainbow benefits from Prismatic Lens/Spectrum Charm and universal/corner rolls. Literal specialties such as Blue-only Ironroot Plate, Red-only Ruby Ward, fixed shape charms, Gold and learned Arcane conditions remain unchanged.

New Crimson Fang (Red-family direct lifesteal) and Azure Edge (Blue-family splash) balance Yellow-family Sun Lance. Bloodedge, Waveblade, Needle of Dawn, Riverguard, Rippleplate, Storm Charm, Hunter's Fang and Tideglass use the relevant broader family but retain fixed shape prerequisites; Prismatic Lens and Spectrum Charm include chromatic tertiaries and Rainbow. New Emberweave Mail and Stormplate provide red/yellow armor alternatives. Kindred Blade/Mail/Sigil each roll one of six color families, distinct across slots within a run; Etched Blade/Plate/Sigil each roll one low (1–5) and one higher (6–10) eligible corner count, any color. Affinities are deterministic from run seed and item archetype, independent of quality; duplicate quality upgrades keep their affinity so they cannot invalidate a build. Real merchant, loot, equipment and native combat use identical seeded affinity. Pre-replay runs retain the legacy 26-item pool and legacy stats.

New Legendary Transmuter's Prism temporarily maps White→Red, Black→Yellow, Brown→Blue, Spectral→Purple, Astral→Orange, Umbral→Green during Expedition battles only. Original recruit, shape, grade and intrinsic color-tier power persist; transformed colors determine other equipped affinities and learned Arcane formation, and original support abilities are removed during battle. Legendary Mirrorblade keeps original color and personal support effects; disables native outgoing color aura, Brown sharing/pulses/links, and grants +18–24% direct damage. Rare Thornmail reflects 11–14% of actual direct HP damage once per incoming action while alive, additive to natural Black retaliation under existing armor/counter protection. Rare Splashguard Mail lets any living taunting ally give other recruits 11–14% splash reduction, strongest source only; no self-protection from own taunt. All effects scoped to Expedition equipment.

256 seeds per flexible item verify every family and all ten corners occur, exact membership including tertiaries/hybrids, stacking caps and retained literal Blue Plate. Native battle openings verify matching vs nonmatching stats, including Amber and Chartreuse with Sun Lance. Original Unfused Weaver and standard boss remain unchanged. Android versionCode 49/versionName 0.15.35; web release only, APK not compiled.

## Previous notes

# v0.15.34 — Permanent equipment quality rolls and Unfused Weaver tactics

Baseline v0.15.33 cb243a9f2b3bfd682becb09b6b2d333637b47e5c. New Expedition gear has a durable seeded quality percentile, applied to all percentage and penetration-point affinity bonuses across 26 equipment IDs. Individual item ranges are bounded by existing stacking caps. A single quality percentile correlates a compound item's affixes so a better duplicate is never a downgrade. Exact rolled value plus min–max range is visible in discovery, merchant stock, gear panel and equipped tooltips; perfect items have a gold marker and subtle glow. Purchase/treasure rolls are deterministic across reload, duplicate drops can improve an owned item, and merchants allow purchasing a superior duplicate. Inferior duplicates keep existing gear. Legacy pre-replay equipment remains fixed; existing replay-run owned gear retains original fixed stats, future acquisitions roll. Save validator accepts older gear records and rejects invalid rolls and unowned keys.

Only new Unfused runs use the new Astral Weaver attrition fight: White Hexagon, Brown Octagon, Orange Star, all Normal; 120% native HP, 65% native attack to reward drawn-out sustain and tactical taunts. Grand Unfused fields five Normal recruits (White Hexagon, Blue Lightning Bolt, Brown Octagon, Green Ninja Star, Orange Star). Standard Platinum Imperial Crown and pre-update ongoing Unfused finales remain unchanged. Existing extra Unfused potions remain. Scout describes the sustain/guardian/execute threats. Full-run pacing and physically measured phone performance remain untested.

Actual v0.15.33 native engine tests (same explicit potions, high-ground and player-first conditions): against initial proposed 70%-attack 3s boss pure Blue Stars lost 12/12 with matching gear and no potions, won 12/12 with two heals and a Ward Tonic. Brown Circle + White Hexagon + Orange Ninja Star learned Blazing Shuriken won 12/12 with Suncrest/Barkmail/Resonance, Ward, two heals, and adaptive taunt; 7/12 without taunt, 0/12 without learned recipe or gear. Held-out eight seeds: Blue 0/8 with gear or healing alone, 8/8 with Ward + one heal. Bloodleaf or Tide Draught + one heal each 1/8. Initial rolled-range tests at 70% attack: Blazing Shuriken won 6/8 with minimum rolls, 8/8 with middle or max rolls. Final 65%-attack version verified on ordinary ground: geared Blue Stars 0/8 with no potions, 8/8 with Ward + one heal; Blazing Shuriken 8/8 with Might + two heals, 8/8 with perfect gear + Ward + two heals, 0/8 without learned recipe. High-ground controls: Blue geared 0/8, Blazing Shuriken with supplied tactics 8/8, White ladder and Lunar Eclipse 8/8, Grand sustain 8/8. All three gear-quality samples were viable on high ground. No need to hard-ban Blue teams. Engine files and normal boss unchanged; no physical handset/APK. Android versionCode 48/versionName 0.15.34.

## Previous notes

# v0.15.33 — GO 3–5 combined: Expedition replayability, Grand Expeditions and affinity gear

Baseline v0.15.32 commit cb08f6b63aae93b1cd8cb9715fa4506bd4d29555. Batched locally with no intermediate release.

- Five selectable starting parties; Trailblazers and Vanguard initially, Triune and Lunar Guard after Grove, Crosslight after Ironroot; each has a 5s version. Challenge options Unfused, Unarmed and primary-color Monochrome; optional persistent badges and starting-party wins after Astral Weaver victory. Unfused disables fusion, converts fusion loot/caches into shape crystals, caps enemy grades at Gold, and keeps boss companions Normal. Keyed vault doors are optional treasure or Arcane libraries, separate from mandatory regional guardian levers. Seeded layout and keys persist.
- Grand Expeditions unlock after four-region victory. Five active recruits, all world enemies field five, native uniform / alternating / ascending / descending / pyramid formations, learned Arcane can take precedence. Formation preview, swaps, crafting, recovery, battle grid and boss roster support five. Grand clears tracked independently.
- Four rarity categories across 26 stable equipment IDs; Common broad bonuses, Uncommon one affinity, Rare compound affinity, Legendary opening formation or learned Arcane conditions. Weapon/armor/charm share per-recruit opening bonuses with explicit caps and deterministic region-weighted treasure, drop and merchant stock. Early-common equipment remains useful; rarity describes complexity rather than raw strength. Old runs preserve previous catalog stats and map generation. Standard Astral Weaver retains the original Platinum Orange Star / Imperial Crown and two Gold companions, unchanged from v0.15.32. Only Unfused uses a Normal Star and Normal boss companions; other Unfused enemy commanders remain capped at Gold. Unfused receives an extra potion from optional guarded treasure and floor guardians; selected useful potions have double merchant stock and 20% lower prices. Standard run economy and enemies unchanged.
- Endless patrols, optional detours, animated environments, existing offline save schema and mandatory regional levers retained. Desired pacing remains 45 min experienced, 60 min ordinary, up to 90 min exploring; no timer. Full wall-clock playthrough on physical phone has not been measured. Android versionCode 47/versionName 0.15.33; APK not included in web release.
- Local checks: deterministic five-party roster and unlock fixture, actual challenge restrictions and profile; 5s generated enemies and fifth slot fusion; 32 optional vault seeds; 26 equipment IDs, exact affinity/cap tests, 4,000 rarity rolls; prior map, Arcane, retreat and Journey regressions. Hosted native browser tests additionally validate 5s tactical grid, per-unit gear, sampled standard and Unfused final-guardian matchups and legacy progression. See migration/v01533 and workflow results.

## Previous notes

# v0.15.32 — GO 2: Astral Marsh finale

Baseline v0.15.31 089cca85f2db2d3f7b34a49cff12b388cef237b5. New fourth and final Expedition region, Astral Marsh, with a shorter two-floor Starlit Grotto descent rather than repeating three floors. Seeded stairs vary; second floor final boss; third-floor content inaccessible/not generated. Surface and cavern patrols use advanced/secondary/support colors, higher shapes and mainly Gold with occasional Platinum; optional Star/high-corner Arcane patrols and learned late recipes, more rare gear choices, merchant and guarded caches. Existing ten-world-turn unlimited reinforcement rule unchanged; no timer, no balance changes to existing three regions, Kingdoms/Arena unaffected. Final guardian Astral Weaver fields a Platinum Orange Star with Imperial Crown, supported by Gold Blue Circle and Gold White Triangle; existing native Arcane engine applies. Distinct constellation boss art; no blanket Platinum enemies.

Reflective violet water, cyan ripples, floating lavender lilies, drifting mist/motes and pulsing reeds plus cavern crystals in Astral Marsh. Existing 16 visible animation group cap, fog/static remembered terrain, reduced-motion and open-dialog pause retained; no additional assets. Uses existing Astral Marsh soundtrack continuously through surface and caverns.

Migration: active/cleared older descent runs gain access to fourth region at the normal transition with existing layouts/gear/scrolls/inventory preserved; completed three-region descent runs can optionally Continue to Astral Marsh without erasing earned victory. Pre-descent and old node-based prototypes remain three-region. Profile migration preserves seen/cleared/best power and adds fourth entry, lifetime reached milestones and first-arrival notice; Journal shows reached/defeated regions. User wanted first Ironroot arrival to feel earned; no Grove boss difficulty reductions. True four-region completion records Astral Weaver victory; 5s unlock, keys, equipment rarity redesign and alternate start kits reserved for later GO milestones.

Verification: eight seeded Astral maps, 75–100 direct route tiles, 24 ground scrolls and 38 late Arcane elite patrols in the sample, all have one unique final boss and exactly two traversable floors; old profile migrates, actual transition preserves inventory, former winner continues optionally. Prior GO1 pacing and regional lever tests unchanged. Scene selection/animation unit checks 4,800 iterations under ~0.07ms per iteration (JS only; not device FPS). Hosted Chrome tests actual three-to-four region transition, native final boss recipe and representative geared teams, completion and restored old victory path, animated Astral surface/two floors and reduced motion; prior real save/retreat/Journey regression. Full-run wall-clock balance and physical handset/APK not compiled. Android versionCode 46/versionName 0.15.32. Flat ZIP Formations-v0.15.32-Astral-Marsh.zip SHA-256 d972ad74fe13aa2095e7102ac5c5dcfd3ce953426cab79fcc8e172f9213d3b02; 171 offline hashes, 172 runtime entries.

Next GO 3: replayability (balanced unlockable starting trios, optional challenge rules/badges, keyed treasure or Arcane vaults/hidden areas). GO 4: 5s unlock after 3s clear. GO 5: specialized affinity gear with rarity tied to complexity, full run pacing and balance. Target 45-minute experienced direct run, 60 normal, 90 exploration, no time limit.

## Previous notes

# v0.15.31 — GO 1: measured Expedition pacing and regional levers

Public baseline v0.15.30, main e5d3c1a239366a8f434d122af9248ca4df6f7864. Supersedes unpublished development 040e32e96953cc536b55b4a2c9f6fca013d5d558; Stephen asked not to shorten the original pacing too aggressively. Fresh Expeditions only (compactPaceV=1); existing runs keep deterministic old maps, original economy and no new lever requirements. Seeded stairs are 10–14 legacy cells from each entry (gate 2–3 cells before stairs), final boss 8–12, adding run-to-run luck in distance. Keep both floor guardians and each regional boss, moderately thin initial mobile patrols to maximum 8 surface / 4 per floor, retaining optional elite/Arcane branches. **Unlimited reinforcements every ten world turns including combat remain unchanged**, escalation, pursuit radius, ambush and native enemy movement retained. No timer and autosave unchanged. Gold per battle 60% rather than 50% of base; ordinary sparse loot unchanged. Guarded treasure is optional and now guarantees an unowned equipment piece (prefer a missing equipment slot; rare choices later) plus a fusion element; first two chests offer a matched seeded pair. If all equipment is collected, a shape crystal substitutes for gear. No forced treasure gate or mandatory equipment. Browser validation uncovered and fixed the Items > Equipment callback passing a click event as a slot filter, hiding Equip choices. No combat stat changes.

Ironroot has one guarded Stone lever on floor 1; Confluence two guarded Floodgate levers, one each on floor 1 and 2. Levers are placed in seeded reachable off-road branches, prefer modest 8–16 step detours; defeat each stationary guard to enter the lever tile and tap again to activate. Both the wall markers and actual passage around the region's floor-3 boss stay blocked until the region's lever(s) are activated. HUD displays Levers x/n, active lever state survives saves/reloads using existing used site IDs, boss cannot be pursued or ambush through locked walls. Doors/keys are a separate future optional-vault/Arcane discovery mechanic. Kingdoms, Arena and multiplayer unchanged.

Measurements: 8 paired seeds per region, baseline mean direct geometry 179.8/177.5/177.9 tiles vs new 146.8/140.0/140.4, with obligatory lever detours averaging 0/10/17.5 additional tiles (146.8/150/157.9 effective routes, about 15% shorter overall). Geometric paths vary 128–164 tiles before lever detours. Initial mobile patrol means 22.5/23.3/25.1 -> 15.8/17.0/17.5, all four side chambers and 3/4/4 ground scrolls retained in sample. Nine-pair route proxy with actual world pursuit/spawn and three attack rounds/assumed victories per encounter 28.2 -> 25.4 fights on average; 18–25 spawned reinforcements per new direct route; no finite cap. This measures route structure and encounter pressure, not complete combat balance or wall-clock duration. 16 additional seeded region lever tests cover guarded reachability, activation, reload, boss/ambush lock and legacy maps. Hosted browser preflight covers the three regions' actual old/new generated maps, seeded stairs, real guarded chest gear/fusion and equip action, regional lever activation, previous retreat/ambush/Journey regressions. Android versionCode 45/versionName 0.15.31; physical handset/APK not compiled. Flat ZIP Formations-v0.15.31-Expedition-Pacing.zip SHA-256 62ddefdf616fdaaa9d20f7ec6a2a8664cbd8c6c2bd9b54f7ebb9fd8f13755d3f; 171 offline hashes and 172 runtime entries.

Stephen refined goal: around 45 minutes for a practiced player rushing, around 60 normally, and up to 90 (or more by choice) for exploration across four regions. No hard time limit; autosave lets runs span sittings. Reaching Ironroot for the first time should feel like a genuine accomplishment, not a tutorial completion; preserve Grove boss challenge and celebrate first regional arrival.

## Remaining Expedition expansion GO milestones

- GO 2: Astral Marsh as final fourth region, distinctive environment, high-tier color/shape/Arcane teams, final boss, not another identical descent. Preserve 45-minute expert direct route/60-minute normal/90-minute exploration target without hard timer.
- GO 3: Replayability: balanced unlockable starting trios, optional challenge constraints and badges, rare hidden areas, **keys to unlock optional treasure doors or Arcane recipe libraries** (separate from the regional guardian levers).
- GO 4: Complete 3s to unlock 5s Grand Expeditions; five-recruit opponents and meaningful formation tactics, not simply longer runs.
- GO 5: Equipment and full-run balance/polish: diversify equipment around targeted color affinity, shape affinity, and formation/style synergies. Gear should be meaningful enough that strategic builds around affinity rewards materially aid victory; favor situational power and tradeoffs over universal flat damage/HP dominance. Preserve slots and guard against overpowered stacking, multiple viable affinities, meaningful loot choices, no single strictly optimal gear item. Rarity reflects design complexity and discovery scarcity, not unconditional strength: Common simple effects, Uncommon shape/color affinity, Rare compound conditions, Legendary formation-specific interactions. A well-matched lower-rarity item can outperform a legendary item that does not fit the current army; avoid runaway multipliers and mandatory exact rare drops. Test full seeded runs at multiple skill/routing styles, pacing, encounter difficulty, treasure incentives, native mobile performance.

## Previous notes

# v0.15.30 — Guard retreat and persistent injuries

Baseline v0.15.29 main/development ffaa2b90be239814da28530969deb418661f2c91. A retreat after a recruit was knocked out created a non-null recruit with zero HP, failing the existing save validator; the catch restored the entire pre-battle run state. Represent KOs as null active slots, preserve base party, surviving health, normal four-turn cooldown and recovery on walking one/two squares. Healing potions can recover fallen members; field items and formation menus safely handle empty active slots. Stationary treasure guards stay alive and on their tile after retreat; guarded treasure tile is impassable until the guard is defeated. Waygates cannot bypass stationary guards or guarded chest locks; mobile patrols retain existing behavior. Legacy players already on a locked treasure tile can leave. Existing save schema, regular patrols, victory positions, ambushes and multiplayer combat compatibility stay unchanged.

Validation: actual Flee callback with a KO, real save validation, injury/recovery, stationary guard, locked chest, co-located retreat and existing combat world-turn fixtures. New hosted Chrome test drives actual opening combat with a KO, Flee, reload, guard/chest lock and two-step recovery, with prior actual combat chain and Journey tests. Mobile package versionCode 44/versionName 0.15.30; APK not compiled. Flat ZIP Formations-v0.15.30-Expedition-Retreat.zip, local SHA-256 0f5465edc8afb71959712e57861770ea7979bd685ebc72058b4367e51f544d84; 171 offline hashes and 172 runtime entries. Astral Marsh and replayability/pacing remain in design, not included in this bugfix.

## Proposed Expedition pacing and replayability (discussion, not yet implemented)

Stephen's target is a successful 3s Expedition in about 45 minutes maximum, with four regions: Grove (8–10m), Ironroot (8–10m), Confluence (8–10m), and distinct Astral Marsh finale (10–12m). Prefer fewer mandatory encounters and meaningful branching paths over artificial spawn/fight grind. Reuse Astral Marsh's visual/music identity from Journey; plan final enemies around advanced support, Arcane, and Star compositions rather than blanket Platinum escalation. Measure actual seeded full-run lengths before tuning.

Candidate replay features: multiple balanced starting trios, optional challenge constraints (no fusion / one color / no gear), rare hidden subareas with unique discoveries. Stephen suggested beating the 3s campaign unlocks higher-difficulty 5s Expeditions, with five-recruit enemies/pyramids, not simply longer routes. Design to keep ordinary runs near the 45-minute target. No new campaign generation or unlock rules implemented in this bugfix.

## Previous notes

# v0.15.29 — Ownership-aware Arcane clues

Baseline v0.15.28 main/development 62fcfe665b8ae8c6c75aa4c519a88a0676103769. Arc shop clues now reference only recipe keys drawn through his power for which the player still has an exact anchor shape, color and orientation in the army, including reserves. Selling or transforming the last matching anchor suppresses its clues immediately; purchasing/reacquiring that exact anchor or evolving it restores/retains them. Ordinary undrawn recipe anchors do not create Arc clues. Single focus: the last tapped/inspected owned Arc anchor selects its recipe; newest draw starts focused, losing the focused anchor falls back to another owned one. Solid violet focus outline on anchor and dashed violet hints only for focused recipe. Local UI preference, not multiplayer game state. Visible unlocked blueprints remain recorded; Hidden blueprints remain unavailable. All random discovery, economy, passive, tutorial and save rules retained. No other gameplay changes. Multiplayer version bumped to 0.15.29 for release consistency.

Verification: extended hosted browser preflight includes 6 ownership checks for each of 60 recipes and actual purchase/sell/reacquisition and two-anchor focus-switch UI, with previous tier and hidden tests plus combat and Journey regressions. Android versionCode 43 / versionName 0.15.29. Flat ZIP Formations-v0.15.29-Live-Arcane-Clues.zip, local SHA-256 01db498eeeb9b1ffc00b173076d97dd9316f725ddfeca0dd5cd9e76b9a0483df; 171 offline hashes, 172 runtime entries. Physical handset not tested.

## Previous notes

# v0.15.28 — Random Arcane Discovery

Baseline: v0.15.27 main/development 3cb4e829a8e8b2a5e1daecd476c4b91b6980cf04. Arc now offers a single 3g discovery per round from Tier 3, with free space. Server/host seeded RNG draws uniformly from all recipes whose anchor shape is available at the current shop tier and whose color is enabled, including Lesser, Greater and Hidden recipes. No companion prerequisite, exclusions for existing anchors, or user-selected recipe key. Hidden draws give violet shop clues and a generic last-anchor notice, never a recipe blueprint or recipe name. Companions above current tier become available as the shop improves. Visible recipe blueprints are retained. Journey First Blueprint remains a fixed guided lesson; CPU evaluates the whole random pool instead of selecting a specific recipe. Arc retains 15% recipe ability amplification. No changes to other Architect powers or save schema. Multiplayer compatibility bumped to 0.15.28.

Validation: hosted Chrome preflight covers the 60 actual catalogue entries, all six tiers in Architects/Wild, one action, seeded selection, forged selection rejection, gold and army limits, hidden/visible blueprint behavior and actual mobile-width shop flow. Prior coefficient and Journey tests rerun. Android versionCode 42 / versionName 0.15.28. Flat ZIP Formations-v0.15.28-Arcane-Discovery.zip, local SHA-256 4eda6da47ab6486f054ea2b021526e4978987a90a6e528f2d60c651039ed2173; 171 offline hashes, 172 runtime entries. Physical Android APK not compiled.

## Previous notes

# v0.15.27 — Arcane amplification for Arc

Baseline v0.15.26 main/development 49318ee9b12a0a6e45f6014579271c1cb64ad273. Arc applies a passive 1.15× multiplier to the active Arcane recipe effect coefficient on its own combat side. The purchase is unchanged: once per round from Tier 3, 3g for an eligible Normal Lesser anchor with a companion and free space. The passive applies whenever Arc has an active recipe, including one formed before Tier 3; native shape/color abilities, opening Arcane cohesion/base stats, recipe choice/availability, trigger frequency, caps and weakening/loss on companion death remain unchanged. No effect outside an Architect battle or on an opponent without Arc. Existing Greater reinforcement and living-companion scaling multiply normally. Architect descriptions and First Blueprint Journey lesson updated. Multiplayer version check advances to 0.15.27 for balance compatibility; saves remain schema-compatible.

Validation: actual scoped coefficient fixture checks 9 rate/living-companion cases, sides, two Arcs, disabled Architects, Speed exclusion and scope restoration; previous Journey/Expedition/Arcane/offline/save regressions and native prepare pass. Hosted browser preflight checks 60 recipes × 3 evolutions × 3 living-companion states (540 checks), 64 paired 3s/5s examples, nonrecipe identical replay and unmodified Fury opening stats; Journey workshop preflight reruns. This is a targeted balance sanity test, not a full roster rebalance or physical Android verification. Android versionCode 41/versionName 0.15.27. Flat ZIP Formations-v0.15.27-Arc-Amplification.zip (local SHA-256 f443797c2935c54e5bfe12c6d42f7b544598eede215c2453924f617c0cb6022a); 171 offline hashes and 172 runtime entries.

## Previous notes

# v0.15.26 — Journey curriculum and deliberate Expedition movement

Baseline v0.15.25 main/development 2b316bdb8c08b87c8fa1700ff499bc4fa81f8337. Expedition victory no longer moves the player onto the defeated enemy tile. Consuming the foe, rewards, healing, retreat movement and genuine adjacent ambushes unchanged; enemy behind defeated foe can only ambush if it actually approaches the original current hero tile.

Journey audit: see JOURNEY-AUDIT-v01526.md. All 71 original encounter IDs and earned stars preserved; 8 optional mode-specific lessons added (79 total/237 stars). Shared current evolution economy and split rules, Rainbow and Arcane inheritance clarified, three-primary Brown and full Tertiary/Support/Wild matches, all 16 released Architect powers taught and current Architect drafts/caps used. The 168-star badge is preserved and a 237-star badge added. New Journey starts version 4; previous in-progress version 3 definitions retained, including old puzzles and six-player checkpoint. Existing 7s saves still legacy-only. No changes to standard Arena mechanics or multiplayer.

Verification: 79 source-defined stages, all star goal handlers and eight champion paths, released Architects, exact mode pools, legacy definitions, stay-on-victory 8 regression groups, prior camera/discovery/Arcane/offline/ambience/save tests and native preparation. Hosted Chrome preflight must initialize current encounters, solve curated workshops and test real mode abilities plus a live battle chain before publication. No physical handset, APK compilation, exhaustive campaign difficulty or full-playthrough test. Android versionCode 40/versionName 0.15.26. 171 offline hashes, 172-file flat ZIP Formations-v0.15.26-Journey-Curriculum.zip (local SHA-256 c4da6538ed2519da38dd967f668acbc998406c32f193b5e4ea9d99f671011bd9).

## Previous notes

# v0.15.25 — Combat world turns and sticky camera

Baseline: v0.15.24 main/development d5dc95adf2c42f48d2ac0f7a940cc3d72caf6471. Each resolved native Expedition attack round (including the automatic opening and final blow) advances the overworld patrol clock once, excluding the engaged enemy. Mobile patrols within existing pursuit range use their usual movement patterns, never enter the player tile mid-fight, and finish their visible hop before attack controls re-enable. Stationary guardians stay in place; normal world travel is unchanged. After victory or retreat, a living adjacent foe can ambush first; resolve only one encounter at a time, queue earned loot/anchor offers through the chain, and preserve retreat wounds, four-turn cooldown for the fled foe and invisibility. Flee is available when a physical retreat exists even with other enemies nearby; co-located enemy still needs an open neighboring road. Notice explicitly says High ground · +10% HP on arrival and after battle/retreat; combat opening labels and existing fortification benefit retained.

Camera: smooth dead-zone follow starts enabled and intentional pan/zoom (not ordinary tap or slight gesture jitter) disables it until tapping the hero. Explicit hero hit target enabled through SVG overlay; programmatic scene centering does not restore follow. Pinch anchor, touch suppression, keyboard/wheel zoom, bounds, reduced motion and Kingdoms retained. No combat balance, save version or multiplayer changes.

Validation: real-controller fixtures for simultaneous patrol movement, no overlapping/mid-fight attack, victory/retreat chaining, cooldown/veil, physical flee, high ground, loot, automatic opening/final round, duplicate callback and input lock; camera follow/manual mode, hero target, gesture cancellation and reduced motion verified. Previous movement/discovery/Arcane/offline/ambience/save regressions pass and native-prepared bundle tested. New development Chrome preflight plays a seeded two-patrol chain before publication; physical handset and native APK not tested. All 171 offline hashes, 172 flat ZIP entries. Android versionCode 39/versionName 0.15.25. Artifact Formations-v0.15.25-Patrols-and-Camera.zip, local SHA-256 c122eb08107df7ddfc08fdde5f288259273d5f53f76c27390ec9d8a9e7099742. v0.15.24 browser benchmark passed at 60 FPS old/new across regions (3× CPU-throttled 412×915 Chrome, Actions 51121294736).

## Previous notes

# v0.15.24 — Living Expeditions

Baseline: v0.15.23 main/development 7f8f41ac840dc482bcaac19800b7b8669a508f02. Expedition-specific terrain decoration: Seedling Grove evergreen canopies breathe while small flowers emerge and fade; Ironroot mountain clouds drift slowly; Confluence reeds sway, lilies bloom and water ripples; cavern walls have region-tinted glimmering crystals. Existing route geometry, fog, markers, tiles, movement and combat are unaffected; Kingdoms, Journey and Arena retain their original rendering.

Performance: transform/opacity only on at most 16 groups selected from current sight with deterministic phases and terrain diversity. Inactive and remembered artwork is static, no new requestAnimationFrame or timers, cached terrain strings, no new asset downloads, no pointer targets, reduced motion removes animation and in-world dialogs pause it. Validation uses actual terrain helpers, embedded JS syntax, movement/camera/notice/Arcane/worker/save regression, web and Android preparation, 171 offline hashes and 172-entry flat ZIP. Node fixture measured ~0.06 ms/iteration for selecting and building 16 effects (not measured FPS). Development Actions preflight compares actual v0.15.23 vs v0.15.24 on 412x915 Chrome with 3x CPU throttle, idle and panning, all 3 regions plus caverns; publish only after passing. Real handset performance and APK compilation not established. Android versionCode 38/versionName 0.15.24. ZIP Formations-v0.15.24-Living-Expeditions.zip, local SHA-256 28cbcf4138298a9276f3bbd9284eb72edb91681d40d8b7c3b861285f71f204e0.

## Previous notes

# Current v0.15.23 maintenance
- Done: Expedition scroll-gated Arcane recipes, region progression, merchant stock, illustrated anchor previews, verified main-menu update flow.
- Next: playtest scroll availability and affordability; observe phone update experience.

# Current v0.15.22 maintenance
- Done: arrival hints for interactive ground discoveries, accurate locked/passive notices.
- Continue existing roadmap below.

# Current v0.15.21 maintenance
- Done: expedition post-turn camera dead zone, pinch zoom and map button removal.
- Continue existing balance and progression roadmap below.

# Current v0.15.20 maintenance
- Done: expedition fullscreen, instant target tap, moon diagonal ambush animation and triangle two-space dash.
- Continue hands-on playtests, economy and dungeon progression below.

# Current v0.15.19 maintenance
- Done: keep highlighted Journey, remove subtitle from home only.
- Continue existing roadmap below.

# Expeditions — v0.15.17 roadmap
- Done: tactical recovery, streamlined battle controls, targeting/taunt, recurring patrols, high ground, single-use merchants, road bypasses, Arcane guide/previews, drop and gold changes, shared color tuning.
- Next: hands-on full runs and balance economy, harder patrols, dungeon pathing and boss difficulty; native device tests; broader Arena and multiplayer regression; old-save migration.
- Retain 1:29 Expeditions overworld, 1:37 Kingdoms overworld, uninterrupted combat music.
- Reconcile adventure ZIP with development before release.

- Done: stable collapsed-size camera, hero tap centering, Vermillion -6%.

- Done in v0.15.18: alternate modes separate from main Journey; non-blocking first battle controls hint.


## Retained pre-Expeditions roadmap

# Formations roadmap — as of v0.13.8.66

## Completed initial audits
- GO 1: color composition, paired tribe-on/off tests; retire generic color bonuses.
- GO 2: controlled geometric mirror matches and Arcane screening; retain geometry coefficients.
- GO 3: split/merge/fusion and crafting economy screening; keep current prices and one-time split restrictions.
- GO 4: four full CPU Arenas, preliminary economy pacing, mixed compositions and AI preference investigation. Small sample; not definitive.
- Follow-up: permanent standard-Arena color-bonus retirement; obsolete CPU color preferences removed.
- Arcane follow-up: .62 targeted Greater Arcane reinforcement; all 60 standard recipes screened in reported 2,880 battles. Individual recipe sample is small.

## Next workstream: Arcane competitiveness
1. Investigate weak Greater recipes: Blazing Ricochet, Emerald Constellation and Living Bastion; measure actual trigger frequency, contribution and reliability.
2. Improve their individual abilities where justified, rather than blanket stat buffs. Preserve readable identity and natural counterplay.
3. Retest in both 3s and 5s at matched investment, across Normal/Gold/Platinum where eligible; compare to geometric and other Arcane formations, with varied colors and opponents.
4. Recheck strong recipes and late-game 5s Arcane prevalence; check actual crafting gold and opportunity cost, mixed armies and CPU ability to pursue recipes.
5. Broader Arena and individual Architect balance testing; improve CPU tertiary crafting evaluation. Physical device and live multiplayer checks remain outstanding.

Treat these as proposed next milestones, not changes already approved or completed. User requests override sequence.

## Completed UI maintenance
- .63 simplified Arena Arcane recipe popup; .64 fixed recruit-drag layout shift. Arcane balance milestones above remain pending.

## Natural balance beta — current priority
- .65 implements natural attack-style counterplay and targeted primary/support balance changes, plus versioned multiplayer and offline cache. Ship as a development beta for hands-on play; do not block progress on exhaustive simulation coverage.
- Next: collect practical player feedback and address severe outliers, gameplay bugs, unclear descriptions and economy issues as they surface. Larger controlled research is optional when a specific balance question warrants it.

## Natural balance clarity .66
- Completed: replace old fixed color-counter instructions in guides, Arcane help, recruit descriptions and Journey; remove counter-color lesson gates without changing encounter IDs. Keep natural attack-style counterplay.
- Next: practical playtesting and targeted fixes; no further broad balance research required before play.
