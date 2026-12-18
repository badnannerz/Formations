# Formations v0.4 — Android foundation

Native test app only; the web and itch release remains v0.3. Capacitor 8 / Android target API 36 / minimum API 24. App ID com.badnannerz.formations (provisional). Android platform generated reproducibly from the checked-in mobile scripts on each CI run. The entire game and audio is bundled locally; no remote app URL or service worker required. Multiplayer still requires a connection.

App-local WebView saves retain the existing backup/recovery logic. Export uses native share/filesystem plugins; the app's storage is separate from the web origin. Export your web save and import it inside the app to transfer progress. Android Back and lifecycle checkpoint hooks are included. Native UI, import/export, orientation, background audio, device performance and live multiplayer still need physical-device verification. The launcher icon is provisional. No production signing or Play Store publishing yet.

## Build

Node 22, JDK 21 and Android SDK 36. From mobile/: python3 prepare.py; npm install; npx cap add android; python3 configure-android.py; npx cap sync android; cd android; ./gradlew :app:assembleDebug.

The Android workflow checks all game JS syntax, save tests, APK signature and packaged asset byte equality before publishing a debug APK prerelease. Debug signing is not a stable production identity. Export before uninstalling or installing an APK signed with another key. No change to Cloudflare or ROOTED.
