# Formations handoff — v0.13.8.62

Working version: v0.13.8.62, Arcane Reinforcement. The development branch stores the latest working source; main is the release branch. At this handoff the user requested promotion of .62 to main. Verify actual refs and public deployment status rather than inferring it from this document.

Previous main baseline: v0.13.8.55, commit 52fbf766ec3d765881b2c285f5095014695fcf20.
Artifact: Formations-v0.13.8.62-arcane-reinforcement.zip
ZIP SHA-256: 62dbbe0e8a99f55753f9dbbb915891bf1ae4b61d2404abe8cf2e8abc6297fbe4
Source: web/ (ZIP contents at root). Compare branch head, version title and service worker manifest. This handoff commit includes the complete .55-to-.62 delta; unchanged assets are retained from main.
Release pipeline: Cloudflare Workers via main, wrangler.jsonc assets.directory ./web, public URL https://formations.sjanke1108.workers.dev/. Android metadata in mobile/prepare.py, mobile/configure-android.py, mobile/package.json. Android versionCode 27 for .62. Inspect current Actions workflows before triggering APK compilation; no APK claimed for this release.
Do not touch badnannerz/Rooted.

Changes since .55: Round Recovery Coach (.56); one-time same-color split and discreet marker (.57-.58); Triangle chevron (.59); primary Moon split restriction (.60); generic color tribe retirement (.61-.62); CPU color scoring cleanup and targeted Greater Arcane reinforcement (.62).

Prior reported .62 validation: 2,880 battle simulations, 1,040 regression assertions, 60 standard Arcane recipes screened. Lesser 60.4%, Greater 47.9% to 61.5%, Hidden 70.1% against sampled geometric armies. Targeted ten Greater recipes improved collectively 15.8% to 48.3%. These are screening results, not definitive balance estimates (12 battles per recipe per version). Current publication checks: ZIP integrity and all 149 offline SHA-256 hashes verified; all 14 changed web file blobs staged with exact Git blob SHA checks. Live multiplayer, physical-device checks and public Cloudflare version require independent verification.

Next: investigate weak Greater Arcane recipes in ROADMAP.md, unless the user requests another change. The user prefers incremental GO milestones, ZIP delivery and explicit deployment requests. Future sessions should recover latest working ref/artifact, read current docs, inspect actual code, test changes, commit development and update these records before concluding.
