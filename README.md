# Dropline

Serverless peer-to-peer chat (PeerJS / WebRTC). No database, no accounts.
Chats are saved in localStorage. Wrapped for Android with Capacitor.

## Easiest: build the APK on GitHub (no Android Studio needed)

1. Create a new GitHub repository and upload everything from this folder
   (keep the `.github` folder). Push to the `main` branch.
2. Open the repo, then the **Actions** tab, then **Build Android APK**.
   It runs automatically on every push. You can also tap **Run workflow**.
3. When it turns green (about 4 to 6 minutes), open the run and download the
   **Dropline-debug-apk** artifact at the bottom. Unzip it to get `app-debug.apk`.
4. Send the APK to your phone, open it, and allow "Install unknown apps"
   when Android asks.

## Build on your own computer instead

Needs Node.js 20+, JDK 21 and the Android SDK (Android Studio installs it).

    npm install
    npm run build:web
    npx cap add android
    npx cap sync android
    cd android && ./gradlew assembleDebug

APK location: `android/app/build/outputs/apk/debug/app-debug.apk`
(On Windows use `gradlew.bat assembleDebug`.)

To open in Android Studio: `npx cap open android`.

## Test in a browser

Run `npm install && npm run build:web`, then serve the `www` folder with any
static server (for example `npx serve www`). The same `www` folder also works
on GitHub Pages.

## Changing things

- App name / package ID: `capacitor.config.json` (`appName`, `appId`).
- App UI and logic: `www/index.html` (everything is in this one file).
- Icon and splash: after `npx cap add android`, replace the images in
  `android/app/src/main/res/mipmap-*`, or use `@capacitor/assets`.
- Release/signed APK for the Play Store needs your own keystore; the debug
  APK here is for installing directly on phones.

## Limits

Both people must have the app open to chat. Usernames are not verified.
Messages travel directly between devices; PeerJS's free public server only
helps them find each other.
