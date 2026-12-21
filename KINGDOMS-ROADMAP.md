# Kingdoms — GO roadmap
Base: Arena v0.13.8.64 (e7f9f6b6392a8e9941253be3911ebaff68816169). Branch: kingdoms. All values in KINGDOMS-DESIGN.md are adjustable prototype defaults; no Arena changes.

- [x] GO 1 — Game design bible: castle visual direction, population and casualty contract, economy, time, exploration, scope, save isolation and acceptance criteria.
- [x] GO 2 — Castle visual prototype: original Seedling Grove panoramic scene, aligned layered artwork, clickable buildings with construction-state preview, resource HUD and numbered army strip, home soundtrack. Validate portrait/landscape and keyboard access. No full economy yet.
- [x] GO 3 — Castle construction and recruitment: one build/day, prerequisites, daily income/weekly stock, recruitment, garrison, stack split/merge, save schema and conservation tests.
- [x] GO 4 — Population combat: isolated adapter, deterministic battles, surviving counts, permanent losses, geometry/Arcane tests, no mathematical formations, no Arena regression.
- [x] GO 5 — Adventure map: handcrafted region, movement points, terrain, fog, home return, explicit End Day, save restoration.
- [x] GO 6 — Encounters and resources: neutral guards, capture mines, pickups, loot ledger and guarded paths. Prove the recruit–fight–capture–return–build loop.
- [ ] GO 7 — Hero progression: Architect identity, XP, limited skills, treasure choice.
- [ ] GO 8 — Missions: quest chain, objectives, rewards, regional progression.
- [ ] GO 9 — Rival: budget-aware AI hero, persistent army, castle defense and conquest, defeat/recovery rules.
- [ ] GO 10 — First complete campaign: Seedling Grove region, victory/defeat, tutorial and full save/resume loop.
- [ ] GO 11 — Expansion: additional kingdom aesthetics, building trees, music, palettes and regions only after first campaign playtest.
- [ ] GO 12 — Polish: balance simulations, mobile/desktop/accessibility/offline, physical device playtest, release decision.

At each GO: read root AGENTS.md, HANDOFF.md, this roadmap and design bible on kingdoms; check development for newer Arena changes; isolate changes; update Kingdoms handoff; commit verified work to kingdoms. No deployment without explicit approval. If a future chat requests unrelated Arena changes, use development instead. GO 7 is next. GO 6 closes the first recruit–explore–fight–capture–return–build loop; guard difficulty and long campaign pacing remain provisional. GO 5 provides a traversable 240-tile region, route preview, fog and saved location; landmark interactions are deferred to GO 6. GO 4 is a fixed-encounter combat prototype; mixed-size formation and population economy balance still require playtesting. GO 2 is a vector-art visual prototype; final painted assets remain a future visual improvement.
