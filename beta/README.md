# Formations v0.10 closed beta

## Goal
Observe whether first-time players understand recruiting, positioning, color and formation bonuses, then voluntarily return. This is a usability beta, not a statistically representative balance or retention study.

## Recruitment
Aim for 30 adults: 15 casual/non-strategy players, 10 strategy players, 5 autobattler veterans. Start with 5 smoke-test volunteers; fix blocking problems before inviting the remaining 25. Use web/itch and Android, with a mix of portrait/landscape phones and desktop. iOS enrollment/signing deferred; do not advertise an installable iOS build yet.

## Distribute
- Web: upload the direct v0.10 itch ZIP to a restricted itch project or controlled test page. The GitHub release is a downloadable prerelease, not a private tester distribution channel.
- Android: v0.10 debug APK from the same release commit. Tell testers to export saves before replacing a differently signed build. Do not ask them to disable Play Protect.
- Provide the instructions in TESTER.md and the feedback template in FEEDBACK.md. Use one voluntary report per tester at day 7 or on withdrawal; do not request a game save or account details.
- Record cohort and platform only in the separate feedback form, with consent. Do not publish raw reports; store securely and remove after the review (suggest 30 days). Participants may opt out, omit answers, and ask the organizer to remove submitted files. Local erasure cannot retract a previously exported file.
- No rewards contingent on favorable reviews. Do not solicit app-store reviews during the private beta.

## Session 1
Ask the player to use the game with no coaching. Watch their first 10–20 minutes if they consent, note blockers, then ask the feedback questions. Do not require tutorial completion or a particular mode; note what they chose. After the unaided session, offer help. Verify freezes, dialog cancellations, large art and audio controls on actual phones.

## Follow-up
Day 1: ask whether they chose to return; do not prompt them to play before recording natural return. Day 7: request the optional local report and final feedback. Retention denominator includes only reports with the relevant observation window; voluntary reports have selection bias and interaction-day tracking is approximate. Define basic tutorial completion as all five lessons completed among testers starting at least one basic lesson. Resumed matches can be counted as separate mode visits; mode exits are not necessarily abandonment. Active time is a capped interaction estimate, not wall-clock gameplay. No real metrics exist until reports are received.

## Review
Run `python3 beta/summarize.py /path/to/reports/*.json`. Submit one final report per volunteer; identical files are flagged and counted once, but no identifier is collected, so revisions must be handled manually. Compare the 80% basic tutorial, 35% D1, 15% D7 targets descriptively, not as statistically established launch criteria. Prioritize reproducible save loss/crashes, invisible controls, first-session confusion, then balance based on experienced players. Record severity, reproduction steps, affected platform/build, and observed impact. Milestone 14 completes only after actual testing and feedback; milestone 15 needs observed issues.
