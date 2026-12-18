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
9. [x] Recruit identity and animation. Initial motion verified in run 50387128346; extended purchase role outline, 20 soundtrack-sampled arpeggios, 1,320 SVG/combat comparisons, reduced motion, offline and Android preparation passed in run 50389458694. Subjective listening feedback remains open for final audio mix. User-reported portrait army compression: explicit layout areas, minimum recruit art sizes, compact formation strip, and short-landscape two-column layout passed all 16 layout regressions in run 50393013645.
10. [x] Combat readability and satisfaction. Recorded combat outcomes, unit HP meters and reduced motion passed full verification in run 50394242186.
11. [x] Fusion, formation, Architect and victory reward feedback. Include distinct subtle crafting tool selection cues and successful merge, add, trim and split sounds; prioritize sampled soundtrack timbres and fading echoes; audition before final mix. Thirteen sampled crafting selection/action, Gold/Platinum, formation, Architect and victory cues passed verification in run 50394774669. Subjective listening remains open.
12. [x] Consistent Grove aesthetic, sound, typography and transitions. Shared menu/dialog palette, subtle reduced-motion-aware transitions, independent music/effects mix, shared three-voice sample budget and sound-preview dialog passed verification in run 50395923217. Preserve both arena appearances and existing music preferences.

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
Main: v0.8 web released, Android debug APK published from the same source. Main release verification 50386377563; Android run 50386543358. Direct itch upload and Cloudflare remain unverified. Presentation branch v0.9-presentation: milestone 9 completed automated verification (50389458694), with final subjective audio audition still open. All eleven tutorial exercises and eleven milestones passed; Beginner Arena simple simulated player won 3/12 games, real novice feedback needed. Preserve Custom Arena, 3s/5s, 16 Architects, music, saves and multiplayer. Next: verify milestone 12, then plan synchronized v0.9 release and privacy-conscious player-feedback instrumentation. User likes the sound effects so far. Fullscreen-safe restart confirmation and persistent Freeze visual feedback committed; verification pending. Attack polish candidate branch v0.9-attack-polish: ten silhouette-oriented attack trail styles, short offensive thrust/defensive brace, localized hit/blocked contact, existing sounds and recorded effects preserved. Full regression and subjective device visuals pending. Integrate only after verification. v0.9 candidate is not a public release.
