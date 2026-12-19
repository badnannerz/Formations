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
13. [x] Opt-in local-only playtest metrics implemented: tutorial starts/completions/exits, mode starts/rounds/outcomes/exits, categorized CPU actions, approximate interaction time, relative-day retention, explicit JSON export/erase. No automatic transfer or identifiers. Full privacy and regression verification passed in run 50404318876.
14. [ ] Closed beta, approximately 30 initial testers, structured feedback. Protocol, tester instructions, feedback form and offline aggregation utility prepared in beta/. Enrollment and real observations remain outstanding.
15. [ ] Address observed confusion and churn. Targets (not measured results): 80% tutorial completion, 35% D1, 15% D7. Larger samples required for reliable retention estimates.

## Phase 5 — launch
16. [ ] Branding, store icon, screenshots and copy.
17. [ ] Short gameplay hook and trailer.
18. [ ] Community outreach, soft launch, monetization review, iOS preparation.
19. [ ] Store submission readiness and synchronized release.

## Handoff — current checkpoint
v0.9 presentation and attack polish passed combined verification 50402636767: all 16 recruit layout tests, 20 standard/flipped attack profiles, Arena and Journey restart confirmations, Freeze states in both themes, save/offline, audio and Android web preparation. User approves sound direction; physical device visual QA remains open. Main v0.9 web ZIP and Android debug APK published and verified via release assets. iOS preparation on v0.9-ios; unsigned simulator and device builds passed in run 50403945201; Apple signing and paid enrollment deferred at user's request. Preserve Custom Arena, 3s/5s, 16 Architects, original music, saves and multiplayer. Direct itch upload and Cloudflare deployment remain separate. Milestone 13 verified; v0.10 web/Android beta releases published; v0.10.1 patch release published; v0.10.2 candidate fully verified. Keep v0.9 release assets unchanged. Milestones 1–13 verified; milestone 14 protocol prepared, real testers not yet enrolled.

Multiplayer presentation follow-up (v0.10.1 candidate): shared Grove art/palette, explicit host/join controls, waiting code, status, advanced relay and manual fallback, preserved connection logic and back navigation. Regression passed in run 50411026113; no live two-device test yet. Protocol version remains 0.10 Pure; only display/package/cache revision changes.

Beginner shop visibility correction: allocate all four opening slots, display all remaining actual shop stock; compact keeper/hold header frees full recruit width. No economy change. Passed full regression in run 50411553496, including fourth-recruit purchase and all four viewports.

Grove combat v0.10.2 follow-up: prevent legacy blue tile background from returning on attack/target; preserve gold/red outlines, shape effects and labels. Original theme unchanged. Passed run 50417574219.

Follow-up: preserve mounted Grove background during arena redraws; suppress full-card crafting/roster flashes in Grove, add localized tier indicator. Full gameplay audio reuses existing soundtrack-derived samples with immediate synthesized fallback; battle, support, upgrades, shop, movement, ready, round, loss and generic UI cues, independent mixer and extended preview. Automated verification passed run 50418086467 (persistent art and actual audio signal); subjective listening and physical-device flicker QA still required. User clarifies screen flashes during merge, not navigation.

Legend appearance: replace legacy cream surfaces with dark Grove panel, green controls, muted gold serif headings, matching shape tiles and tables. Content and topic navigation unchanged. Passed combined verification in run 50418455120 at three viewports. v0.10.2 release initiated using the exact tested web payload. Physical phone visual/audio QA remains outstanding; direct itch upload is separate.

User reports v0.10.1 displayed on their device and Grove art visibly jumps in front during actions; v0.10.2 Android build log separately confirmed native versionName 0.10.2/versionCode 13. v0.10.3 replaces live arena art with static panel background paint and removes attack/target card fills/outlines/glows across themes. Keep localized SVG motion, impact and numerical feedback. Add native bundle visible-version browser test. User requested rotating menu worlds and selectable arena themes; defer until stable background foundation verified. Physical-device QA remains outstanding.

Additional v0.10.3 work: completed Arena Main menu action in top bar, no quit confirmation, clears completed checkpoint; Beginner heldat and tap purchase enabled at ordinary cost; Beginner excluded from career and both collection trackers (no retroactive removal, no new Beginner achievements yet). Eight Journey-derived menu backgrounds rotate on return and after 18 seconds idle with motion enabled; all eight selectable as static Arena backgrounds, Original retained, Grove default for new preferences. Combined verification passed run 50439144428 including web and prepared native visible v0.10.3, eight menu arts, persisted arena choice, Beginner Hold and achievement isolation, and completed match exit. Existing saved explicit choice respected. Android physical-device flicker and successful merge-specific visual QA remain outstanding. Fixed incorrect verification workflow branch trigger.

V0.10.4 follow-up: Arena same-color/same-rank/same-orientation fusion anywhere, choose surviving ingredient shape, decline without repeated prompt on rearrangement; Rainbow wildcard retained, Gold T2/Platinum T4; CPU deterministic high-corner choice. Legacy Journey/Speed recipes retained. Multiplayer protocol version advanced for changed rules. Replace long attack beams with ten colored projectile glyphs, quick recorded multihit cadence, actual secondary-target projectiles, upward one-decimal magnitude-scaled damage labels. Add nonblocking tier upgrade notice and current/future unlock checklist, Beginner cap, Field Guide link. Candidate verification pending; no physical-device visual QA or balance simulations for the new fusion economy yet.
