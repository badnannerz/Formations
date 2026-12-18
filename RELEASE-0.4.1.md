# Formations v0.4.1 — Immersive Android

- Native immersive mode hides Android status and navigation bars at launch and restores it on resume, rotation and window focus. Standard Android edge swipes reveal temporary bars.
- Removes all browser fullscreen buttons from the Android bundle (home, shared modals, Arena, Speed and legacy HTML); fallback CSS hides any matching controls.
- Web and itch remain at v0.3, unchanged. Application ID and storage origin unchanged. Android version code 5. No combat/audio/save changes.
- Local bundle build, all JS syntax checks, save regression and simulated native navigation passed. Native compilation and real-device immersive behavior require verification. Debug signing may differ from v0.4; export saves before uninstalling if Android rejects the update.
