# Formations accessibility and launch roadmap

The "go" framework: advance the next milestone, verify it, commit a checkpoint, and resolve blocking failures before proceeding. No major new mechanics until outside playtesting supports them.

## Phase 1 — foundation
1. [x] Focus on 3s and 5s; Architect complexity labels and compact portrait; adapt Journey worlds 7–8 to Architect trials. Candidate regressions passed (229 Journey focus checks, 1,343 armor checks).
2. [ ] Final Architect balance: Apex 1g, Tessellation 5.2–11.5% HP, Arc 3g with more restrained CPU. Regression passed; final balance study running at https://github.com/badnannerz/Formations/actions/runs/50381139314.
3. [ ] Stable v0.7 release: verify web, saves, offline cache, performance and Android prep, then merge and publish synchronized itch-ready web ZIP and debug APK. Release preflight: https://github.com/badnannerz/Formations/actions/runs/50381432999. Direct itch upload and store submission are separate external steps.

## Phase 2 — accessibility
4. [ ] Main menu: clear Play, Journey, Multiplayer, Lab and Settings; reduce steps to first battle.
5. [ ] Beginner Arena: forgiving guided 3s with limited mechanics.
6. [ ] Interactive tutorial: recruit, position, color, shape, formation, fusion.
7. [ ] Progressive complexity: evolution, advanced colors, Architects, Flip, Arcane. Experienced players may skip.
8. [ ] Interface clarity: short tooltips, actionable formation feedback, touch usability.

## Phase 3 — presentation
9. [ ] Recruit identity and animation.
10. [ ] Combat readability and satisfaction.
11. [ ] Fusion, formation, Architect and victory reward feedback.
12. [ ] Consistent Grove aesthetic, sound, typography and transitions.

## Phase 4 — player feedback
13. [ ] Privacy-conscious instrumentation of tutorial completion, session behavior and retention.
14. [ ] Closed beta, approximately 30 initial testers, structured feedback.
15. [ ] Address observed confusion and churn. Targets (not measured results): 80% tutorial completion, 35% D1, 15% D7. Larger samples required for reliable retention estimates.

## Phase 5 — launch
16. [ ] Branding, store icon, screenshots and copy.
17. [ ] Short gameplay hook and trailer.
18. [ ] Community outreach, soft launch, monetization review, iOS preparation.
19. [ ] Store submission readiness and synchronized release.

## Handoff
Current candidate branch: v0.7-formation-passives. Released main baseline remains v0.6 until release workflow completes. Candidate Architect source is migration/v07/architects-passives.js; release.py materializes it into web/js/architects-v06.js and rebuilds hashes. Journey edits are already in web/js/13.js. Do not run the old v0.6 migration over a materialized release. Preserve old saves and music. The Android APK is debug signed, not a Play Store release. Continue with milestone 3 verification and then milestone 4, not another open-ended balance pass.
