## v0.15.80 — Enemy retreat recovery
Unresolved foe retains exact surviving slot HP (absolute cap plus fraction) and fallen slots after Flee, even on reload/re-engagement. First safe spent world turn heals half missing toward original or Black Hole field-adjusted maximum (revives fallen halfway), second restores baseline. No menus/reload/combat-round healing or rewards; stationary guards and bosses remain. Native and actual mobile Flee/reload/scout/walk/wait tests verified. No global balance changes.

## v0.15.79 — Patrol density, fusion and Crown Crest
Ordinary initial patrols 873→436 across 192 seeded floors (49.94%); 323 mandatory guards/bosses unchanged, all other event IDs stable. Ordinary reinforcement cadence 20 actual spent turns, cap four surface / three Astral surface / two depth; original ten-turn Alpha/ritual checks retained. Existing explored floors preserve their placed enemies; unvisited and future floors thin. Normal fusion drops restored to 5%, evolved odds unchanged. Crown Crest keeps trianglecrest ID, existing rolled attack but now applies to Triangle and Pentagon. Package as verified Actions backup rather than retry denied Release endpoint.

## v0.15.78 — Persistent Expedition merchants
Merchants no longer disappear on closing. Existing consumed marker migrated without touching stock keys or purchase counts. All goods retain finite initial stock and sold-out UI; revisit and reload do not restock. Actual mobile legacy save resumed, walked away and back, bought all 28 remaining stocked items, and reloaded sold-out shop. Updated relocated-patrol ritual fixture to use real positions.

## v0.15.77 — Safe Expedition entrances
Each entrance keeps two independent four-step escape routes with onward continuation; minimally add roads only when needed. Mobile patrols near arrival are relocated without removing identities/rewards to eight or more path steps, first visit gets three spent turns of localized grace (no battle, no reset on return/reload). Tested 288 floors and actual mobile return into three adjacent Triangle patrols. Gates and merchant routes preserved.

## v0.15.76 — Combat playback and camera
Expeditions 1×/3× attack animation setting persists; 3× replays the exact same simulation frames. Triangle second step follows first cardinal vector. Discrete zoom (32/52/88 pixels), pinch ignored, manual pan/Center retained. Mobile Chromium benchmark 2647→943ms on 9 identical frames.

# v0.15.75 — Support Gear
Baseline v0.15.74 main cad16897e82519d2390795f26a54b70038fa76dd. Three targeted passive gear IDs beyond ordinary40 and active4: Rare Mercy Mantle White-family armor HP4–6%, splash guard7–10pp; Legendary Obsidian Plate Black-family armor HP8–11%, reflect7–10% direct damage additive with native Black; Rare Rootbound Sigil Brown-family charm HP5–7%, vamp4–6pp. Targeted chest gear replacement only if no active offer at seeded 5/10/12/14% by region; Ironroot+ extra shop20%, unique key and Rare17/19/21g, Legendary Confluence/Marsh22/24g only. Legendary 20%/30% of special support options late; no standard or Alpha drop pool expansion, existing keys/rolls unchanged. Native family-limited HP and counter/lifesteal verified (Mercy30.375→31.894; Obsidian68.344→74.495/counter0.6→0.8; Rootbound vamp40.375→45.375%). 48 maps/12 full exploration samples: 10 chest, 5 shop, 3 Legendary, 10/12 at least one support gear offer. Actual mobile late Legendary merchant price, purchase, equip & reload roll preserved. Android versionCode89, multiplayer wire unchanged.

# v0.15.74 — Arcane Mastery
Baseline v0.15.73 main 71d9853918d91bf3d0192abcfda1bf07d2f34b6f. All 64 native recipe IDs mapped to explicit root-family mastery perks; initial fully assembled learned recipe on first actual victory earns once, variants share root, no survival requirement. Anchor-targeted 2%/percentage-point perk follows stable original recruit ID through party reorder, shape, color, evolution and recovery; replacement forfeits anchor perk but mastery stays earned, no re-award. Select support recipes +1%/point whole party, weighted cost by 3/5 slots; 15-point total per run, partial/cap clearly labeled, no Arena change or hidden disclosure. Recipe scroll/merchant/library/reference details and party mastery ledger. Native attack 10.125→10.3275, penetration 0→.02, vamp 0→.02, splash 5.3→5.7, protected splash 5.3→5.1, multi 15.4→15.9; actual mobile victory/reload/reorder passed. Android versionCode88, wire unchanged.

# v0.15.73 — Arcane Discovery
Baseline v0.15.72 main db452ef6acf259d6978d4b7694179be2b46732ae. New-run scrollRandomV flag: two distinct seeded floor opportunities per region, occasional third (~30%), early Grove one accessible Lesser opportunity but randomly Fury/Pulse/Lunar, wider branch path-distance distribution, no fixed final Star. Grove merchant 1–2 random visible recipes, later 2–4, stable stock keys. Native explicit hidden metadata; hidden recipes excluded new normal ground and public merchant until discovered, existing optional keyed libraries retain legitimate hidden mechanism, old active layout and learned keys unchanged. 80 actual replay-enabled maps 187 normal scrolls, 53 with two/27 with three, early anchor varied 7 Pulse/10 Fury/3 Lunar, 3/20/15/14 distinct recipes by region, 7 actual hidden library maps. Mobile scroll illustrated actual anchor, learn persisted after reload and public merchant did not reveal hidden recipe. Android versionCode87, wire unchanged.

# v0.15.72 — Black Hole Charm
Baseline v0.15.71 main 7b1b94cc697fc6f4d2efe6198faa42c2f084ff7f. Rare Ironroot+ fourth active item in separate pool; modest exact Black Circle +5% HP passive. Arm only equipped with living Black Circle; 3 actual walking steps triggers dark animation and radius2 walkable-path blast, reduces optional groups by 30 points starting max HP with 35% nonlethal floor, pushes eligible ordinary/Alpha patrols, stationary treasure guards only wounded and mandatory guardians/bosses immune. No kills or free loot, wound persisted by enemy ID+spawn salt and applied to native battle starting HP; merge preserves wounds and consumed/region clears. After blast, 30 equipped eligible actual walking steps recharge; waits, menus, battle and unequipped/fallen pause; Recharge Potion cannot refill it. Real native opening enemy HP exactly 70%, mobile movement/reload/knockback/recharge passed, original 40 normal gear IDs remain. Android versionCode86, wire unchanged.

# v0.15.71 — Active Field Gear
Baseline v0.15.70 main a34523e036925956becfc36d1cc4372b57c816e9. Three rare optional field gear IDs beyond original 40: Emberbrand Red-family weapon Fire Stomp (repels optional patrols, 1 spent turn), Tidal Ward Blue-family armor Slipstream (one adjacent optional patrol passage, normal safe movement, no guards/Veil stack), Wayfarer Spark Yellow-family charm Dash (two legal revealed movement steps, interrupted normally). One persisted charge per item, matching living ally, NoGear disabled, no re-equip/reload/duplicate refill. Recharge potion restores one charge to selected equipped item. Seeded chest gear replacement 12% Grove /10% later, Ironroot+ 24% extra rotating featured 17/19/21g, recharge 10% chest /20% Ironroot+ shop 13/14/15g; 10/12 fully explored seeded routes offered one (15/144 chests, 9/48 shops), early Grove surface seed2654435761 Tidal Ward. Normal pool remains 40, exhausted drop fallback excludes Legendary. Ritual now inherits actual randomly selected donor member color and bounded one-corner contribution to randomly selected host companion, unchanged grades. Real mobile charge/recharge/Fire Stomp/Slipstream/Dash/recovery pass, native rates and gear regressions pass. Android versionCode85, wire unchanged.

# v0.15.70 — Merging Rituals
Baseline v0.15.69 main 99a74a2516df63adeff498bad6b95923e3809d95. At pressure2+ occasional seeded nearby revealed ordinary patrol pair channels for four spent turns, one per floor, no passive time; both optional and exit remains reachable if blocked. Combat with either interrupts immediately including retreat; scouting does not. Completion consumes donor without reward, receiver +1 commander corner, donor-colored companion, unchanged grades, 13% HP premium, one response turn before lunge. Saved countdown/merge and pulsing reduced-motion-aware map runes. Additional 7% late Alpha chance at floor tick120+ if ordinary roll misses; one total per floor, existing path safety, slow Cyclops weighted at stage3+. Distinct non-audio once-per-spawn arrival warning and pulsing marker. Actual mobile scout/idle/wait/merge/reload/interrupt, seeded map and late Alpha rates verified. Android versionCode84, wire unchanged.

# v0.15.69 — Alpha Encounters
Baseline v0.15.68 main 45d5090bcffe97f1210d82fd36f55f41865d5d80. Rare optional solo Alpha Dusk Bat (stage1+ Purple Triangle, alternate two-step dash), Mire Slime (stage2+ Spectral Square, one step every two turns, durable), Umbral Cyclops (stage3+ Umbral Hexagon, one step every three turns). Seeded 8% stage1 / 13% stage2+ eligible reinforcement opportunities starting tick20, cap one per floor, first Grove surface stage3+ only, placement >=7 path steps from player and entrance with exit reachable if removed. Normal grade, modest threat-scaled enemy stats, guaranteed bonus equipment/shard/consumable but no altered fusion drop, actual solo in 5s and save/rebuild. Alpha scout and distinctive map/battle geometric art tested in mobile Chromium plus native combat and 10k seeded rolls per stage. Legacy Arcane shop isolated fixture extracts actual Love rarity helper; fixed ZIP publication preflight. Android versionCode83, wire unchanged.

# v0.15.68 — Love Potion
Baseline v0.15.67 main 3883b08a6fef86d73b0678863cbd12e2a59ebaea. Rare potion: 8% additional paced chest reward, 18% Ironroot+ merchants with one stock and unique key. Prearm or use during combat; one actual random eligible non-boss recruit chosen deterministically from roster; victory offers Normal replacement, exact shape/color match may instead award one regular fusion element (not Unfused), or decline. No free evolution, no duplicate action, retreat/defeat forfeits, chained ambush defers queued offer, completed offer persists across reload. Actual mobile prearm/reload, victory offer/reload, merge, in-battle action with no immediate extra turn, replacement and retreat; native rare supply, downgrade, exclusive reward and chain tests pass. Android versionCode82, wire unchanged.

# v0.15.67 — Treasure Guards
Baseline v0.15.66 main bdacb61dfe3d826d2d5d81446b744f25c89964d8. New optional treasure guards use the same floor-entry threat snapshot as ordinary patrols plus a bounded premium: one extra commander corner or support/secondary colors; late 25% both, occasional tertiary commander. Grade distribution and loot rules unchanged, existing visited guards frozen, mandatory guardians/bosses/lever guards unchanged. Native representative combat, 1500 same-seed Red guard/patrol comparisons, 3600 regional palette/3s and 5s comparisons, actual mobile Veil/treasure interactions passed. Legacy non-veil extraction fixture now stubs the unrelated Veil helpers so web publishing preflight can run. Android versionCode81, wire unchanged.

# v0.15.66 — Veil Charm
Baseline v0.15.65 main 2d3ab51180849e3a3732205c0ec3da38ab6d710c. One-use altar now grants portable charm, activated from consumables. Two enemy slips or twenty actual movement steps, whichever first; waits/menus do not spend movement steps, patrol pursuit/spawn and threat continue. Ordinary patrol/treasure guard slips retain enemy, no battle reward or gold; overlap departure grace avoids duplicate charging, new interception consumes one slip. Valid gate-specific pocket permit survives final slip until chest claim or return outside; mandatory guardians, bosses, lever guards, keyed vaults excluded; old saved invisibility duration remains. Active countdown shown in HUD, save/restore validated. Charm excluded from random potions/merchant stock to preserve supply and keys. Actual mobile pickup, activation, ordinary and intercepted passes, safe recovery, last-slip guarded chest, expiry and mandatory battle tests plus native tests passed. Android versionCode 80, wire unchanged.

# v0.15.65 — Recovery and Fusion
Baseline v0.15.64 main e3082fd7a75df9577db092aadfbc0c30cd9efe40. Expedition wounds and downed slots persist after every victory and retreat; first actual safe movement recovers half missing HP (downed revived 50%), second finishes, no heal on waiting/menu/interaction/portal/forced retreat/ambushed steps. Saved stages, recovery reset after combat, across region transitions. Fusion Gold costs 3 matching regular, Platinum 3 matching greater, shape crafting still 2; 3% Normal fusion drop, 15pp Gold and 25pp Platinum per fused enemy, same shape and tier, chests/other loot preserved. Grove regular Circle 4g and Moon 6g, two each, no Triangle; subsequent regions/stock keys and old purchases unchanged. Native and actual mobile chain/recovery/ambush/reload, merchant/purchase/fusion/20k seeded drop tests pass. Android versionCode 79, multiplayer wire unchanged.

# v0.15.64 — Run Pressure
Baseline v0.15.63 main b59e60912af0177ff88addebd4ba38aa5bc75a8c. New Expeditions use three total floors per region, original bosses and final dungeon visuals/music, old active layouts untouched. Persistent threat=max(spent turns, victories×8, actual earned battle gold×6); tiers 0/20/65/125/210/300/420/540. Ordinary patrols snapshot pressure on first floor entry; fresh reinforcements use live pressure, shape ranges 1–2 to 6–8, Gold initially 0 then 15/23/36/50/55/45%, Platinum 5/12/25% in last three tiers, companion evolution only late, reinforcement multiplier capped 1.36. Existing explored floors of migrated saves retain old opponents and use spent-turn history; historical battle earnings unavailable, begin new counters at zero. Thematic bosses, guards, arcane, regional stock preserved. Battle gold now exact half old award with saved half-gold remainder; starting wallet/prices/other loot unchanged. 48 new maps reachability, 10k seeds/stage, native gold/counters/anti-farming and actual mobile floor transition/reload tests pass. Android versionCode 78, multiplayer wire unchanged.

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


### v0.15.81 — Recovery breathing room
After a victory without an immediate ambush, nonadjacent ordinary patrol pursuit pauses for two spent world turns. Adjacent ambushes, special enemies, direct fights, and the global threat clock remain active; waits consume the pause and never heal the party. Grove ordinary enemy shard chance is 12% (formerly 8%), taking the extra 4% from the no-drop interval only. The first four total run wins each grant +1 spendable gold if an ordinary Grove enemy; threat uses baseline gold plus victories, no changes to fusion, gear, essence or guard rates.
New Expeditions runs also start with one basic healing potion; existing saves are unaffected.


### v0.15.82 — Sunny pocket coach
Tap Sunny in ordinary 3s/5s Arena recruiting for a concise current formation effect naming its actual commander and shape abilities, next affordable purchase/reorder, and alternative build using displayed offers and public previously revealed scouting. Native formation resolver and strength estimates, not battle win predictions. No automatic action and no undiscovered hidden recipe preview; detailed advice, Build Paths, Legend, Journey and Speed retain their existing routes. Expand the seven-line formation cheat sheet for a quick reference.


### v0.15.83 — Five-piece geometry payoff
Complete standard five-piece formations get +20% formation-derived bonus magnitudes only. Resonance +9% per surviving ally (36% max), Alternation +18% per follower (72% max), ladder/pyramid sharing 18% per living link. Ordered 5s Arena formation-only starting-stat cohesion changes 3%→3.6% and pattern pool 5%→6% (minimum 1.5→1.8 average Normal, proportionate evolution); no global base stat change. Three-piece, incomplete, plain freestyle, Arcane, and Speed rules unchanged. Hard aura caps unchanged. Architect specialization multiplies new eligible base; text synchronized in Sunny, Book, Legend, Journey and Expeditions.


### v0.15.84 — Local ladders
Standard five-slot Arena and Grand Expeditions can form the longest contiguous 3- or 4-piece ladder (leftmost tie), with 30% or 20% native ability sharing per living link. Only actual ladder members borrow abilities; native aura coverage remains normal. Complete five-piece pattern takes precedence (18% per ladder link, full five bonus), active Arcane suppresses local geometry, Speed and 3s unchanged. Gaps/fallen slots cannot bridge a new ladder at combat start and existing donor links cease when a donor falls. Existing Arena partial stat groups unchanged; no full-five premium for local ladders. Sunny, Book, visual links and Grand Expedition sidebar match the native controller.


### v0.15.85 — Arena defaults and Dilation
All four standard Arena presets and Speed Arena fresh defaults are 3s (standard 100HP); existing explicit 5s preferences and saved/current matches remain unchanged. Mode switches update the underlying multiplayer host shape and HP settings without saving default choices as intentional edits. Speed keeps eight contestants. Dilation price 4g→3g in shared Architect choice and execution, CPU affordability threshold respects actual cost, normal roster membership unchanged.


### v0.15.86 — Arcane preset label
Correct stale fixed-preset menu label from Arcane off to Arcane on. Actual preset engine and multiplayer host already enable Arcane; no gameplay/configuration change. Verified actual Architects entry and Arcane recipe panel, host rules, native Arc power and Fury Engine.


### v0.15.282 — Strongholds prototype
Standalone two-player tactical draft and beacon control, independent of all Arena/Expeditions/Bounties career saves. Shared 20 basic shape cards, then six alternating Advanced/Wing specializations, then 30 finite compatible weapon cards with a lawful reserve fallback. Each player may choose or skip one equal per-round Fusion/Wing/Weapon/Advanced upgrade. Secret Capture/Guard/Hunt/Support orders are locked before both reveal (online salted commitment and validation); deterministic native map combat executes automatically. Hold the center uncontested after both sides act (first round is deployment), first five control points; 24-round cap uses score tiebreak, exact tie draws. KO misses the next entire own turn, then respawns at home with full HP/MP. Same-device pass-and-play and independent PeerJS room code/host-authoritative online transport. Real external PeerJS CDN unreachable in test executor; paired transport browser and protocol tests are controlled rather than external NAT verification. Recruit replacement remains future scope. No global combat or progression changes.

### v0.15.283 — Strongholds CPU practice
Separate CPU practice save and menu entry. Human chooses only own draft, specialization, gear, upgrades and secret orders; CPU uses only public canonical state to choose its own legal cards and orders. Same native automatic combat, no changes to local/online or Bounties. Three complete seeded native matches and actual mobile complete match/reload verified.

### v0.15.284 — Siege experiment and simplified Strongholds
New Strongholds Control and Siege matches draft only three basic recruits per side from the shared pool, then lock secret orders. No initial specialization or weapon-selection phases; deterministic legal primary starter gear is automatic. Fusion, Wing or Advance choices affect one own recruit at a time during equal between-round planning. No weapon upgrades in new matches. Previously revealed orders remain selected next round; new sealed orders remain private. Marker-absent old matches retain their previous staged preparation and exact gear/upgrade rules; new rooms reject outdated clients cleanly.
Siege is a separate experimental CPU/local-only mode with independent saves: 12 HP home crystals, two physical lanes and actual automatic NPC wave fronts, simultaneous wave clash and breakthrough at round end, 1–6 damage on reaching enemy home, next-wave HP bonus only for sustained uncontested center at both side-turn ends. Guard reduces incoming siege damage. Recall and Switch Lane consume a full recruit action and use legal movement (repeat if not reached), home-only living recruit upgrades use banked equal +1 credits per full round. Seeded randomized initiative seat assignment; fixed native side0→1 execution retained for wing timing; no claim PvP balance solved. Win by destroying crystal, round24 higher crystal HP or exact tie draw. No existing single-player save/combat or Control objective changes.

### v0.15.285 — Field-first order planning
Strongholds Control and experimental Siege order planning now shows the exact public 7x7 field, or a read-only native deployment preview before round one. Tap one own unit on the field or one of three compact portraits, then its one current order set. Enemy tap shows public HP only. Prior revealed orders stay selected; other new orders remain sealed. Map and lock button verified together on 320x568, 320x720 and 390x720 portrait; no native rules or saves changed.

### v0.15.286 — Siege contextual destination and farming trial
New Siege matches only use one choice per recruit per round: MOVE to a named node (left lane, right lane, center, home, retreat) along exact legal paths with a route/ETA preview, or ACT in place. Move spends whole action even at arrival; no opportunistic roaming/attack. Lane contextual Farm directly deals 1 enemy wave HP (2 Platinum), only when enemy token in reach; Aggress attacks local enemy recruits, Base/Retreat move; beacon Contest/Defend; home/transit safe defensive/support/deploy choices. Wave spawn opportunities odd completed rounds1/3/5 etc, missing tokens only; existing tokens advance/clash each round. Farm can destroy actual enemy token and allow surviving friendly wave breakthrough; no generic non-Farm pressure, no damage if enemy wave disappeared. No direct crystal damage from Farm. UI shows legal context, named map waypoints and visible route/ETA, next spawn and actual wave HP. Old marked .284 or .285 Siege retains prior orders/waves; Control unchanged. Full native and complete actual mobile CPU match passes; symmetric CPU samples may draw at round cap, experimental balance. XP/gold and role guidance pending separately.

### v0.15.287 — Siege economy and optional balanced-role guidance
Fresh Siege economy only: team starts 3 gold; actual Farm final-clear gives credited recruit +1 XP/team +1 gold, actual native credited enemy KO (including counter) +3 XP/+3 gold. No round stipend, no duplicate reward per life, uncredited damage excluded. XP thresholds 0/1/2/4/6/8/10/12/15/18 for Lv1–10, cap18 XP; deterministic half native class-growth rolls and trained respawn retain growth. Gold home-only Fusion 3/5, Lv10 Advance 4, one choice per full round; no Wings or weapon upgrades. Lv2 defensive eligibility, Lv6 ultimate eligibility, six level3–5/7–9 banked spec points, Lv10 one mastery eligibility tracked; actual class-kit/spec effects pending .288 (no inert spend buttons). Draft optional Tank/Damage/Healer role badges and missing-role suggestion; no force, nonhealing support distinct. CPU role-aware, actual gold/XP. Mobile actual full match with XP/gold and no Wings; previous Siege/Control and Bounties saves unchanged.

### v0.15.288 — Siege class kits, cooldowns and specialization
New Siege kit marker only. All 20 normal/flipped classes have exactly three actual class skills: Attack Lv1, Defense Lv2, Ultimate Lv6. Select Skills from the current recruit's compact order panel, inspect locked/ready/cooldown, pick highlighted actual local target and preview native HP/effect. One committed action; no movement or MP cost, basic attacks/Farm/Move unaffected. Native attacks/counters/guard/heal/inspire/taunt, real class-specific effects, no free extra action. Attack cooldown one intervening round, defense one or two, ultimate three; cooldown survives reload and respawn. If target no longer legal, action spent but no cooldown/retarget. Six banked Lv3–5/7–9 points can be freely allocated one at a time at home to normal Attack/Defense (+8% each); Lv10 Advance costs4g and chooses one Attack/Defense/Ultimate +20% mastery, no fourth active. Fusion potency remains meaningful and no Wings. Existing marker-absent .287/older Siege, Control, Bounties unchanged. Native 60 class skills + actual full integration/counter/XP/spec/CD/target loss; mobile complete match with selected skills and visible cooldown (draw at round cap, experimental balance).


### v0.15.289 — Siege towers
New Siege matches only: four 8HP towers. Each intact tower stops opposing waves and fires for 2 wave HP per round. A legal in-range Aggress escort spends its full action; surviving arriving wave supplies the tower damage, with no stacking or bypass. Crystal damage begins on subsequent steps after destruction. Front waypoints and tower HP on field; prior saves unchanged. Native and portrait browser tests in migration/v015289.


### v0.15.290 — Action Clocks combat experiment
Alternate Modes → Combat · Action Clocks. Independent fixed mirrored Circle/Moon/Triangle 3v3 CPU duel. Shared charge 100, +9/sec, movement costs ceil(0.6 × distance), real continuous speeds14/10/12 units/sec and no-refund Stop; concurrent trips, collision and visible both-side routes. Stationary units automatically basic attack (free, own cadence), telegraphed fixed impacts can miss. Circle Quick Slash 360-degree AoE and conditional timed basic Parry; Moon ranged Moonshot and Ward nearby allies; Triangle Piercing Strike and ally Rally Shield. No draft, level, loot, respawn or other-mode changes. Simulation pauses when hidden, independent local resume. Native deterministic full CPU mirror and actual mobile touch tests in migration/v015290. Physical phone/online not verified; CPU only.


### v0.15.291 — Action Clocks touch aim
Hold a targeted class skill, drag to the board and release on a legal target, or keep tap-then-target fallback. Live true hit footprint, valid/invalid color, Moon crescent and Triangle point glyph within actual hit geometry. Cancel/invalid no charge or cooldown. Circle self slash and conditional Parry remain tap instant. CDP touch tests confirm both targeted skills, invalid/cancel and fallback. No native balance changes.


### v0.15.292 — Clock Duel practice and pace
New duels default Beginner (Hard remains available; legacy saved duels retain original rules). Beginner uses less frequent decisions, 1–2 second public telegraph reactions, deliberately imperfect aiming and rare dodge attempts. Both new difficulties use half travel speed (Circle7, Moon5, Triangle6 units/sec) and +50% charge cost for deliberate movement/skills, same basic cadence and charge recharge. Rally Shield one tap automatically shields a nearby eligible most wounded recruit, self fallback; Moon Ward, Quick Slash and Parry remain immediate. Directed Moonshot/Piercing Strike retain touch aim. Native and mobile verification in migration/v015292.


### v0.15.293 — Clock Duel practice range
Separate Combat menu Practice range · Sandbags, independent save and reset. Fixed Circle/Moon/Triangle, actual normal fresh movement/charge/skills and stationary dummies with 80/90/100 HP. Dummies never act or retaliate. Real KO respawns after 2 seconds, no duel end. Native six KO/reset and actual mobile hit/reload/reset verified; normal duels unchanged.


### v0.15.294 — One-on-one and real charge
Combat 1v1 battle: choose mirrored Circle, Moon or Triangle, Beginner/Hard, independent save/rematch. Native fixed-angle Piercing Charge replaces stationary line in new matches: 1.2s windup, actual 42 units/sec dash, 24 damage once per swept target, 1.5s stun and up to 7-unit bounded knockback, interrupted commitments/cooldowns preserved. Directional target release beyond reach casts fixed legal endpoint; placed Moon AoE remains constrained. Direct recruit drag-to-move with exact preview, cancel/invalid spend none. Faint Moon basic range rings match native 29. Fixed result persistence: finished duel UI no longer accesses removed action controls. Legacy old saves unchanged. Native and actual mobile tests in migration/v015294.


### v0.15.295 — Gradual energy, targeted heal, longer cooldowns
New Clock Duel matches: actual normal movement debits .9 per unit traveled, no upfront charge; no recharge while own normal movement active, then +6/sec. Multiple movers share deterministic budget, Stop retains remaining charge, energy exhaustion stops at actual location. Enemy tap approaches its current position to 92% native basic range (no chase, no enemy inspection, no move if already in range). Special dash and skills retain upfront cost, no duplicate fee. Moon Lunar Mend targeted heal up to24HP within26 range, invalid/full no spend, hold/tap aim; all six specials cooldown doubled, basic cadence unchanged. Existing parked games retain original markers. Native and actual mobile tests in migration/v015295.


### v0.15.296 — Enemy sprite movement drag
Dragging a friendly recruit onto an enemy sprite now resolves the same direct approach-to-basic-range action as normal enemy tap, no occupied-box rejection, no enemy inspection, no move/spend if already in range. Valid/canceled/invalid and targeted skills unchanged. Circle faint dotted basic range ring is exact radius10, matching Moon radius29. Actual CDP melee drag/auto hit and existing controls verified. No native balance changes.


### v0.15.297 — All Clock Duel range rings
Faint dotted noninteractive basic attack range rings for every living recruit on both teams: Circle10, Moon29, Triangle12; passive sandbag dummies excluded. Actual mobile 1v1 shape tests verify exact geometry. No native balance changes.


### v0.15.298 — Overlapping sprite touch fix
Enemy sprites, labels, status/HP and rings are noninteractive visual content, not buttons. Battlefield coordinate hit testing prioritizes nearest friendly recruit in overlap; drag away, ordinary enemy approach, directed aim and friendly target support remain valid. Actual 320/390 CDP overlapping rectangles regression proved selected own recruit, one move, exact gradual spend. No native combat or physics changes.


### v0.15.299 — True short melee basics
New Clock Duel Circle/Triangle free auto basics: 100ms windup then fast fixed nonhoming projectile (45 units/sec, radius1.25, native range10/12, damage10/11 and cadence2.2/2.8s unchanged). Swept first legal victim only, no AoE; actual movement/dodge can miss. Movement/stun before release cancels windup, launched projectile survives later movement/stun. Conditional Parry predicts real projectile threat. Actual mobile short Circle slash/Triangle jab plus impact trace, Moon basic and all specials/old saves unchanged. Native and mobile tests in migration/v015299.


### v0.15.300 — Distinct Circle/Triangle auto identities
Fresh Clock Duel Circle fires three real fixed nonhoming small projectiles at +100/250/400ms, exactly3.333/3.333/3.334 damage total10, same free cadence/range. Moving/stun/KO cancels only unreleased shots, launched independent. Triangle 100ms telegraph hits fixed 60° frontal wedge at range12, initial target11, other actual enemies6.05 (55%), no hits outside sector, same cadence/free. Moon and specials unchanged; historical markers retain old rules. Actual 320/390 three-shot/cleave and native cancellation, damage, Parry, CPU and save tests, foreground effects noninteractive.


### v0.15.301 — Clock Duel 2v2
New 2v2 battle pair chooser, three distinct mirrored class pairs, Beginner/Hard, exact shared energy and combat rules, defeat both opposing recruits. Independent pair save/resume/rematch preserves 1v1, 3v3 and practice. Native six CPU mirrors and real 320/390 all three choices, two-KO finish, resume and other save isolation passed. No balance changes.


### v0.15.302 — Circle directional Dash
Fresh Clock Duel Circle defense is Dash in place of Parry: 32 board units at64/s (~.5s), 24 upfront energy and 5s cooldown, direction aim beyond reach clamps actual endpoint, no damage/stun/i-frames or normal travel fee. Actual continuous swept body/boundary stop, ordinary move can be replaced, enemy stun interrupts, launched basics remain independently committed. New ordinary travel is 50% faster (Circle10.5, Moon7.5, Triangle9), distance energy rate unchanged and special dash/charge unchanged. Older saved duels retain Parry and prior normal speed. Native and actual mobile tests in migration/v015302.


### v0.15.303 — Energy-only Clock Duel specials
New matches remove all six explicit special cooldown timers; shared charge remains the resource, basic cadence unchanged; recharge returns to9/sec while stationary (no recharge during normal travel). Actual per-actor pending offensive windups, dash/charge travel and stun still block overlapping special casts, ordinary movement during Circle/Moon windup remains legal. Instant heal/shield can repeat with enough energy and existing no-overheal/nonstacking rules. Stored special timestamps zero/ignored in new mode, parked older matches retain old cooldowns. Native complete CPU mirrors and actual mobile consecutive Dash/Slash after genuine completion. No other modes affected.


### v0.15.304 — Direct touch combat shortcuts
Double-tap a friendly recruit: Circle Quick Slash, Triangle Shield, Moon Mend automatically heals lowest injured eligible HP percentage (ties HP then id). Moon button same immediate auto target, no spend without eligible target. Hold own recruit and tap field with second finger casts aimed Dash/Moonshot/Charge at that second pointerdown, once per hold, no accidental movement/spend if invalid. Short tap on ordinary moving recruit stops only on release, retains unused energy; committed special travel unaffected. One-finger drag, explicit buttons and overlapping friendly priority retained. Actual CDP two/three contacts, all six skills, invalid/full/no spend, prior UI regressions pass. No native combat changes.


### v0.15.305 — Team Fight
New standalone Team Fight supersedes visible Action Clocks entry. Movement and specials spend no energy, individual six-skill cooldowns restored, 50–200% saved simulation speed slider, 1v1/2v2/3v3 and sandbags independent save keys, mobile box select and stable-offset group movement, on-field Deselect leaves travel intact. Historical Action Clocks engine/saves retained and regression-tested. No Arena, Bounties or Siege rule changes.


### v0.15.306 — Team Fight tuning
Fresh Team Fight default speed75%, Circle basic 14 range, Lunar Mend only other injured allies. Saved previous speed and combat rule markers preserved. Historical stale CI fixtures corrected for secondary gate, legacy color matrix and gesture timing; no unrelated game rules changed.


### v0.15.307 — Team Fight precise enemy approach
Enemy approach assistance is now limited to the actual 2.5-unit physical body radius; tapping or dragging near enemy sprite edges uses literal ground movement. Friendly hit priority, collision, and skill targeting remain unchanged. Actual 320/390 touch tested.


### v0.15.308 — Team Fight nonblocking recruits
Team Fight recruits may cross and occupy exactly the same coordinates; normal/group movement, Dash/Charge and knockback no longer body-block. True board limits and damage geometry retained. Existing Team Fight state migrates on Resume. Direct drag on an enemy is literal; tap center still approaches. Compact friendly portrait selection resolves stacked units. Actual phone-size tests and native regressions passed.


### v0.15.309 — Team Fight fresh battles
Normal Team Fight no longer saves live matches or offers Resume, including practice and all team sizes. Previous archives remain intact; internal historical test view retains compatibility. Speed and solo/pair difficulty setup preference is saved separately. Fresh matches/rematch/reset and exit/reload verified at 320/390.


### v0.15.310 — Team Fight capture and new classes
Team Fight five-class custom mirrors (1/2/3 picks) with optional central Capture Point: hold uncontested20 sim seconds, capture-only full-HP home respawn6s and cooldowns elapse normally. Square Gravity Pull (radius21, damage10, pull14; hold second tap350ms) and Steel (75% DR for3s quick doubletap). Ring Shockwave (radius13, damage17, radial push7) and Rolling Rush (directional speed30, damage16 once per enemy, one wall bounce then stop or manual Stop, cooldown9s starts end). No active match saves; other modes unchanged. Actual 320/390 controls and complete Capture match verified.


### v0.15.311 — Team Fight Pentagon and passives
Pentagon (70HP, range18, damage8,1.5s cadence projectile) Momentum on landed basics max10 +4% basic damage/+1% move each, expires2.5s; Surge 4s+50% attack rate/CD10s, Quickstep12/CD6s. Circle full landed burst +15% move2.5s; Moon landed basic heals other nearby injured ally4; Triangle +8% nearby ally basic; Square intrinsic12% DR, Steel overrides; Ring20% DR while rolling,100HP (previous95). Six selectable, capture resets new timed buffs on KO. Actual 320/390 and native and prior mode regressions passed, no other mode changes.


### v0.15.312 — Team Fight Ninja Star
Seventh class 68HP, range29 basic7 projectile1.8s cadence. Doubletap Ricochet empowers5s and one basic reset; two nearby distinct bounces60/35%. Every landed basic and bounce marks6s. Long directional Shuriken range48,20 normal/26 marked consumes mark and pierces, stops first unmarked, no repeat; 600ms projection then actual travel. Capture KO clears marks/buff. Actual mobile marks and visible projectile, native aligned26/26/20 and miss, prior native/mobile Pentagon intact.


### v0.15.313 — Team Fight Lightning Bolt
Eighth class 78HP, base26-range single projectile7damage/1.9s, +1.5 range per landed primary max6→35, expires4s; actual range drives ring, targeting, projectile and CPU. Quick Chain Lightning resets once and empowers next auto with two distinct jumps60/35%, ≤12 local and within caster current auto radius after primary stack. Directional Storm drift32 over4s radius12, pull5/s, cooldown16s; no stun/damage passive. Native and actual 320/390 touch tests passed, prior Ninja unchanged.


### v0.15.314 — Team Fight Hexagon
Ninth class,85HP, basic23 range7damage/2.1s, 25% actual direct HP lifesteal. Quick Siphon Pact grants other allies within24 at cast25% direct-basic lifesteal for5s, CD12s. Death Coil point-target living enemy within24 at cast, slow homing speed22,16 damage + heal actual HP removed on contact only if original caster remains alive, target KO cancels, CD9s. Actual mobile and native tests passed, no other modes changed.


### v0.15.315 — Team Fight Heptagon
Tenth class flipped Lightning,88HP/range24 basic7/2.1s. Basic Blood Mark6s gives +30% self-healing from actual ability damage to marked foe, independent Ninja mark. Blood Tether targets ally/enemy24 range,5 ticks500ms; ally spend up to6HP for up to9 useful heal, never below1; enemy5HP drain/tick, actual loss only. Break on move, Stop, stun, KO or range; CD10s. Blood Bloom quick doubletap projected circle15 radius,1s delay, other ally heal12, enemy damage10 siphon +1.5s movement-only root, CD14s. Native and actual mobile including allied transfer/root and prior Hex pass.


### v0.15.316 — Team Fight Three-point Star
Eleventh class flipped Hexagon,74HP, basic range13/8 damage, landed direct basic stack3 ticks1 damage over3s max5. Ghost Step quick doubletap3s evades basic-origin damage (including collateral) before on-hit; abilities and statuses still apply,12s CD. Blink target ally or enemy within20, ally exact spot or 4 behind enemy on caster→enemy ray; no damage/stun, root blocks blink,8s CD. IDs31/41 avoid collision with historical IDs. Native and actual mobile passed and Heptagon regression preserved.


### v0.15.317 — Team Fight Octagon and Strongholds visibility
Twelfth class Octagon124HP speed6.75 auto11/9 damage. Overthrow enemy ≤13:10 damage, moves target5 behind caster on opposite ray,1.5s stun. Bulwark quick snapshot other allies ≤16,15HP shield3s. Bodyguard diverts15% actual post-mitigation/shield nearby other ally HP loss within14, capped by own currentHP, no recursion or ghost bypass, exact total. Visible white absorb and target icons. Strongholds Control hidden from normal menu, new Siege-only launcher retained; old control code/data and internal regression untouched. Native and actual mobile tests passed.


### v0.15.318 — Team Fight Lens/Inverted Triangle/Diamond
15 selectable classes, compact chooser. Lens80HP range28/7 basic with up to25% extra by launch distance; narrow fixed Beam42 range19 damage/1.1s delay, Expose enemies within18 +15% damage4s. Inverted Triangle95HP/range20, Sanctuary placed ≤22 radius10 basic35% DR4s; Ward nearby other allies shield12/3s; first hit ally guard25%, 8s per recipient, strongest mitigation. Diamond100HP/range13; baseline white12 absorb regenerates5s after incoming hit, separate active18/4s white shield; projected actual leap25 range/radius9 damage18 stun1.5s, interrupts from root/stun/KO. Native and actual mobile all new abilities and prior Octagon pass.


### v0.15.319 — Team Fight Shield/Four-point Star/Crown
18 selectable. Shield116HP/basic12 range9 damage, same-source direct hit ramp10% per prior hit cap40 window2.5s; aimed projected Shove20 range10 damage push6, quick Projectile Guard2.5s blocks actual incoming projectile origins. Four-point100HP/basic12 range8 damage, reflects15% actual direct HP loss, quick35% for3s; projected Spike Field24 cast radius8 four 5-damage ticks1s apart. Crown95HP/basic22, targeted other ally exact swap ≤24, quick lowest injured ally24 shield4s, passive weakest eligible injured ally6 shield3s every8s. Nonstacking, no self/recursive/DoT reflection. All native + mobile tests passed; mirror defensive Capture seed 439 simulated sec before winner, no forced timeout.


### v0.15.320 — All twenty Team Fight classes
Star Windrunner (15% movement, half storm pull), projected Meteor Dive and nearby other-ally missing-HP Last Shelter. Decagon Last Stand boosts launched damage by up to 30%, Tenfold Burst fires ten radial projectiles with one hit per enemy per cast, and Last Stand Guard is a temporary personal missing-HP absorb shield. Normal selector has all twenty. Native and genuine 320/390 mobile touch tests pass, including capture respawn and prior .319 native regression. Other modes and archived matches unaffected.


### v0.15.321 — Team Fight role groups and asymmetric lineups
Four role groups, all twenty classes, independently editable own/CPU lineups across 1v1–3v3. Sticky lineup previews and explicit Mirror convenience, preferences only; practice mirrors dummies. Capture respawn uses actual side roster. No combat rebalance. Native and 320/390 actual mobile pass.
 Mixed-team testing found and fixed immediate tether range invalidation on Blink, verified both formerly failing capture seeds.


### v0.15.322 — Triangle single-target basic
Fresh Team Fight Triangle 11 damage short projectile replaces basic cleave; range/cadence, Charge, Rally Shield and aura unchanged. Native and actual 320/390 mobile tests pass. Same-pair native Hard CPU study (896 games, common resolved880): Triangle 84.4→82.0%, Elim79.2→78.3%, Capture89.5→85.7%. No other rebalance.


### v0.15.323 — Lightning instant basic
Fresh Team Fight normal and chain-empowered Lightning zaps hit instantly after existing 100ms windup, at actual legal target range; no flight, same cadence and damage, shield/ghost rules preserved. Actual 320/390 mobile zap and native primary/chain/range tests pass. Matched 896-game Hard CPU panel: Lightning28.9→34.3%, Elim21.7→25.5%, Capture36.7→43.9%.


### v0.15.324 — Triangle Charge damage halve
Fresh Team Fight Charge damage24→12 per swept foe; actual travel, stun, knockback, cooldown and basic unchanged. Native and 320/390 mobile tests pass. Matched896 Hard CPU games vs .323: Triangle82.1→70.8%, Elim78.3→63.2%, Capture85.8→78.3%; 884 resolved,12 timeout,0 invalid.


### v0.15.325 — Royal Pulse and team diamonds
Crown replaces passive recurring shield with radius12 Royal Pulse: 4 enemy damage and 4 healing other injured allies every2s, no self heal; active Royal Shield24 and Swap unchanged. Clear expanding pulse and blue/red overhead diamond team badges with slight horizontal offset visible even at identical positions. Native/actual 320/390 tests pass. Matched896-game panel Crown35.9→51.7%, no new invalid states.


### v0.15.326 — Lens Beam and placed Expose
Beam19→25 damage, geometry/timing unchanged. Expose radius12, cast range25, 5s, 3 damage each second and +15% incoming damage only inside, nonstacking and tick not amplified. Held second-tap drag/release or explicit button targeting, clamped live aim, quick tap/cancel no cast. Native and actual 320/390 pass. Matched896 Hard CPU Lens24.5→47.2%, no new invalids.


### v0.15.327 — Lightning auto rate +50% nominal
Basic interval1900→1267ms, fixed50ms engine effective1300ms. Instant windup, damage, range, chain/reset and spell cooldowns unchanged. Native and 320/390 mobile 150% pass. Same896 CPU panel Lightning33.2→48.1%, no new invalid.


### v0.15.328 — Inverted Triangle support kit
Directional Sanctuary Bolt range35 travels and heals other allies14, damages enemies14 each once; Guardian Dash quick doubletap tracks nearest other living ally at55/s, lands shield18/4s and pushes enemies5 with 7 damage radius9, no stun. First-hit Aegis remains, no solo/self, interruptions safe. Native/320/390 and previous flipped-class mobile pass. Same896 panel Inverted31.9→58.8%, Elim36.8→72.6 Capture26.5→43.9, 0 invalid.


### v0.15.329 — Solo Practice
Choose any one of20 classes grouped in four roles; exactly one own recruit vs three clustered stationary sandbags (80/90/100HP, 2s respawn), no CPU or objective, infinite practice. Reset and Change, speed and chosen class preferences only, no live save, separate group practice retained. Native all20 and genuine 320/390 Lens, Hexagon, Moon, Inverted controls pass.


### v0.15.330 — Triangle Inspire
Quick doubletap Rally Shield replaced by teammate-only Inspire radius14, +20% normal move and basic attack rate for4s, old cooldown16s, no self/shield or special cooldown. Passive +8% damage aura and Charge12 unchanged. Native and 320/390 real touch pass, prior .328/.329 native pass. Same896 CPU panel Triangle68.1→62.9%, Elim62.3→50.0 Capture74→76,0 invalid.


### v0.15.331 — Lens input swap
Fresh Lens held second tap aims directional beam, releases even outside range; first finger hold plus second field contact immediately places Expose (no release wait), quick doubletap/cancel no cast, explicit buttons unchanged. Actual 320/390 at75/150 and prior flipped/Lens mobile regressions pass. No combat rule or balance change.


### v0.15.332 — Lens variable Beam spread
Raw drag distance ≤5 retains line radius2.5, range42/damage25; linear lerp to distance40+ range24/damage14/60° cone. Same projected windup, wall clip, single-hit per enemy. Live exact range/dmg/angle readout and footprint, held second tap or explicit button drag. CPU geometry-aware narrow/medium/wide. Native and actual 320/390 pass, previous gesture regression passes. Matched896 CPU Lens44.5→46.4%, 889 resolved/7 timeouts/0 invalid.


### v0.15.333 — Auto attack body-edge contact
Basic ring remains exact range; living enemy body radius4, dummy3.5. Tangent now acquires and real basic hits, outside does not; actual projectile contact, Lightning dynamic chain and CPU movement use same rule. Specials unchanged. Faint near-target body and contact marker, compact solo header. Native all20 and real320/390 before/after reproduction pass. Matched896: 887 common resolved,222 winner changes,0 invalid,3 Capture timeout. No other rebalance.


### v0.15.334 — Explicit auto focus orders
Field crosshair beside Deselect: drag to living enemy or tap then target. Selected recruits individually follow and stop at body-edge auto range, prioritize that target and chase again until manual movement/Stop/new target/KO. Committed specials not interrupted, unrelated units unchanged. Group Stop, aim and persistent target marker. Native & real320/390 single/group/retarget/cancel and Lens regression pass. No autonomous CPU balance changes.


### v0.15.335 — Wide landscape Team Fight and capture rectangle
Fresh landscape world180 or200 ×100, portrait100×100, same speed/ability ranges. Capture top center fixed48×15 at y13, living centers only, adjustable10–120s step5. Full field landscape focus/deselect default, HUD and tiny optional menu, gestures and Q/E/F/S/1–3/Space/M hotkeys. Midmatch orientation preserves geometry. Native width/score/boundary/skills and 20 wide CPU games; actual 844×390/740×360 and320/390 portrait Lens/group/focus, keyboard Stop and old capture regression pass.


## v0.15.336
Installable standalone PWA with original launcher icons, manifest, native install prompt when supported and exact offline cache (281 assets). Hide Siege launcher; modes and saves remain intact. No combat change. SW SHA ff67a8d6f82cc8bdc835af14e7bc9e25023206aa13ef4b3fe16b400f705903c5.


## v0.15.337
Fresh Team Fight Circle maxHP80→70; unchanged Ring100, other 19 classes, dummy HP, range/burst/haste, archived rules. 896 portrait paired CPU matches: Circle51.7→42.2% overall, Elim61.9→50.5%, Capture41.5→34.0%; one draw, zero timeouts/errors, 38 winner flips. 224 wide sample Circle38.5%. Native and actual 320/390/844 mobile checks passed. SW SHA c5095b181d268f69a526ca26d7fa60c92dd9ceeca4582e543c266c2cb41386d2.


## v0.15.338
Fresh Team Fight Diamond passive absorb12→9 and active18→14, regen5s/duration4s preserved, Star Meteor Dive20→16 with unchanged range8 radius, delay900ms, range30, cooldown10s; other mechanics unchanged. Matched 896 CPU panel: Diamond73.6→71.7%, Star69.4→64.4%; isolated Diamond72.2%, Star63.4%. No errors/timeouts. Native and 320/390/844 mobile checks passed. SW SHA 1c800e4909670bed328d3d328751a86db19cb2e59213cd8b632bfcaa97fbea73.


## v0.15.339
Team Fight fresh match starts in actual landscape where possible (best-effort native lock, explicit rotate/portrait fallback); new world width actual viewport ratio ×100, same world speed/ranges. Full edge-to-edge board with overlay controls, actual 844×390 and915×412 within .016px. Capture zone 64×26 top-centered y18, timer untouched. Rotate-back pause/portrait restart retains physics. Installed PWA hides fullscreen controls globally; normal browser manual exit remains. Actual browser plus mocked native orientation/display-mode tests; physical phone install/orientation not verified. SW SHA b73f1a750a1142e9c391e4d0bad2e0f88d0fbca6e48acd18449c327c480536c5.


## v0.15.340
Fresh Team Fight Lens Expose placement range25→40, radius12/duration5s/ticks3×5/cooldown12s/vulnerability15% unchanged. All classes use second-finger aim/drag/release to cast, first contact release cancels, third ignored, explicit buttons/doubletap and movement preserved. Versioned current browser fixtures avoid broad historical triggers. Native exact and real touch checks. SW SHA f05cd9410e65b84a1c7b4167362dc9273269be1f56e790fc2f234b6ddb0e22a4.


## v0.15.341
Team Fight setup landscape left compact settings and independent lineup/Start controls, right role-group roster; actual 844×390,915×412,320×720,390×844. Menu upper-left; selected portrait + two actual cooldown/skill buttons bottom-right; focus/Deselect upper-right. No reserve field pixels, group/no selection hides controls, portrait unchanged and no gameplay changes. SW SHA 7f686db08c7c4f8115002b529afdc2f462e481f5e2dad7de6afbc860317a34a1.


## v0.15.342
Solo Practice now starts actor18 units from enemy center; noncontrollable blue friendly training dummy10 units away,50/100 HP then reverts to half after2.5s without actual HP change. Hold and drag to reposition (350ms); short tap no selection, second-finger ally target priority. All enemy abilities and focus legal when in range, forced displacement and root practice supported; hostile KO resets training positions. Valid targeted preview range ring and reason. No normal match changes. Native all20 and actual 320/390/844 practice. Old Solo marker fixtures use explicit CI-only legacy creation wrapper; new test unmodified. SW SHA dee3b48c83d5948bac657e19d8e2cc2414d4c6f7a53f531f8dc54ac35d7b87f6.


## v0.15.343
Fresh Team Fight valid active skill auto-stops ordinary walking/focus, detaches only caster from group, validates legal/cooldown/target first; invalid does not stop or spend, committed specials remain locked and launched projectiles survive. Native all40 skill checks and actual moving casts. Friendly cooldown-ready plain text above recruit once, 1.4s, no enemy/dummy/reset/respawn spam. Compact bottom-left landscape friendly portraits with two 7px LEDs attack→defend red/green, 36×38 touch target, selected border, KO portraits dim/red, lower-right skills unchanged. Actual 320/390/844/915 mobile. SW SHA 16eb9a4a9cec64caff933fa00e6e48a19d58b7ccaeed951a19156a19badacff2.


## v0.15.344
Fresh landscape Team Fight combat reach/radii ×1.35 (stable stored wide geometry, portrait unchanged), auto body edge remains actual body size, effective skills/AI/collateral/auras/maintained tether scale consistently. Hept tether24→32.4, Lens Expose40→54/radius12→16.2, focused Beam42→56.7, far cone24→32.4. Pure Dash/Quickstep/Roll travel, body/physical collision, push distance, damage/cooldowns/recruit movement and capture/map unchanged. Guardian target remains nearest uncapped. Left quick/held-doubletap skill, right other skill (Circle/Ring/Pentagon/Lens Attack left; 16 Defense left), LEDs and Q/E follow. Native all20 basic/all40 active, exact older portrait checks, matched 224 landscape CPU games zero invalid/timeouts, 54 winner changes and capture median106.5→101s. Actual order/zone/gesture tests. SW SHA c685399d2d0820f177d45eaa6a7d80d4cb36c945e868ced4e4c6c0b2d87ae531.


## v0.15.345
Fresh Team Fight independent pace controls 50–200 step5, default100/100. New Movement100 reproduces old global200% ordinary walking real speed; Combat100 reproduces old125% simulation pace. Ordinary group/focus/CPU movement compensates for simulation pace; special committed movement, projectiles, cooldowns, effects and capture follow Combat clock. Legacy single preference migrates to new defaults while independent values persist; old archived matches unchanged. Native 9 combinations, all20 unchanged profiles, actual 320/390/844/915 settings/practice/landscape layout. No balance/range changes. SW SHA ff71038c6334dab7fb5897cef6919aed5f7f011b8245800f709557a18ded1d85.


## v0.15.346
Fresh Team Fight explicit ready valid unit-targeted ability orders move into actual native range and follow target until cast once, no cooldown before execution. Tether/Coil/Blink/Swap/Overthrow/Moon Mend/Crown Shield, ally/hostile dummies supported; automatic quick ally heal/shield prefers eligible in-range then farther injured ally. Guardian Dash already uncapped. Ground/directional/self/AOE and CPU decision policy unchanged. Queued amber target/path, manual move/Stop/focus/retarget/invalid/KO/stun cancellation, no basic during approach or grouped teammate interruption. Native targeted/dynamic/stun/KO tests, 24 randomized actual CPU fights with168 player queues zero invalid, actual 320/390/844/915 touch. SW SHA 9ee68176ccd1e84ea8cd0242ebedcc9acd6a6316f221d5026dd58c07a652b17a.


### v0.15.347 — Crown sustain
Fresh Team Fight Royal Swap grants Crown an 18 HP temporary absorb shield for 3 simulated seconds only on execution, including move-to-cast. Stronger existing shields are retained, never stacked. Royal Pulse now heals wounded Crown as well as nearby allies for 4 HP per 2 simulated seconds; enemy damage and Royal Shield unchanged. Historical rules retained.


### v0.15.348 — Three-point Star Focus
Fresh Team Fight Three-point Star gains 3 simulated seconds of +30% basic attack rate and +20% normal walking speed after three consecutive landed basic hits on the same enemy. Further hits cannot refresh or stack; credited kills while hasted extend attack haste only for 3 seconds. Pre-buff target swap, misses or long gaps reset buildup. Both existing class skills and Bleed remain.


### v0.15.349 — Team Fight class inspector
Team Fight roster selection automatically shows the highlighted class role, native stats, passive and both active skills with exact reach, current pace and gestures. Both teams in all match sizes and Solo practice have this nonblocking detail; landscape has independently scrolling setup columns and Start stays visible. An explicit Match Menu Class Info panel is available in combat without interrupting ordinary selection. No combat rule changes.
Normal Star artwork is rendered 1.4× with optical vertical registration to compensate for its transparent margins; unit hitbox/body and native rules unchanged.


### v0.15.350 — Lightning Marking Bolt and auto chain
Lightning left held-second-tap/explicit directional Marking Bolt travels and stops on its first enemy, dealing 6 damage then marking up to two distinct nearby enemies through mark-only arcs for 8 seconds. Every third consecutive landed primary auto against the same target chains automatically; local hop limits apply except owned marked recipients, which still must be inside current dynamic auto radius. Right Storm, range stacking, instant primary attacks stay. Native CPU direction policy regression fixed; old archives unaffected. Matched 896 paired CPU games had zero invalid states; wide Lightning association 47.5% unchanged, portrait 58.3%→44.8%, no further tuning.


### v0.15.351 — Star post-Dive rapid zaps
Normal Star basic range decreases 16 to 12 (wide 21.6 to 16.2). Normal basic 8 damage/2100 ms unchanged. Successful Meteor Dive landing grants 4 simulated seconds of short instant zaps, 2.667 damage/700 ms, even if no enemy is hit. Interrupted Dive does not activate haste. Existing abilities and passive remain. Matched 896 CPU games per profile zero invalid; wide Star win association 64.2→54.7%, portrait 71.1→58.8%, no further tuning.


### v0.15.352 — Ring roll cancellation
Ring can stop Rolling Rush with Stop, short tapping its currently selected unit/portrait, valid move/focus orders, or immediately use ready Shockwave to stop at the current position and cast once. Full roll cooldown begins at stop; invalid/cooling Shockwave does not stop the roll. Hold/aim and bounce/unique impact semantics remain unchanged. Native and actual four viewport touch tests, 128 CPU stress games zero invalid.


### v0.15.353 — Inverted Triangle sustain
Successful Guardian Dash landing now grants Inverted Triangle and the selected ally independent 18 HP/4s absorb shields (stronger self shield retained). Sanctuary Bolt heals the caster 7 HP per distinct living ally/enemy physically contacted, including full HP ally; capped only by caster maxHP, no double contacts or post-KO healing. Original 14 ally healing/enemy damage, repel and passive unchanged. Native and four viewport actual checks; paired 128 wide CPU games zero invalid, Inverted 17/32 wins unchanged.


### v0.15.354 — Tap basic target priority
Ordinary tap on an enemy core sets a preferred basic target for selected living recruits without chasing; current ordinary movement stops, and out-of-range targets wait rather than automatically attacking others. Deliberate movement retains this target preference; explicit Stop, Attack Order follow, new target, target KO or caster KO clears/replaces it. Already launched attacks and committed skills remain valid. Long drag remains literal, explicit Attack Order remains continuous following, no changes to CPU combat or balance.


### v0.15.355 — Lightning marks and Moon healing
A marked primary Lightning landed auto consumes only its owned mark and chains immediately, preserving collateral marks and dynamic auto-range constraints. Every third unmarked same-target basic still chains; simultaneous triggers resolve once. Moon basic bolts now visibly home to the original living target after launch, with 8 damage/3000 ms cadence unchanged, target KO cancels and projectile guards/evade still work. Lunar Mend cooldown18→12 sim s; Moonshot remains aimed, projected and dodgeable, with existing enemy damage and 12 HP healing to the caster per distinct enemy successfully hit. No ally healing, no heal if miss, capped by caster max HP; caster KO prevents cross-life healing.


### v0.15.356 — Crown Royal Pulse cadence
Crown unified visual Royal Pulse now occurs every 3 simulated seconds instead of 2, healing self and nearby allies by 4 and damaging nearby foes by 4, unchanged amounts and targeting. Older markers retain 2s. Guardian Swap and Royal Shield unchanged. Both native and actual four viewport tests verify 3/6s pulses and actual one unified ring.


### v0.15.357 — Team Fight event-driven battle animation polish
All 40 active skills now have distinct native-event-backed visual overlays or retained actual projectile/zone/motion. Heptagon Blood Bloom has spreading tendrils and enemy-root wraps, Blood Tether has real direction-flow strands. Six formerly generic projected effects have additive exact geometry impact events, and utility/movement/guard/strike accents read actual events, no sprite sheets or mechanical timing changes. Lens 60° geometry validated; interrupted movement has no false land flare. 20 paired engine states identical excluding visual events/seq/marker, all40 native renderer and actual controlled DOM presence tests pass; manual Hept touch at all4 incl reduced motion and actual Lens long aim validated. Generic existing basic visual shapes retained, optional future polish.


### v0.15.358 — Pentagon attack rate and Quickstep
Pentagon normal attack interval 1500→1150 ms, +30.43% fixed-step actual rate. Surge remains ×1.5 nominal (767 ms, actual800ms). Damage, Momentum, reach and cooldowns unchanged. Quickstep12→15 units, speed60, CD6s and pure-movement wide rule unchanged. Native and actual four viewport timing verified. Matched 416 games zero invalid, wide37.5→66.0%, portrait40.0→63.4%; no further tuning.


### v0.15.359 — Star missing-health attack rate, Dive burst and Shelter
Star base basic remains 8 damage/2100ms/range12. Rate scales continuously with missing HP up to +50%; no timed rapid-zap haste. Successful Meteor Dive arms one next landed primary within4s: normal 8 hit and 6 collateral to distinct other enemies within actual basic edge reach, no duplicate procs. Shelter activates a 4s window, landed primary basics grant Star 3HP and nearby other allies 1.5HP temporary absorb for3s, nonstacking and stronger shields retained. Native and actual four viewport tests cover new effects. Overtuned 5HP/5s candidate not published.


### v0.15.360 — Team Fight actual landscape only
Team Fight no longer requests orientation lock or fullscreen or offers Continue Portrait. Starting or rematching in portrait leaves setup with rotate-and-start guidance; actual landscape starts full viewport immediately. A running landscape match rotated portrait pauses and can return safely to menu or resume on actual rotation. User pause remains respected; stale lock unlock is best effort via window.screen.orientation.unlock, no global orientation setting. Historical portrait test fixtures use explicit local-only test preload, not production bypass. Browser320→844 and simulated installed390→915 actual integration verified lock0/fullscreen0/unlock1; physical Android unverified.


### v0.15.361 — Regular Arena landscape layout
Regular Arena wide recruiting now uses two actual shop tracks (recruit row and hold) and two readable board columns (shop and army/bench), replacing obsolete three-track CSS that collapsed shop cards to slivers. Battle header reserves real natural standings height; wide tools and result navigation remain visible, optional lower result details can scroll in short landscape. Deck1280×800 and phone844/915 wide responsive. Portrait CSS and native Arena rules untouched, Team Fight landscape requirement independent.


### v0.15.362 — Pentagon rate trim
Pentagon current rate reduced by requested10%; fixed-step interval1150→1300ms (actual −11.54%, nominal target1278). Surge ×1.5 nominal867ms/actual900ms. Quickstep15, damage, range, Momentum and cooldowns unchanged. Actual mandatory-landscape phone entry both widths and native tests pass. Matched 208/profile games 202 jointly resolved zero invalid; overall63.4→49.5%, wide/portrait each49.5%, no further tuning.


### v0.15.363 — Decagon live-aim turret
Decagon right aimed Tenfold Burst becomes stationary turret, 10 automatic traveling nonhoming first-contact skill shells, 5 nominal damage × existing missingHP bonus, 450ms apart, range32 base/wide43.2 speed40. Live hold/drag field retarget updates future shots; release retains direction. No ordinary auto/movement while active. Shield doubletap stays stationary; Stop/single retap or valid move/focus/stun/root/KO cancels remaining, launched projectiles independent. Full11s cooldown on finish/cancel; other recruit remains controllable. Native and actual 844/915 touch pass. Matched 216/profile games zero invalid, 209 joint resolved, Decagon association42.1→51.7 (wide35.2→46.7, portrait49→56.7). Historical radial retained.


### v0.15.364 — Shield Sanctuary and Renewal
Shield quick cast anchors a 5s field at cast position, radius12 (wide16.2), each1s grants living self/ally inside +4 absorb capped12, expires2s from last pulse. No projectile immunity, strongest external shield retained, no additive external pool. Sanctuary Renewal replaces consecutive-hit DR: actual consumed sanctuary absorb restores50% as recipient HP after loss, capped missing, no revive/no external conversion. Zone fixed, persists after caster KO. Shove unchanged. Native/actual both phone→landscape tests pass incl actual enemy hit absorb3.333/heal1.667. Matched216 games/profile200 commonly resolved zero invalid; overall40.5→60%, Capture38.7→63.4, timeouts4→14. No further tuning.


### v0.15.365 — Approved regular Arena stacked landscape layout
User approved populated phone/Deck screenshots before landing. Regular Arena landscape now uses tiny vertical competitor rail on left, main wide familiar shop top → active team → bench → compact controls/tools. Actual 2/3/4/8 competitors, mobile844/915 and Deck1280×800/720 native interactions pass, including safe-area12px override and zero document/main board scroll. Battle rail and result essentials visible; optional result details scroll internally. Portrait/other modes/native gameplay unchanged.

Landscape final approved layout: generous 2×2 reserve bench, compact 2×2 crafting above Battle with fixed Shape/Color/Both scope and result space (no reflow), tiny rail power/Reverse footer; Sunny, gold/current tier, shop actions, and Architect ability inline below full-width shop cards. Recruit SVGs including crowns and populated bench fit at phone widths.


### v0.15.366 — Installed PWA immersive display
Web app manifest requests fullscreen display (standard fallback where unavailable), explicitly any orientation, retaining exact id/start_url/scope/icons and service-worker verified-cache update. Install prompt suppressed for already installed fullscreen or standalone sessions. Browser Fullscreen API entry/exit and native Android behavior unchanged; no forced orientation or fullscreen on Team Fight entry. Android system navigation bars depend on browser/OS and installed WebAPK manifest refresh; do not clear app storage or uninstall to force it.


### v0.15.367 — Narrow Arena standings rail
Regular landscape Arena only: 44px phone standings rail, HP directly below compact names, tier tucked right; divider gap 2px recovers ~35px for shop/active/bench, all8 competitors and power/Reverse footer remain. Approved .365 control arrangement, fixed crafting scopes and portrait untouched. CDP safe-area audit: viewport-fit=cover already present, Arena panel/overlay and backgrounds occupy entire 844×390 and390×844 emulated viewport; controls respect safe areas. Actual Android OS reserved cutout beyond the browser viewport is not controllable from web CSS; no speculative edge change.


### v0.15.368 — Landscape Home, Arena setup, Settings
Responsive menu CSS only: Home landscape three-column primary navigation, even first-run all controls visible at844×390 and915×412; Arena setup four mode cards across with wide form and fully readable launch rail, no horizontal clipping, Shape/Match settings visible; Settings two balanced columns reduces wasted vertical room, all controls visible at Deck1280×800. Actual navigation, Settings toggle, Arena mode/shape/contestant and launch/architect/game entry tested in all three landscape sizes plus390×844 portrait, unchanged portrait metrics. Alternate Modes and Team Fight setup already fit and remain untouched. Bounties responsive camp separate.


### v0.15.369 — Landscape Bounties menus and scout
Landscape camp two-column: all eight existing navigation destinations visible in a stable left rail, selected panel independently scrolls at top in wide right panel, compact welcome and safe-area controls. Scouting no longer letter-wraps narrow crossroads: scenic map and details side-by-side with Fight/Abandon accessible. Trader stock 3-column wide and recruit workshop identity/stats left, controls right, preserving native actions and portrait. No change to tactical battle, roster progression, journey locking, save or transactions. Actual clean recruitment, all eight nav, scout company/route, battle park/resume, portrait (320/390), landscape844/915 safe-area/Deck and Trader/recruit subviews tested. Historical merchant fixture absent stat badge selector is unchanged on baseline and candidate.


### v0.15.370 — Landscape Training Grounds and Expeditions intro
Training Grounds two-column lessons/practice keeps all ten native controls visible on landscape phones (previously four below fold), actual practice launch and Analysis Tools back tested. Expeditions intro two-column readable accordion (closed42px vs clipped18px), expanded details independently scroll, all New Run/Continue controls visible, actual challenge selection, correct saved new run, canceled replacement and Continue verified. Four actual viewports each (844/915 CDP safe-area for Expedition, Deck1280×800,390 portrait). No game rule or portrait change. Audited Home, Arena setup, Settings, Alternate Modes, Team Fight setup, Journey intro/world list, Analysis Tools, Collection, Training, Bounties menus/scout/Trader/workshop, Expeditions; fit screens unchanged. Deep Analyzer/Lab/Round Robin/Book/Career/Guide are full-width scrollable workflows, no fixed control clipping; Friends signed-in state not accessed.


### v0.15.371 — Bounties concise profile, Shop, two primary camp actions
Camp now Contracts and Company only; Company contains Roster/Recruit, fresh recruits still directly offered. Header hamburger exposes Shop, Lineage, Workshop, Settings; Shop combines existing Armory/Trader/Blacksmith as three tabs, with unchanged prices/stock/refine/equip. Scan-first weapon name/color/quality/actual bonus chips and compact combat range/role, full item/effect/compatibility descriptions and skill details opt-in. Profile XP and accurate rounded visible stat labels (exact native values preserved), passive and skills clear, Weapons section first; actual scout inspect side-by-side landscape, full viewport recruit profile preserved, portrait responsive. Actual five camp/navigation/browser cases plus paid weapon buy/refine/Trader/equip/profile/scout/fight at844/Deck/390 verified. No mechanics, economy, loot, progression or save changes.


### v0.15.372 — Opt-in Isometric Trial
Bounties camp hamburger → Isometric Trial: an ephemeral fixed 3v3 encounter on real native 7×7 tactical map, projected diamond tiles, original pixel sprites/terrain, shallow earth sidewall and upright depth-sorted recruits, legal highlighted moves/paths/targets, forecast/attack, native skills/MP and enemy turns, native trace movement and damage replay. No elevation mechanics, no rewards or campaign save changes, no default board or existing fight changes; Exit/Restart safe anytime. Actual landscape844×390 and portrait390×844 native skill/move/attack/enemy turn/restart/exit and byte-equivalent localStorage verified, zero page errors. Physical handset/full terminal match not verified. One new cached module, 282 assets.


### v0.15.373 — Missions: Woodland Crossing
Alternate Modes → Missions offers isolated Woodland Crossing plus preserved Flat Trial. Handcrafted native 3v3 map with river, two real bridge/step routes and blocked water/tree, raised woodland banks with shaded sidewalls and depth-sorted original pixel art. Height is presentation only; native square-grid battle/forecast/skills/AI rules and campaign saves unchanged. Native `T.valid` and both actual bridge paths verified. Actual 844×390 and390×844 move/skill/attack/AI/restart/exit storage byte-equivalent, no errors. 5/7-unit formations are deferred: existing native validation caps six total and formation recognizer exactly three; no unsafe campaign rule expansion. No new art files or music.


### v0.15.374 — Missions inside Bounties
Navigation only: Alternate Modes no separate Missions launcher; Bounties camp hamburger → Missions replaces Isometric Trial shortcut, picker holds Woodland Crossing and Flat Trial. Contracts/Company unchanged. Exit/Restart returns picker and Back returns same camp with hamburger closed. Native map/rules and no campaign storage/progression change. Actual 844×390 and390×844 both maps and return navigation with byte-equivalent localStorage; updated versioned current tests for new entry. Future irregular map/5s/7s/co-op deferred.


### v0.15.375 — Private Team Fight friend multiplayer
Team Fight private room code via existing PeerJS/ICE loader. Independent host/guest 1/2/3-rosters, both ready, host authoritative native C.create(cpuSides:[]) and C.tick, guest own-side validated C.act intents only, canonical snapshots/events, no enemy control or AI takeover. Explicit leave/disconnect freeze with no silent CPU. Actual two concurrent browser contexts 844/915 through test-only ordered local relay (not shipped as service): 1v1 native mirrored outcome, move/focus/Steel/cooldown, forged host-unit guest action rejected, actual 2v2/3v3 moves and disconnect; strict handshake/direction/chunk/replay/backpressure/second guest tests. Existing CPU/practice and landscape verified. Production uses existing public PeerJS, but environment gathered zero ICE candidates, so external Internet end-to-end and physical hardware not verified. No public matchmaking/new paid service. One new cached transport module, 283 assets. Hero/single-unit mode separate future.
Additional 1v1 Capture native complete outcome with shared 10s target, host/guest ownership labels and leave/disconnect verified using same test-only transport.


### v0.15.376 — Team Fight Hero 3v3 solo and private co-op
Separate Hero mode: solo controls one selected hero, two allied AI and three enemy AI; private co-op host/guest each choose distinct one same-side hero (host locks first), third ally AI, both vs three enemy AI. Actual native per-unit ownership/controller, CPU skips human actors while support/targeting can include allies, each UI only own portrait/actions, forged commands on others rejected. Existing full-team CPU/private rules, objectives, pace and practice unchanged (100-tick exact native parity). Native four complete solo/co-op × Elimination/Capture seeds. Actual solo844/390→landscape and co-op two independent Chromium contexts844/915 with real touches, skills, third AI movement, matching outcome and disconnect; ordinary full-team1/2/3 regression. Test-only relay excluded production; external PeerJS ICE not verified, opposite-side Hero deferred. No progression or save.


### v0.15.377 — Bridge Brawl single-lane foundation
Separate original single-lane Hero 3v3 bridge over water: actual native traversable y20–80 bounds (not painted-only), original stone paving/ruins, centered Capture with existing respawns, random distinct seed offers for solo and private co-op, independent owned hero/AI fills. Actual 160 class casts across both lane edges/two widths and eight complete native co-op Capture/respawn outcomes; old ordinary/Hero 150-tick exact parity. Actual solo844/390→landscape and co-op844/915 two contexts random picks, legal/blocked moves, native AI/skills, shared outcome and leave. Public PeerJS ICE unverified, test-only relay excluded web. Capture foundation explicitly not full Siege yet; future separate actual minion waves/last-hit/tower/core, then match-only XP/gold/spec/weapon/color progression. No campaign power or shop/leveling now.


### v0.15.378 — Bridge Brawl Siege: native waves, towers, core
Bridge Brawl submenu promotes separate Siege Solo/Friend, preserves Capture Trial. Genuine native autonomous targetable NPC registry (hero ownership remains separate): 2 melee Circle + ranged Moon per10s wave, every third first Circle replaced by Triangle captain, +15% nearby other minions only, bob/float/aura faceless art. Opposing waves collide, real player basic priority/focus/skill hits and one-time last-hit attribution; two towers125HP/side sequentially unblock inner/core200HP, only core destruction wins. Native hero respawns, AI minion priority and escorted tower attacks. All20 native basics two widths+80 skills, prior exact parity, actual sequential protected target rejection and human core last-hit, actual solo844/390→landscape and co-op844/915 damage/target/captain/sync/leave pass. Idle case sample4/7 core finish86–165s,3 contested360s; active Lightning33 last hits/two towers at600s, another complete148s. No artificial timer or progression. External PeerJS ICE unverified, test-only relay not shipped. Portrait vertical projection next; later match-only XP/gold/spec/weapon/color.


### v0.15.379 — Bridge Brawl portrait projection
Bridge only direct full-viewport portrait start, upright heroes/NPCs/HP, canonical world rotates so own base bottom/enemy top, inverse touch/aim/focus coordinates, exact true scale without stretch or letterbox (mixed-aspect camera crop), safe overlay. Rotation preserves canonical geometry/no pause; ordinary Team Fight still landscape gated. Actual390×844 water rejection, upward move and aimed Circle Dash/cooldown/minion priority, Capture Trial complete outcome, mixed portrait390 and Deck1280 co-op own touches/target/synchronized damage/disconnect. Native core/transport unchanged. Public WebRTC/physical handset unverified. Next long lane (six screen lengths) hero-follow camera, formidable towers/silhouette, then XP/gold.


### v0.15.380 — Long Bridge Brawl
Siege only genuine 1280×100 lane with camera following owned hero (390×4992 board in 390×844 viewport, ~six full screen lengths), physical hero speed/range unchanged; longer native wave travel scale1.6 and cap18, first wave contact30.3s. Original formidable stone outer/inner/core silhouettes, foreground tower depth and team-colored hero occlusion outline/HP, true range cue, unchanged body radius. Actual portrait far movement/camera/rotation and mixed-orientation co-op own touches; all20 native far basics and80 skills, native tower/core finish, transport rejects altered width/owners, old150-tick exact parity. Short Capture Trial unchanged. Physical Android/public WebRTC and full human long Siege outcome unverified. Next match-only XP/gold/level2 unlock; no account progression.


### v0.15.381 — Bridge Brawl match-local XP and gold
Fresh long Siege only: authoritative per-hero XP/gold and kills/assists/last hits; actual nearby living allies XP radius45, direct killer even far/dead, minion12 XP/4 gold, hero32 XP/18 gold/8 assist gold actual recent HP damage within8s, tower30 XP and team12+killer8 gold; passive3 gold per5s including dead. Level1 left skill, real level2 right skill native/CPU/preview/queue gate; cumulative XP 0/20/80/160/270/420/600/820/1080/1380 capped10; responsive XP/gold HUD and reward/level floats. No spend, stats, ultimate, account or campaign progression yet. All20 gates actual native rewards, old parity and transport authority; actual portrait earned level2, co-op own gold/levels and no storage changes. Public WebRTC/physical handset unverified. Future persistent-lock pan, skill-spec/ult, match-only weapon/color.


### v0.15.382 — Long Bridge persistent camera anchor
Long Bridge only: two touches beginning on empty field pan the camera follow anchor, not the recruit; release retains shifted hero framing, still follows normal native movement, clamp keeps hero visible, menu Center camera restores midpoint. Two-finger recruit ability chord and single-touch movement/box gestures remain separate, no native combat change, no storage change. Actual portrait/landscape CDP multi-touch and rotation proof, no accidental movement/cast. Physical Android/external WebRTC unverified.


### v0.15.383 — Match-only per-skill specialization
Fresh Bridge long Siege: earn one freely spendable ability-specific point per Lv3/4/5/7/8/9, independently choose left/right skill up to rank5, no gold or running timer reset. Circle Quick Slash damage, Moon Lunar Mend healing, Square Steel duration, Hex Death Coil damage +4% per rank; remaining36 skills cooldown −5% per rank, all actual native effects/preview, no fake ultimate. Actual all40 rank5 native casts and owner validation, original progression parity; portrait and mixed co-op actual UI using valid native Lv3 fixture, own spends/forged guest reject, no storage writes. Natural XP engine validated; full natural UI Lv3 route not reproduced this release. Physical Android/external WebRTC unverified. Next real ultimate stage.


### v0.15.384 — Bridge Brawl Lv6 signature ultimates
Fresh Bridge long Siege only: all20 distinct real class signature skills unlock at Lv6; separate third explicit button/target preview and cooldown28–36 sim seconds, existing two regular skills/gesture mapping and spec unaffected. Real damage/healing/guard/status effects, minions only when valid, no direct tower/core targets/damage, host ownership and CPU legal use, independent cooldown, KO/XP reward, respawn. Actual native all20 casts and outcomes, old .383 parity, actual 320/390/844/915 mobile controls on valid seeded native level fixtures, mixed co-op. Natural full browser Lv6 not tested; physical Android/external WebRTC unverified. Lv10 major choice later, match-only weapon/color not yet enabled.


### v0.15.385 — Level10 one permanent major upgrade
Fresh Bridge long Siege only: Lv10 unlocks exactly one major choice, left skill or right skill +10% base potency/duration when spec uses potency or −10pp base cooldown when spec uses cooldown, or ultimate −15% base cooldown. Separate from six ability points and gold; inspect exact current and next, explicit Confirm and permanent star; current timers/cast snapshots unchanged, no account data. All60 class×choice actual native casts, CPU own choice, forged rejection, death/respawn and old parity; actual 320/390/844/915 and mixed co-op UI using valid seeded native Lv10 fixture, no storage changes. Physical handset/external internet unverified. Next match-only weapon/shop/color.


### v0.15.386 — Bridge match-only weapon branches
Fresh long Bridge Siege only: exact Bounties weapon compatibility all20 shapes/41 pairs, one free deterministic compatible base, initial free swap before departure/payment; two independently upgradeable branches, each rank1 30g and rank2 +65g actual earned gold, buy only home/respawn. Blade damage vs HP, Hammer damage vs HP, Lance reach vs damage, Staff reach vs HP, Focus reach vs basic damage, Daggers damage vs walk. Stat-only first foundation, existing class attack geometry unchanged; no colors, quality, persistent campaign equipment, or weapons in ordinary Team Fight/Strongholds. Actual native compatibility, basic effect/ranks, HP and dead/respawn, committed projectiles, CPU and authority, prior replay parity; actual four viewport and mixed co-op shop using allowed gold/XP fixture, forge reject. Physical handset/external WebRTC unverified. Next actual independent canonical hue tree, later distinct weapon delivery mechanics.


### v0.15.387 — Independent match-local color tree
Fresh Bridge Siege only: weapon and hue shop tabs; six base colors actual Red +8% primary basic damage, Yellow +8% basic rate, Blue20% first eligible landed HP-loss splash once per native sequence to nearest eligible other hero/minion within12 base (16.2 wide), White6% actual lifesteal, Black15% wound heal reduction 3s, Brown6% direct DR. Secondary components equal×1.35, tertiary dominant primary2/3 + secondary1/3 ×1.65, support/selfish equal×1.5; exact Bounties legal families/predecessors (48 available paths), base15g, secondary35g, tertiary/hybrid55g; Rainbow clearly deferred not buyable. Color independent of both upgradable weapon branch tracks, gold debit native, shop base/respawn, hero side tint unchanged, hue badge and actual hit FX. No special structure damage, no loops, old modes exact parity. All48 purchased native and actual all six effects, Black actual heal pulse/expiry, Blue sequence, CPU91s, transport owner; actual four viewport touch-scroll/real hue purchase, actual browser hit and mixed co-op owner using valid seeded gold/position fixtures. Physical handset/external WebRTC unverified. Next distinct equipment delivery and regular Team Fight portrait.


### v0.15.388 — Bridge equipment delivery identities
Fresh long Bridge Siege only: Blade faster fixed-path projectile, Hammer deliberate longer windup/slower fixed shot and bounded primary guard bypass, Lance real straight continuation to one farther eligible enemy with bounded collateral, Daggers quicker windup/fixed shot trade shorter native range, Focus primary long-distance bonus, Staff actual weakest-other nearby ally small heal once per sequence. Native hero basic/actives retained; contextual exact equipped family info, separate hue/family badge, actual native effect visuals. No additional structures bonus, no recursive hue/class procs or duplicate collateral, native committed snapshot and KO/reward conservation, Black wounds affect Staff heal. All41 compatible shape/family actual native paths and all6 effects, Blue+Lance dedup, old parity/CPU match; actual four viewport shop and native hit FX fixture Hammer/Lance/Staff, mixed co-op ownership. No change standard Team Fight, physical phone/external WebRTC not verified. Next regular Team Fight portrait and easy tap targeting.


### v0.15.389 — Regular Team Fight portrait and forgiving taps
Regular fresh Team Fight restored as true portrait: own bottom/enemy top, uniformly rotated canonical coordinates, aspect-derived world width fresh portrait, landscape unchanged, full viewport overlay, inverse native touch/aim and no forced OS lock. Private side1 perspective flipped so own bottom, co-op same-side own bottom; canonical state stable across orientation and shared across mixed viewport clients. Ordinary enemy short-tap acquisition generous screen min diameter36px, hostile training dummy40px, true brief tap only; held/dragged movement literal endpoint even over enemy, actual combat body/range unchanged, friendly/skill/Attack Order preserved. Actual 320/390/844 native practice/1/2/3, aimed Dash, edge taps 17/19px, movement drag same area, rotation stable, regular private and Hero mixed two-client relay. No core/transport change, no change Bridge mechanics/shop/camera. Physical Android/external WebRTC unverified.


### v0.15.390 — Restore recruit delivery; optional Staff Heal
User correction: remove all .388 automatic family delivery/timing/pierce/heal/guard/distance effects, restore exact .387 native hero movement/basic attack range/cadence/animation/passive/regular/ult kit (aside intentional .386 simple equipped branch stats and .387 independent hue effects). Bridge-only Staff gets separate explicit optional active Heal12 HP to weakest injured other living nearby ally or selected legal target, independent12s cooldown, native antiheal/ownership/CPU, no self/automatic proc/no gold/no ordinary cooldown reset. Other equipment remains stats+color, no extra inactive button. All41 actual compatible native basic paths exact .387 state/events with new active ledger removed; all three Staff classes, 10.2 under wound, old parity, native owner. Actual four viewport Staff cast/FX/CD and Square no slot, mixed co-op using valid native fixtures. Preserve exact .389 regular portrait/tap, no change normal modes. Physical handset/external WebRTC unverified. Next optional Blade auto reset/Daggers short dash and bounded pacing.


### v0.15.391 — Regular Team Fight terrain and ground geometry polish
CSS/art-only: original procedural pixel grass tile128×128 rendered square256×256 CSS pixels in both regular orientations, subtle tufts/earth variation, terrain no longer vertically stretched. Regular selected unit box square12 world units visually, same short-axis uniform scale; 390×844 yellow outline36×118.16px oval→46.797×46.797px circle, shadow center 36.14px below opaque body→−1.69px contact; dotted ring147.42×147.417px unchanged, SVG world axes equal. Actual 320/390 portrait and844 landscape measurements, ability/target circles and full viewport, Bridge original artwork/geometry untouched. Native combat/range/touch/transport unchanged; .390 Staff active remains. New original PNG part of offline cache284. Physical handset not verified. Separate optional equipment actives held for long-run validator fix.


### v0.15.392 — Explicit optional Bridge equipment actives
Fresh Bridge Siege only: contextual single weapon-active slot, Blade Ready Strike sets ordinary auto ready only without unlaunched burst/pending conflict, Daggers Quick Step actual10 world-unit directional movement no damage/i-frame, Hammer targeted10 damage +3 push only landed HP loss, Staff explicit Heal unchanged. Independent native cooldowns and CPU/ownership, no ordinary delivery/shape kit changes; all41 actual native compatible basics exact prior state/events. Fixed actual long-run stale in-flight Death Coil target after CPU/public Hammer kills minion: prune normal coil after active, seed83 exact 546950→547000ms and full continued1125s valid. Actual four viewport cast/reset/step/damage/heal and mixed local relay guest reset/forged host rejected. Preserve .391 visual assets and .389 regular portrait/tap, standard Team Fight no weapon. Physical handset/public ICE unverified. Next Bridge HUD/camera and bounded native pacing.


### v0.15.393 — Bridge stable camera HUD
Long Bridge only: stable compositor wrapper for focus/Attack Order, Deselect, menu and panel, no reparent/recreate during paint, update hidden/aria/text only when actual state changes; camera board translate3d on actual x/y change, dimensions and SVG viewBox only when layout changes. Actual portrait390/landscape844 walk/pan DOM identity and fixed screen bbox, old67 focus/201 panel walking mutations→zero new HUD mutations; viewBox churn134→0 after layout; actual menu/recenter/focus/deselect/owned selection and pan no native action. Exact .392 four actives rerun passed, no native or other mode changes. Physical Android not verified. Next smooth lock/free camera.


### v0.15.394 — Bridge smooth locked/free camera
Long Bridge only: time-based RAF eased automatic follow (actual31 camera transforms/10 native ticks per500ms), input inverse uses displayed board offset, freeze during aimed/held/drag gestures. Deselected empty single-finger drag adjusts locked follow anchor with no group/hero action; two-finger empty-field drag switches free canonical world center, retains independence on real hero movement and orientation change; owned roster short pointer or Menu Center camera relocks. Genuine touch roster relock works even if browser suppresses synthetic click after pan; suppress duplicate events. Regular Team Fight group selection unchanged; held recruit+second-finger skill aim remains separate, static HUD preserved. Actual portrait/landscape native move, locked/free/rotation/relock and held Square Steel cast, no accidental group/movement from pan. No native/transport change, physical handset unverified. Moving recruit direct drag redirect separate native validation stage.


### v0.15.395 — Redirect moving recruit by direct drag
Modern regular Team Fight and Bridge: true short tap moving recruit still Stop, but direct hold/drag starting on actually moving recruit preserves motion until release, then issues one explicit new literal move endpoint with redirect395:true, no intermediate stop. Native preview/action accepts only explicit true flag on legal moving basic move, no committed special/stun/root/legacy bypass; detach one group member, others continue. Wire validation only true move flag, rejects malformed/other action, native owner rejects other-player. Actual five mobile sizes/modes regular320/390/844 and Bridge390/844, actual hold150ms no action, drag one accepted redirected move, tap one stop; mixed real two-browser guest redirect/forged and malformed rejection. Camera inverse actual displayed easing offset, standard aim gestures unaffected. No CPU behavior change (100-tick exact parity), no other mode effects. Physical handset/external ICE unverified.


### v0.15.396 — Compact dismissible Bridge shop
Bridge Siege only UI: tiny collapsed Shop pill, always-visible XP/gold, explicit open compact scroll panel (~300×395 portrait,320×285 landscape). Outside dismissal consumes pointer sequence and immediate synthesized click so no underlying menu/move/ability; auto-close when legal home/dead availability ends or valid order starts, return/respawn never forces reopen. Actual native weapon rank and hue purchase, dead buy and respawn, outside no native/menu action, actual Hammer aim/cooldown while closed, departure/return and away-disabled pill both390×844/844×390. Exact smooth camera and redirect UI preserved, no native/transport/other mode change. Physical handset not verified.
Fresh Bridge portrait spawn obstruction also fixed: compact184px lower-right skills, progress/shop top-left below menu, transparent nonbutton container and disabled hit-through. Actual fresh390×844,320×568,844×390 hero center and every tested forward0–30/side±6 world point accessible, actual hold-drag move x45 and no page errors. No physics change.


### v0.15.397 — Bridge farming visibility, safe last hits and late siege pressure
Fresh long Bridge Siege only: reachable estimated lethal minion before nonurgent hero/escorted tower, otherwise original movement/support/skill/urgent defense preserved. Thicker minion team HP bars, low-HP enemy numeric and gold outline only actually in selected native range with estimated primary damage sufficient; genuine credited own last-hit float +4g/+12 XP, nearby teammate XP only. No fake or duplicate reward. Bounded study 3 matched120s minimal farm minion kills106→106, gold424→424, hero KOs8→8, minion hits340→359; broader movement reduced farm and rejected. Late respawn6→9/12/15/18s each3sim min, conservative healthy escorted objective AI, real escorted structure damage +50% after6sim min/+100% after9 (only actual legal attacks with friendly minion within30), visible indicator; no hero damage or artificial timer win. Baseline 1/6 completed by15 real min, corrected intended-kit matched4 baseline0 finish vs respawn+escort1 at13m10 real; final pressure two stalled active cores improved115.994→49.49 and200→77.604 but still cap, not guaranteed finish. Exact rebase preserves redirect/shop/spawn/camera. Native pressure/farm/redirect/transport and old parity, actual all4 farm/indicator, guest credited +gold/XP and host XP only, compact/gesture regression, no campaign or normal mode change. Physical handset/external ICE unverified. Next actual six/seven coherent march waves.


### v0.15.398 — Coherent six-minion Bridge marching waves
Fresh long Bridge Siege only: exactly3 Circle melee frontline (x15, y40/50/60),3 Moon ranged rear (x7 same slots), every third wave seventh Triangle captain at front x21/y50; mirrored opponent, native wave IDs, common march anchor/speed, local actual per-role engagements and bounded regroup survivors, no teleport or despawn. Active cap42 per side, only full wave if slots available each existing10s cadence, otherwise skip; no stats/XP/gold/late pressure/hero speed change. Captain existing inspire actual. Native unopposed spacing, actual engagement/root/regroup, cap consistency, Marking Bolt KO cleanup, CPU90s bounded72 retained and old parity; two protocol clients actual69-minion snapshot27,374B; actual390/844 distinct six rows and third captain, mixed guest six-wave/real last-hit wallet+4/nearby host XP only. Physical handset/external internet unverified. Next camera physical usability correction.


### v0.15.399 — Bridge camera spawn clamp and explicit free fallback
Physical report investigated: old fresh hero x15 and minimum viewport center108.2, bounded bias ±0.32viewport could not reach actual visible center, so deselected one-finger ahead visibly0. Fix accumulate from actual clamped camera center with bounded anchor preserving lock; actual fresh ahead/reverse ±30.77 world, baseward clamp0 physically correct, midlane both ±30.77, no native actions. Two-finger empty scan works selected/deselected/moving even simultaneous CDP pointers (touch-action:none, no cancel); original native order continues, independent free camera shift~31–32world, no move/stop/cast/group. Add explicit Menu Camera Locked/Free fallback; free+deselected one-finger scan independent, selected one-finger still move, Recenter/roster relock, skill chord separate. All three actual tests exact .398 rebase both390/844; no native/transport/other changes. Physical Android two-finger failure not reproduced locally, physical handset not verified. Next compact lane and preparation delay.
Latest user preference before release: reverse two-finger empty-field camera scan and deselected one-finger camera pan (locked or explicit Free) only. Selected actual move/redirect destination and ability aiming unchanged. Actual direction tests use the new natural grab-map direction and reachable spawn boundary.

### v0.15.400 — Compact Bridge lane and opening preparation
Fresh Bridge Siege map 640 world units (old 1280 retained for legacy markerless matches); outer towers x235/405, inner95/545, cores30/610. Both outer towers at least half visible at neutral midpoint in real320/390 portrait and844 landscape, same combat/body/hero speed/range and camera orientation. First wave 35 simulation seconds (28 real default), slowest recruit Octagon reaches outer staging in16.32 real seconds with prep margin; no minions before deadline, clear countdown, AI naturally stages during prep; normal 10s cadence thereafter, exact 6 then6 then7. Passive gold retained, no wave/hero/weapon stats changes. Native validation, actual solo entry and mixed two-context preparation/first wave/guest movement, camera direction unchanged across compact geometry. Physical phone and public Internet WebRTC unverified.

### v0.15.401 — Bridge quick minimap
Bridge Siege long map only: compact fixed right-edge vertical strip shows both teams, four towers/two cores and current visible camera rectangle. Tap/drag immediately moves free camera to clamped lane position without issuing native actions, changing selection, or intercepting field outside map. Recenter/portrait relocks. Actual portrait390×844 and landscape844×390 compact marker640 explicitly validated, viewport33.8% lane, center x224→320→480 and clamped108.2/531.8, unchanged hero/selection, six markers and static overlay. No native/transport or regular Team Fight change. Physical handset unverified.

### v0.15.402 — Bridge renderer lean mode
Bridge Siege only: no minion-origin projectile/impact rendering, no flying damage/heal/reward numbers; actual native attacks and farm events unchanged, compact static actual LAST HIT +gold/XP notice, target/low-HP cues retained. Cull offscreen entities/visual geometry by viewport bounds, stable detached living nodes, avoid unchanged style/markup writes. Hero telegraphs and aim, tower danger, minimap retained. Actual same roster/event populated ~30 minions baseline vs candidate portrait NPC DOM36.2→29.6, mutations31373→3302 (−89%), SVG children39.45→10.66 (−73%), measured setter47.7→16.2ms per sample, flying numbers11.09→0; landscape NPC mutations30628→2706 (−91%), SVG children37.35→8.66 (−77%), setter42.3→12.6ms, flying numbers11.09→0. Browser rAF already ~60 both; no physical GPU claim. Actual native credited last-hit +4g/+12 XP static HUD both390/844, minimap both. No core/transport changes.
Current previously studied core four scripted matches 4/4 valid, three actual core finishes (Hard Square lost8:34, Hard Moon won13:06, Hard Ninja capped15m, Beginner Crown+Lens co-op won1:59), Hard all Lv10 and substantial surplus gold; not a human balance or uniform duration guarantee. No extra tuning.

### v0.15.403 — Watchful Span, Bridge Brawl music
Exact user-provided MP3 Watchful Span (1,550,289 bytes SHA256 a91dc8f96e526074f1a8f3fab6c8a2a955b84241529c7d990698dbe34aad88fa), unchanged audio bytes, MP3 48kHz stereo 196kbps 62.424s, measured decoded mean −16.8dB peak −3.5dB. Added to unique Bridge Brawl theme through existing cabinet audio player (loop/music mix/master/mute/visibility/gesture behavior), active in Bridge menu, solo draft, private room and either match variant, returns to previous regular music on exit. No settings choices or other mode tracks changed. Offline 285 assets; no new source music.

### v0.15.404 — Bridge towers incinerate minions
Fresh Bridge Siege only: tower minion damage36/time1s, old12/1.6s, hero12/1.6s unchanged, range22/target priority retained; structure HP125/core200, waves, skills/economy/late pressure unchanged. Actual native isolated6 standard clears5.0s between shots (5.4s incl approach), tower24HP loss early/48 late; captain7 clears6.0s, loss19/38. Old wave still4/6 alive after9.5s and old late captain destroys full125HP tower. Five matched valid native cases old→new: Square Hard loss8:34→8:31, Moon Hard win13:06→15m cap, Ninja Hard cap→win11:31, Beginner co-op win1:59→2:39, idle Beginner win4:38→13:22 (AI carries); 4/5 genuine core finishes both, difficulty/composition variability remains. Actual390/844 native six distinct minion KOs incl1s cadence/fullHP and hero12, visuals preserved, no orders; current protocol marker/legacy validation and crowded snapshot44 minions23.8KB pass. No physical handset/external Internet verification.

Bridge camera local-own respawn addition: actual owned hero transitions dead→alive, reset locked follow anchor/free scan and select respawned hero, cancel held old gesture without native input, minimap aligned. Other ally respawn does not change free camera. Actual portrait390 and landscape844 free82% unchanged other respawn; owned x15 respawn snaps clamped17%, actual hero visible, held minimap release consumed, zero native intents; normal scan/relock/Steel subsequently pass. Co-op ownership uses native controller IDs, no remote physical test. No other mode camera changes.

### v0.15.405 — Bridge optional Auto Buy default ON
Fresh Bridge Siege human owner per-device preference ON by default, compact setup/HUD/shop toggle and no forced overlay. Native owner-only authorized toggle, pays existing legal hue/branch costs every1s at home/dead/respawn only; no free family swap, no skill spec/major automation, respects manual current family/hue and preferred branch until cap, no midlane purchase, campaign untouched. First passive paid eligibility25s; off stops immediately and manual works. Native both owners independent, forged rows/actions rejected, legacy .404 replay parity and both OFF 40s exact behavior, synchronized90s crowded44-minion23.9KB snapshot. Actual390×844/844×390 default ON native paid 45g with fixture funds, OFF stopped, manual rank worked, same authoritative HUD/shop state, reload preference OFF persisted; mixed local relay host ON guest initial OFF, guest enables and buys authoritative, forged other-owner malformed rejected. Physical handset/external network untested.

### v0.15.406 — Bridge fortified towers and hero aggro
Fresh Bridge Siege only: outer HP250 (2×), inner300 (2.4×), core200 unchanged. Single target minion incineration36/1s and hero12/1.6s unchanged, no invented AoE. Actual enemy hero direct damaging hit against allied hero in tower range, with aggressor itself in legal range, creates temporary3.2s aggro (shield contact counts, misses/parry/periodic/Blue collateral do not); target out of range/dead clears, ordinary minion priority resumes, structure gate retained. Native lock/shot warning visible actual target only, no additional particles or flying numbers. Actual390/844 natural CPU and own controlled hero aggro, two12HP shots at1.6s despite nearby minions then normal36 minion KO, static TOWER LOCK clears. Five matched exact .405 Auto Buy ON→fortified cases all valid with4/5 actual core finishes each: Square Hard loss7:19→6:04, Moon cap15→win14:11, Ninja win9:16→cap15, Beginner Crown/Lens co-op2:59→4:01, idle Beginner13:22→14:02. No late/core/balance tuning beyond requested fortification, variability remains. Physical handset not tested.

### v0.15.407 — Bridge softer cadence and narrow tower retreat AI
Fresh Bridge Siege only: wave interval16 sim seconds (12.8 real at default vs8 previously), prep35 unchanged, actual first35/51/67 with 6/6/7 and seventh Triangle captain. Revised AI only actual active tower lock lowHP retreat (Hard<40%, Beginner<33%) not blanket healthy/no-escort restriction; existing reachable last-hit, healing/support roles and difficulty unchanged. Direct native x395→383 retreat, expires to normal policy, safe farm+4g, Moon heal, old400tick replay parity, crowded90s26 minions21.2KB. Actual390/844 countdown and native six/seven waves,17 AI minion rewards in95s, no user inputs. Initial20s with blanket safety rejected 1–2/5 finishes, cadence-only20s2/4. Final16s breathes but can still prolong Hard fights; bounded results separately recorded. No XP/economy/hero/tower changes, subsequent sustain audit separate. Physical handset not verified.

### v0.15.408 — Bridge AoE sustain only from hero contacts
Bridge Siege only: Moonshot self-heal12 per actual struck hero, no minion/tower/core healing; Inverted Sanctuary Bolt self-heal7 per distinct hero contact, no minion/tower/core; Heptagon Blood Bloom actual hero HP drain only self-heal (marked bonus preserved), minion damage/root and healing other hero allies unchanged. Native actual six/seven all-hit wave Moon72/78 capped→0 (damage108/126 unchanged), Bolt42/49→0 (damage84/98 unchanged), Bloom60/70→0 (all roots/damage unchanged); mixed heroes retains Moon12, Bloom10 + ally12, Bolt14 self from hero ally/enemy plus ally14; explicit tower/core damage18/10/14 unchanged selfheal12/10/7→0. Ordinary Team Fight cast state exact previous, bounded minion-target Death Coil16/Blood Tether25 full state equality. All20 audit: no other uncapped AoE hit-count heal found, capped Marks/CC/normal lifesteal/Star/Crown/Shield intact. No other gameplay or economy changes.

Exact actual browser10/10 390×844/844×390: real touch committed Moonshot6/7 each18/no selfheal, Bolt6 each14/no selfheal, Bloom7 each10/all rooted/no selfheal; ordinary 1v1 Moon actual hit heals12/HP40→52. Valid disposable wave positioning; no synthetic damage. Five paired exact .407→.408 all valid: 2→3 genuine finishes, Square Hard loss14:07→9:52, Moon cap15 stays, Ninja cap15→win10:24, Beginner co-op5:40→6:01, idle cap15 (identical). Observed matched Moon Moonshot309.5→50.65 and Bloom230.8→83.1HP lower-bound heals; Ninja Sanctuary Bolt424.1→178.6 exact. No further tuning.

### v0.15.415 — Bridge playability audit and targeted polish
Authoritative newer main .414 ff51fa7fb2f41c430167791b80a4583889aa6035 was preserved (dev .408 ancestor). Exact .414 public SW+285 backup verified before edits. .414 audit eight native UI-format scripted cases, 8/8 valid, six genuine core wins (Square Hard6:13, Moon Blade Hard12:37, Ninja Daggers Hard8:44, Crown/Lens co-op Beginner9:24, Fourpoint Hard8:10, Lightning Focus Beginner4:24; Octagon and idle Circle Beginner capped15). 23,864 exact shared XP checks, 47 heroic choices/374 casts, 697 globes/569 pickups; active Lv6 typically2–2:45 real; surplus gold in long matches, no blind balance adjustment. All120 class×weapon,240 regular and240 heroic ability cases native valid. Current click enemy chase, ground move/cancel, point aim move-and-cast with visible queue actual working; unchanged. Corrected unclickable heroic buttons (pointer-events:none inherited) and tiny 47.5px/8px cards; optional readable Heroic picker and normal touch selection. Correct selected alternate heroic Major preview all40 actual upgraded cast cooldowns, Staff Heal18 and gear-scaled displayed cooldowns/spec. Neutral globe now skips closest completely healthy team so wounded eligible opponent may pick after4s; unchanged heal12%, XP5, timer. Three paired .414→.415 native matches all summaries byte-equivalent, 9,186 valid/shared XP checks. Android packaging version resynchronized after .408 stale metadata, normal PWA and music preserved. No broad balance, weapon stats, hero kits, progression, other modes or save changes; physical Android/Internet WebRTC unverified.

### v0.15.416 — Six distinctive Bridge Heroics
Fresh Bridge Siege only, gated heroic416, old markerless rules unchanged. Triangle Spearhead actual directional line charge20 damage+1.5s hero stun, corridor-crossed allies inspire20% attack/move4s without commanding allies. Ring Fortress Ring shield22 self/near allies4s and personal guard35%4s, can cast while rolling without cancel. Pentagon Precision Barrage replaces original instant double hit with 5s actual ordinary basic fire while walking, no rate/reset, Battle Tempo retained. Octagon Break the Line targets hero, throws behind Oct (18 damage/stun1.5s) and pushes other nearby heroes7 from landing; no minion toss. Crown Royal Decree enemy hero mark15% incoming5s and12 direct, no structure. Star Falling Star 5s landed primary basics additionally deal6 nearby other minions/heroes, no extra structure damage, nonrecursive, no duplicate Dive burst. Original Lens/Shield/Fourpoint/Moon and other pairs unchanged, 30–34s cooldown and actual Lv10 major. Six targeted native effect/expiry tests and all40 casts+Major cooldowns, legacy replay exact, owner protocol validated; five matched .415→.416 all17,386 validity/sharedXP, 4/5 genuine finishes both (Square6:13→10:41, Oct cap both but enemy core exposed now155, Ninja8:44→8:20, Crown co-op9:24→10:03, Fourpoint8:10→13:53). No balance tuning. Actual 390/844 six choices/casts, native-driven VFX, Class Info both choices before selection; close stale Match Menu on Info opening to prevent intercepting subsequent input. No normal kit or other modes/saves changes. Physical handset/external WebRTC unverified.

### v0.15.417 — Bridge Siege Friend Versus
A new private friend-versus entry in Bridge Siege: host and guest independently choose one of three disjoint seed-drawn heroes, each controls only their own opposing recruit with two AI teammates. Mirrored center spawn and respawn; native hero ownership, opposing team AI and shared XP, same existing Siege weapons/skills/Heroics/economy/waves/towers/core and no campaign data. Each device sees its own team friendly and own base at bottom in portrait or left in landscape, with inverse world aim, movement, minimap, shop, selection and camera. Independent ready, no guest host-choice wait; existing same-side co-op, Solo and Team Fight unchanged. Owner-bound transport rejects forged other-hero actions, legal guest Heroic choice is now forwarded; disconnect stops play with return-to-menu, no CPU human takeover. Native 50 drafts, 90s exact ordinary/solo/co-op replay, both actual core-destruction winners and center respawn, two full native opposed scripted finishes; browser actual two-context local relay both mixed viewport orientations, shop/move/independent ready/camera/disconnect and guest Heroic choice/cast. Public internet and physical Android remain unverified. Same-origin pinned PeerJS avoids CDN loading dependency, retains existing public signaling and optional CDN fallback; no new paid service.

Verified native full matches (seed12 Hard 14:14.96, seed59 Beginner4:20.56; both guest wins, not a side-balance claim), 5,578 valid/shared-XP checks and both owner core wins via real damage on exposed cores. Actual two-context guest Heroic both choices, actual opposing hit/KO/respawn, mirror camera. Pinned official npm PeerJS 1.5.5 original MIT license, SHA512 verified against registry; JS 86,948B SHA256 7604d8c31bec4f134b0d15c2d80b1d095ea18af005354f439f14291fcd7b4168. Actual same-origin root/nested path constructor without CDN, public host via cloud proxy still connecting; no external connectivity claim. PWA installability errors0 and all287 exact cached assets offline; Android web prep 17 music tracks, APK not compiled.

### v0.15.418 — Regenerating Bridge structure shields
Fresh Bridge Siege only (`shield418`): each tower 30 absorb HP, each core50. Existing permanent HP250/300/200, sequential tower/core protection, damage multiplier, aggro and wave cadence unchanged. Actual positive damage consumes shield first and resets the 10-second quiet timer even when no permanent HP is lost; then the shield recovers at5 HP/s to its cap, never permanent health. Dead structures have no shield; protected structures cannot take shield damage. Shield-only contact causes no heal, reward, mark or on-hit progress; actual HP-loss rules otherwise preserved. Native/transport validates marker, values, timestamps, owner and legacy snapshots. Existing viewport-culled structure renderer shows stable cyan separate shield bar and amount/recovery cue, no additional FX or flying numbers. Native matched4 cases 26,626 validity checks, 3/4 actual wins each with1 cap; median genuine match10:03→10:43, first towers generally preserved longer, Lv6 nearly unchanged. Actual 390/844 separate shield/HP loss/recharge, versus two independent clients both mixed layouts and guest Heroic choices. No further balance tuning. Physical handset/public WebRTC unverified.

### v0.15.419 — Ultimate shortcuts and direct aiming
Bridge Heroics UI only. Keyboard R invokes the actual available selected owner's Heroic (self/area casts once, aimed arms or cancels); no cast before Lv6, choice, or cooldown. For aimed Ult button, direct press+drag gives actual native range/target/approach preview, releasing legal battlefield aim commits exactly once through existing move-to-cast; tap remains arm then tap-to-cast, invalid/canceled/offfield release does not cast. Existing regular skill chords, camera, weapon and focus controls unchanged. Corrected previous queued Heroic/weapon accessible label lookup crash using native skill metadata. Actual8 solo tests390/844, directed line/point and enemy/ally release, R and validity gates, zero page errors; actual guest R and drag opposite layouts over local relay owner-only authorization. No native rules, economy, Heroic effects, shield or other mode gameplay changes. Physical Android/Internet WebRTC not verified.

### v0.15.420 — Bridge Crown Royal Pulse 12
Fresh Bridge Siege (`crown420`) only: Crown Royal Pulse base12 healing to self and nearby injured allied heroes and base12 damage to nearby enemies/minions (from4/4), same3 simulation seconds and radius12 base/16.2 wide. Existing weapon/hue/wound modifiers preserved (neutral Lance12/12, Staff18 heal and9.6 damage), no per-minion self-heal/new rewards, other modes and markerless snapshots exact. Class info/chooser truthfully lists base and equipped values. Native actual pulse, caps, enemy hero/minion and wounded heal, ordinary/older exact40s replay, native room marker/forged validation. Three matched pairs 17,109 valid/sharedXP checks, all6 actual finishes same winners: no-Crown Square byte-identical7:30, Crown Staff/Lens co-op win10:43→10:16, opposing CPU Crown Fourpoint loss12:02→9:00; stronger aura pressure expected, no extra tuning. Actual390/844 pulse ring and exact heal/damage/inspector. Physical handset/public WebRTC unverified.

### v0.15.421 — Slower Bridge leveling
Fresh Bridge Siege (`xp421`) only; cumulative XP thresholds Lv1–10: 0/20/90/190/330/540/800/1120/1510/1950 (old0/20/80/160/270/420/600/820/1080/1380). Lv2 second skill unchanged; Heroic remains Lv6, spec points unchanged at3–5/7–9, Lv10 major/cap unchanged in level but higher XP. Reward values, shared/team catch-up, gold, shops, combat and other modes unchanged. Native actual minion last-hit unlocks level2/6/10, caps1950 and rejects malformed/legacy mismatch. Four matched pairs 24,636 valid/sharedXP, same3/4 genuine finishes and same winners, Lv2 unchanged31–47s; host Lv6 old133–168s→175–198s, Lv10 previously all4→2/4 (9:10,10:12), two finish before Major. No broad tune. Actual390/844 level2/5/6/10 HUD/actual Heroic choice and spec/Major, room marker validation; versioned historical browser fixtures use active curve rather than old fixed thresholds. Physical handset/public WebRTC unverified.

### v0.15.422 — Actual Auto Buy purchase notices
Bridge Siege UI only. Plain-text brief purchase status for local owned hero, based on actual successful positive-cost native weapon branch or hue events (Auto Buy or manual), displays exact name/rank/color and gold cost; last two aggregate, clears after2.7 wall seconds, stable DOM and pointer-events none. No other owner or AI/failed/free-switch spam. Actual mixed host844/guest390 authoritative purchases: host Blue15g; guest Black15g plus Daggers Sharp Edge1 30g, each sees only their own actual events, stable node and clears. No native/transport/XP/economy/other mode change. Physical handset/public WebRTC unverified.

### v0.15.423 — Composition-aware Bridge builds
Fresh Bridge Siege (`build423`) only: deterministic actual roster-based recommendation for all20, considering allied frontline/healing/fragile roles and enemy healing/melee/ranged tendencies. Crown Staff with two fragile allies, Focus with frontline+healer, Hammer with no other frontline (other classes maintain role identity). Auto Buy ON may select free family once during opening or first valid move before departure; no switch after departure, invalid move pure, manual family/hue locks explicit, Off respected; CPU fills use same legal policy. Hue recommendation follows existing actual family-compatible component path (anti-heal vs sustain, splash vs grouping when available), reason describes actual final hue effects; actual successful auto family/hue notifications include reason, own hero only. Heroic recommendation uses own role and enemy actual profile context, humans still choose freely; Circle/Lightning/Hept actual recommendations change on melee vs ranged opponent. No human auto skill/spec/Major. Native all20 both sides60 seeds, actual manual/auto purchases, owner and malformed record validation, old exact replay. Three matched same winners/all finished, 5:57→13:59 Square,9:33→9:26 Crown/Lens,9:50→7:21 Fourpoint; 16,833 valid checks. Final enemy Heroic advisory rerun exact same three outcomes and times,9230 valid. Actual mixed390/844 host auto Staff/White reason, guest manual Blade/Yellow and alternate Heroic retained; no new shop complexity. Physical handset/public WebRTC unverified.

### v0.15.424 — Distinct weapon capstones and clear build trees
Fresh Bridge Siege only (`shopDepth424`). All six existing weapon families retain base role and two independently purchasable tracks (rank1 30g, rank2 65g); rank2 generic stat increment replaced with actual distinct capstone. Blade Finish low-health hero one capped follow-up per basic sequence and Riposte Ready Strike shield8/2s. Hammer Stagger hero shove6 instead of3 and actual hero hit guard20%/2s. Lance long-range landed hero spacing move+15%/1.5s and partial primary guard pierce25% (not shields). Staff rank1 Heal reach+4 base, Triage actual Staff Heal second wounded other ally6 base and Life Ward target12 absorb/3s. Focus alternating actual class attack/defend reduces opposite remaining cooldown15% capped2s, rank1 B spell factor+5pp instead of basic; no ult/weapon/queued false proc. Daggers ramp retained during walk until normal expiry (no walking basic) and Quick Step16 vs10. Hero-only damage capstones, no extra minion sustain, no recursion/duplicate/forced build, cost/XP unchanged. Native metadata exact Attack Power/basic, Ability Power/spell and Healing Power separate; shop compact current/next rank preview, six role family options, hue actual available/current first then locked predecessor-specific base/secondary/tertiary/hybrid and signed gain/loss, purchase notices exact capstone name. Native all12 actual capstones both owners, real shared-room snapshot and forged marker/proc validation, old replay exact. Three matched .423→.424 23,635 valid/sharedXP, same outcomes (2 caps, co-op win9:26→9:21), no tune. Controlled actual rank2 unbound 10s: Moon Staff18 basic damage/Mend42/Moonshot14.4; Blade44.16/22.4/15.3; Daggers48.48/9.8/14.4; Focus25.6/28/25.2. Circle Daggers84.158 basic/Slash25.92/HP62, Focus39.995/45.36/HP70 and faster skills, Hammer42.4/27.54/HP97. Not live meta/win claims. Actual 390/844 shop purchase Focus Reverse Cast and Staff Triage, correct power values, Blue→Green→Cyan and White→Astral actual legal path, signed effects, no overflow. No broader class-kit or other mode change. Physical handset/public WebRTC unverified.

### v0.15.425 — Nearest legal ability range
Fresh regular Team Fight and Bridge (`range425`), including private rooms. Ground/point ability taps and drag/two-finger aim beyond effective reach now cast at the closest legal point along the ray, bounded by world and actual skill range, instead of initiating ground approach. Native preview/action share normalization; full-length directional geometry/dash/roll and Lens continuous aim-distance cone preserved. Explicit enemy/ally recruit-target skills continue existing approach-and-cast, basic attack/focus/movement unchanged. Markerless legacy replay exact40s. Native32 regular skill actual casts ordinary/Bridge, both-side point and targeted Heroics, upgraded Quick Step, nonfinite rejection, corners and actual normal/co-op/opposed guest cast/target queue. Actual mobile4 regular tap/drag/chord (Lens preserved), 8 Heroic R/aim/target cases both390/844, mixed guest far Eclipse host-authoritative max48.6 no queue. Corrected stale historical shop fixture selecting actual available free family instead of first generic disabled branch in new layout. No Bounties or other mode changes. Physical handset/public WebRTC unverified.
