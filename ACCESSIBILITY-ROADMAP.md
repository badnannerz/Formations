# Formations accessibility and launch roadmap

The "go" framework: advance the next milestone, verify it, commit a checkpoint, and resolve blocking failures before proceeding. No major new mechanics until outside playtesting supports them.

## Phase 1 — foundation
1. [x] Focus on 3s and 5s; Architect complexity labels and compact portrait; adapt Journey worlds 7–8 to Architect trials. Candidate regressions passed (229 Journey focus checks, 1,343 armor checks).
2. [x] Final Architect balance: Apex 1g, Tessellation 5.2–11.5% HP, Arc 3g with more restrained CPU. Regression passed; final 128-match balance study passed at https://github.com/badnannerz/Formations/actions/runs/50381139314.
3. [x] Stable v0.7 release: verify web, saves, offline cache, performance and Android prep, then merge and publish synchronized itch-ready web ZIP and debug APK. Release preflight: https://github.com/badnannerz/Formations/actions/runs/50381432999. Direct itch upload and store submission are separate external steps.

## Phase 2 — accessibility
4. [x] Main menu: clear Play, Journey, Multiplayer, Lab and Settings; reduce steps to first battle.
5. [x] Beginner Arena: forgiving guided 3s with limited mechanics.
6. [x] Interactive tutorial: recruit, position, color, shape, formation, fusion.
7. [x] Progressive complexity: evolution, advanced colors, Architects, Flip, Arcane. Experienced players may skip.
8. [x] Interface clarity: short tooltips, actionable formation feedback, touch usability.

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

## Handoff — current checkpoint
Released main: v0.7, verified web ZIP and debug APK. Development branch: v0.8-accessibility. Menu, Beginner Arena and all eleven tutorial exercises verified by run 50385216906. Beginner simulation: 3/12 wins with a simple recruit-only player; real novice testing remains important. Interface clarity verified by run 50385580341; all eight foundation and accessibility milestones passed. New scripts are web/js/beginner-v08.js, tutorial-v08.js and clarity-v08.js, loaded at the end of index.html. Tutorial progress keys are included in save backups. Keep 3s/5s, preserve full Custom Arena and existing saves. For v0.8 release, update versions and service worker asset manifest/hashes, use a new release workflow (do not rerun v06/v07 migration), synchronize web and Android packages. Direct itch upload and Cloudflare deployment not verified. Next: finish the v0.8 release preflight and publish synchronized packages, then milestone 9 recruit identity and animation. Avoid introducing major mechanics.
