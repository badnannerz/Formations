# Formations

An independent strategy autobattler derived from the tested ROOTED v3.66 release. ROOTED is unchanged.

## v0.1 — standalone web beta

- Direct Formations title screen; Journey (69 stages), Pure Arena, Speed Formations, Formation Lab, Formation Book and career/achievements.
- Multiplayer room setup directly from the main menu; independent short room code namespace.
- Unrelated arcade entry points hidden and their three external music files excluded. The original RPG render/autosave loop no longer runs.
- The shared legacy JavaScript and embedded assets have not yet been fully extracted; this is a transitional standalone beta, not a store-ready release.
- All existing Formations combat logic and ten Formations/Journey audio files retained.

## Run

Serve the `web/` directory from a static HTTP(S) server, e.g. `python3 -m http.server 8000 --directory web`, then open the server in a browser.

If `web/` is not yet present, run `bash bootstrap.sh` once. It reconstructs the immutable original ROOTED release at commit `2806547cb923a5bf852f67fcad4eb6461ee3f9e0`, applies the standalone conversion, and checks the exact tested HTML SHA-256. After the generated web assets are vendored, normal development and builds need no ROOTED checkout.

## Verification

41 script syntax checks, ZIP integrity and landscape Chromium smoke tests for the main menu, Journey, CPU Arena, Speed, Lab, multiplayer setup and return to menu passed. Storage was simulated for the browser test. Full campaign, live multiplayer, save migration, physical devices and native app packaging are not yet validated. New web origins have separate browser saves.

## Next steps

Physically extract the legacy engine/assets, establish mobile persistence, package Android and iOS, and complete store compliance/testing. No store or live deployment has been created.
