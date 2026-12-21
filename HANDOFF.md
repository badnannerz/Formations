# Formations handoff — v0.13.8.66 Natural Balance Clarity

Working version: v0.13.8.66. Parent development: 9802cb53c4ad1417f5c6c48d462d8c07bf26b2e2 (.65). Main remains .64 at start of this pass; verify before promotion. Artifact: Formations-v0.13.8.66-natural-balance-clarity.zip; ZIP SHA-256 deaaaefafdc93c150a2b59ba64c0fab0476c5a28a2c3302c37b388b1c796ad30. Android metadata versionCode 31, versionName .66; no APK compiled. Multiplayer wire unchanged from .65 because standard Arena combat is unchanged.

Changes: remove the obsolete color counter triangles, historical matchup calibration cards, and Arcane fixed-affinity descriptions; replace with natural attack-style counterplay. Update Journey lessons, remove forced Red/Green counter-color gates while keeping encounter IDs, and clarify White, Black and ordinary Brown abilities; retain Triangle shape and legacy Speed combat, hybrid Menagerie and Prismatic links. No new Arena balance coefficients.

Validation: 25 essential browser smoke checks passed (10 sample battles and one round in each of four Arena modes); 25 rendered guide pages and seven relevant Journey encounters checked for obsolete triangle claims; JS syntax, ZIP integrity and all 149 offline asset hashes passed. Physical device, full Journey campaign, live multiplayer and deployment not tested. No public deployment requested. Next: hands-on feedback and targeted fixes.

## Previous .65 handoff (historical)
# Formations handoff — v0.13.8.65 Natural Balance Beta

Working version: v0.13.8.65. Parent development and main at start: e7f9f6b6392a8e9941253be3911ebaff68816169 (.64). Commit to development only; verify refs before any requested deployment.
Artifact: Formations-v0.13.8.65-natural-balance-beta.zip
ZIP SHA-256: b2d7a450b6b2491286eeac6e7e012fbd80a5e383ec448791ebf56322aedcfa9f
Source: web/ with index.html at ZIP root. Preserves .64 recruit drag and Arcane popup changes, original audio/assets and save schema. Android metadata versionCode 30/versionName .65, no APK compiled. Multiplayer protocol bumped; peers should use matching builds.

Natural-balance research translated to a playable beta: disable hidden color pair affinity, ladder and Arcane color advantages in standard combat; retain intrinsic color roles, geometry, explicit attack-style abilities and Speed legacy. Red 175% direct; Yellow 70% per strike; Blue splash +50%; direct-only vampirism at 150% effectiveness; White splash recovery; Black repeated-hit thorns and reduced follow-up guard; Brown heavy-hit fortification and remove ordinary Menagerie. Base supports added to Architects and Tertiary; hybrids retain mode restrictions. Legends/tier info updated. These coefficients are provisional beta choices, not comprehensive competitive validation.

Validation: syntax checks and ZIP integrity passed; 149 offline asset hashes verified. Browser smoke check and small combat/arena checks performed; not a full simulation matrix, live multiplayer, native-device or Cloudflare deployment test. Next: prioritize user playtesting and targeted adjustments over exhaustive research. Do not deploy main without explicit request. ROOTED untouched.

Release pipeline: main -> Cloudflare Workers, wrangler.jsonc assets.directory ./web. Android files mobile/prepare.py, mobile/configure-android.py, mobile/package.json.

## Previous .64 handoff (historical)
# Formations handoff — v0.13.8.64

Working version: v0.13.8.64, Stable Recruit Drag. Latest public main is v0.13.8.62 (f5319182189bb33c1d9016d7ac155778a3b37c37); .64 is development only. Verify refs before future edits or promotion.
Artifact: Formations-v0.13.8.64-stable-recruit-drag.zip
ZIP SHA-256: 2d13b6e125c703f62c7c543dfe3375fe2cc07538cbbedee997516727e6b7699d
Source: web/; baseline parent f5319182189bb33c1d9016d7ac155778a3b37c37. Recovered exact .63 ZIP and preserved its popup changes. .63 simplified the Arena Arcane recipe popup; .64 stops Sell button text expansion during owned recruit dragging by moving sale price to the floating ghost. No gameplay changes. Android versionCode 29, versionName .64. No APK compiled.
Validation: reproduced changing Sell width at Tier 5; three Chromium viewport cases with successful bench drag (360x792, 792x360, 412x915) now showed identical measured header/control/shop/army geometry before/during drag, no browser errors. 320x568 attempt did not initiate drag, not counted. JS syntax check, ZIP integrity, 149 offline hashes passed. Physical-device touch and live multiplayer not verified. Five changed web files checked against Git blob hashes. .63 popup previously syntax-checked, not visually revalidated here.

Release pipeline: main -> Cloudflare Workers, wrangler.jsonc assets.directory ./web, https://formations.sjanke1108.workers.dev/. Android files mobile/prepare.py, mobile/configure-android.py, mobile/package.json. ROOTED untouched.

Prior .62 balance screening: reported 2,880 battles, 1,040 assertions, all 60 standard Arcane recipes. Greater Arcane win rate 47.9% to 61.5%; targeted ten recipes 15.8% to 48.3%; small samples. Next: investigate weak Greater recipes per ROADMAP.md or user request. Read AGENTS.md before changes. Commit tested changes to development; publish main only on explicit request.
