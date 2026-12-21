# Formations handoff — v0.13.8.64

Working version: v0.13.8.64, Stable Recruit Drag. Latest public main is v0.13.8.62 (f5319182189bb33c1d9016d7ac155778a3b37c37); .64 is development only. Verify refs before future edits or promotion.
Artifact: Formations-v0.13.8.64-stable-recruit-drag.zip
ZIP SHA-256: 2d13b6e125c703f62c7c543dfe3375fe2cc07538cbbedee997516727e6b7699d
Source: web/; baseline parent f5319182189bb33c1d9016d7ac155778a3b37c37. Recovered exact .63 ZIP and preserved its popup changes. .63 simplified the Arena Arcane recipe popup; .64 stops Sell button text expansion during owned recruit dragging by moving sale price to the floating ghost. No gameplay changes. Android versionCode 29, versionName .64. No APK compiled.
Validation: reproduced changing Sell width at Tier 5; three Chromium viewport cases with successful bench drag (360x792, 792x360, 412x915) now showed identical measured header/control/shop/army geometry before/during drag, no browser errors. 320x568 attempt did not initiate drag, not counted. JS syntax check, ZIP integrity, 149 offline hashes passed. Physical-device touch and live multiplayer not verified. Five changed web files checked against Git blob hashes. .63 popup previously syntax-checked, not visually revalidated here.

Release pipeline: main -> Cloudflare Workers, wrangler.jsonc assets.directory ./web, https://formations.sjanke1108.workers.dev/. Android files mobile/prepare.py, mobile/configure-android.py, mobile/package.json. ROOTED untouched.

Prior .62 balance screening: reported 2,880 battles, 1,040 assertions, all 60 standard Arcane recipes. Greater Arcane win rate 47.9% to 61.5%; targeted ten recipes 15.8% to 48.3%; small samples. Next: investigate weak Greater recipes per ROADMAP.md or user request. Read AGENTS.md before changes. Commit tested changes to development; publish main only on explicit request.
