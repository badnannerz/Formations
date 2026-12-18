# v0.6 performance candidate (not a release)

Baseline: c5c174151dd08dcbd8562cfa552af81b074eedb3 (v0.5). No ROOTED dependency or write.

Changes: idle/background audio scheduler, connection-scoped presence polling, coalesced Lab progress rendering, approximately 30fps Speed cosmetic timer/conveyor updates (authoritative 80ms loop unchanged), and Blob slices for offline range reads. Original audio bytes and save code are unchanged. No balance change intended.

The migration generates a candidate web build; CI runs syntax, save, offline and focused timer tests and validates native web preparation. CI does not publish, deploy Cloudflare, create an APK, or upload to itch. Do not promote until tests and device checks pass.

Remaining v0.6: real profiling (idle, Arena, Speed, Journey, Lab), seeded outcome comparisons, active audio/crossfade and actual multiplayer tests, physical Android orientation and thermal/battery measurements, memory allocation and CPU hot path profiling, and release workflow synchronization. No battery percentage or speedup is claimed without measurement. Avoid touching save identifiers, schemas, app ID or storage origin. Preserve the current v0.5 Android release until promotion.

Store roadmap: stable release signing and upgrade testing, Android AAB/internal testing, iOS Capacitor/Xcode archive and TestFlight, privacy/data disclosure and network dependency audit, assets and accessibility checks, store submission.
