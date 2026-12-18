# Formations v0.2.1

Fixes ROOTED branding flashing before the title screen: the legacy shell is hidden at first paint, and the game overlay is revealed only after all menu scripts initialize. The initial Multiplayer button now uses the Back-enabled handler. Retains existing save keys, room protocol, combat and music.

The initial v0.2 migration failed because the local ZIP and repository have different bytes in eight existing MP3s, even though all generated code matched. The migration now verifies the full code manifest separately and compares each audio file against its own source copy. The hosted and itch versions preserve their respective existing audio files; gameplay code is identical.

Chromium in-memory tests in both orientations verified startup visibility and first-visit Back. Hosted delivery and physical device testing remain outstanding.
