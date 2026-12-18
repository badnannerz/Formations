# Formations v0.3

- Existing keys preserved; per-key previous valid revision, import/export and recovery tools in Settings.
- Journey and CPU Arena checkpoints on page hide and backgrounding; existing resume flow retained.
- Release-specific service worker caches all 55 game and audio assets and checks SHA-256 before activation. Future releases must increment the cache version and regenerate the hashes. An updated cache activates after all existing controlled game tabs are closed.
- Settings includes a request for persistent browser storage; backups remain advisable.
- Automated Node regression tests for save compatibility, corruption recovery, import validation, deletion, quota failure, cache verification and range audio. Browser simulation also reproduced 36 paired combat winners and resumed Journey and Arena from saved checkpoints. ZIP integrity and JS syntax passed.
- Actual hosted service worker registration, offline reload, mobile backgrounding, full campaign and live multiplayer remain unverified. Speed rounds do not resume. Browser storage is not native persistence. Music unchanged within each distribution.
- The Cloudflare settings remain unchanged. No ROOTED changes.
