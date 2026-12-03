# Android APK build

The Android wrapper is generated during CI using Capacitor 8.6.3.

## Automated build

The workflow `.github/workflows/android-apk.yml` runs on pushes to `main` and `setup/**` branches, pull requests targeting `main`, or a manual workflow run.

It builds the web application with `VITE_BASE_PATH=/`, prepares Android SDK API 36 and JDK 21, generates the Capacitor Android project, and runs Gradle `assembleDebug`.

## Download the APK

1. Open the repository's **Actions** tab.
2. Open the latest **Android APK** workflow run.
3. Open the **build-apk** job's Artifacts section.
4. Download `wealth-ledger-android-debug`.
5. Extract the downloaded artifact ZIP; it contains `app-debug.apk`.

This APK is debug-signed and intended for personal device testing. It is not a Play Store release. A release build requires a private signing key stored as repository secrets; never commit a keystore or passwords.

## Local build

Requires Node.js 22+, JDK 21 and Android SDK API 36:

```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

Output: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Important storage limitation

Wealth Ledger stores records in browser WebView local storage on the device. This CI build does not add a server, sign-in, cloud backup or cross-device sync. Back up data from inside the app before clearing app storage or uninstalling.
