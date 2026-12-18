# Formations v0.5 — Mobile polish and accessibility

- Arena starts at 3 shapes / 100 HP; 5s and 7s remain selectable. Saved match settings are unchanged.
- Confluence Valley (world4) is the default Arena soundtrack (also used by Speed's shared Arena music setting). Explicit stored song preferences are retained. No MP3 changes.
- Settings > Accessibility: opt-in color identifiers for 22 colors and larger menu text. Increased touch targets for Back and save-tool navigation; combat board geometry is unchanged.
- Android Back returns from a menu subpage before prompting for app exit. Immersive mode and removal of fullscreen controls retained.
- Web offline cache regenerated with 57 assets; close old controlled tabs to activate the new cache. Accessibility preferences included in save backups.
- Local tests: both orientations, actual 3s CPU Arena, changing to 7s, alternate song persistence, label visibility, native plugin simulation, save recovery, offline integrity and all JS syntax passed. Physical Android, actual hosted offline loading and live multiplayer still need testing. Android production signing is not configured.
- Web release workflow validates exact code and unchanged repository audio, then dispatches the APK build. Web and Android share the v0.5 version. ROOTED unchanged.
