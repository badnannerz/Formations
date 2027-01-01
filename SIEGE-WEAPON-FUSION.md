# Siege Bridge weapon fusion — experimental foundation

Baseline: v0.15.491 / 28c97b7ebbcbddc41b7e24f7d5359906dd7de19f. Main and development were both verified at this SHA. No existing gameplay code, version, or release has been altered. This module is not yet loaded by the game.

## Contract
- Six existing classes × six existing base colors; ordered ingredient history; max three.
- First weapon anchors the role; second contributes a class bonus and a hand-authored ordered class-pair passive; third adds a smaller class bonus and an active template. First two tiers have no active. Existing .491 named color mixtures retain their component counts; other mixtures have explicit component labels pending art and balance decisions.
- Cost proposals: 15 / 50 / 100 gold per ingredient; free practice. Bonuses and cooldown values are preliminary. All 36 ordered class pairs have distinct mechanic IDs. The six third-class active templates are not yet unique per recipe. Color variants carry component counts and effect descriptions; actual color proc logic belongs in deterministic combat integration.
- Pure resolve/options/buy functions provide previews and reject invalid purchases. Ownership, base geometry, match state, HP rescaling, cooldowns, and network authority must be enforced by core integration, not by this catalog alone. No existing saves or historical replays migrated.

## Next implementation steps
1. Add a fresh-match opt-in rule and validated ordered equipment state in action-clocks-core.js; integrate authoritative purchase, gold, legacy shop replacement, actual .491 color effect resolution, practice reset and AI selection. Preserve old markerless matches exactly.
2. Implement all passive and active effects in deterministic simulation, with proc guards, hero-only vs minion rules, caps, event attribution, death/reset, cooldown and replay tests. No recursive procs. Suppress old weapon actives until tier 3. Distinct greater mechanics are still a design milestone.
3. Build primary/ingredient selection and full preview in action-clocks.js, then validate portrait/landscape, co-op transport, CPU, accessibility and regression. Version and deploy only after verified integration and artifacts.

## Verification
The exact catalog factory and test function were executed in an isolated JavaScript environment: {"checks":142614,"base":36,"two":1296,"three":46656,"passives":36,"activeTemplates":6}. No browser, game simulation or deployment tests were run. Run the same checks locally with `node migration/weapon-fusion/test-catalog.cjs`.

## Phase 2: opt-in native practice integration
Added `weaponFusion492` only for explicit offline practice fixtures with .491 color rules and the catalog loaded. Native practice purchases, HP rescaling, actual basic attack stats and class heal/spell modifiers use ordered ingredients. Existing named hues work; unrepresented hue mixtures are intentionally unavailable pending general color integration. Legacy shop/ranks/actives are blocked in opt-in mode; greater actives and passive effects remain unimplemented. UI, live Bridge, gold/CPU/transport and versions remain unchanged. Verification in isolated JS: {"assertions":276,"legacyReplaySeconds":40}. This is not a release. Run `node migration/weapon-fusion/test-native.cjs` in a checkout with .491 history.

## Phase 3a: first native passive effects
Nine pair passive hooks implemented: moving charge, spellblade, cast projectile, execute, detonation, chain charge, duelist guard, counter strike and heavy counter. Six directly tested with actual native combat. Other three require direct tests. Passives use bounded sequence/cast ledgers and normal mitigation. Reset/KO clears passive state; markerless matches unchanged. Spellblade arms on actual class damage rather than any cast for now; cast projectile currently resolves as instantaneous damage, not a traveling rendered projectile. Values provisional. {"assertions":571,"legacyReplaySeconds":40,"actual":{"movingCharge":6,"spellblade":5,"detonation":6,"cast_projectile":3.45,"execute":2.52,"duelistGuard":5}}. Still experimental practice only; greater actives, remaining pairs, additional color mixtures, UI and live multiplayer pending.
