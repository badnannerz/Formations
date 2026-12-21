# Formations development instructions

This repository is the standalone Formations game, not ROOTED. Read HANDOFF.md, DEVELOPMENT.md and ROADMAP.md before changing code. The development branch is the authoritative working baseline; main is the approved public release. Compare both refs and the latest conversation artifacts before editing. Never silently revert a newer build. If the newer build is only in an uploaded ZIP, recover and verify it first. Do not assume the latest version from chat summaries alone.

For every change:
1. Identify exact baseline version, branch/commit and any newer artifact; reconcile conflicting edits before modifying.
2. Inspect implementation, relevant design notes and user request. Preserve unrelated mechanics, assets, saves, mobile accessibility and multiplayer behavior.
3. Implement targeted changes and increment the version in web/index.html, menu version (web/js/18.js), offline service worker, and Android metadata as applicable. Increment Android versionCode monotonically; bump multiplayer compatibility when gameplay/wire semantics require it.
4. Run appropriate regression tests, syntax checks, browser tests and simulation comparisons. Verify ZIP integrity and every offline asset hash; report actual test counts and untested areas.
5. Produce a standalone ZIP with index.html at root. Commit the verified source and updated HANDOFF.md, DEVELOPMENT.md and ROADMAP.md to development. Record the artifact name, exact source commit or parent, changes, known issues and next steps.
6. Only promote a verified build to main when the user requests deployment. Use a fast-forward or reviewed merge, never force overwrite. Confirm main's version and verify live Cloudflare independently if possible. Do not claim live deployment or APK compilation without evidence.

GO means advance the next unfinished roadmap milestone in the current workstream; preserve completed work and do not invent results. When asked for a change in a fresh chat, use this routine automatically rather than requiring a handoff prompt. If access is unavailable, explain the blocker and recover the latest ZIP before proceeding.
