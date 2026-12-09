# LIDER TRADER X — Build and Release Guide (Expo EAS Build)

© Mahmoud Sennan — LIDER TRADER. All Rights Reserved.

## Prerequisites
1. Install Node.js 18+ and dependencies:
   ```bash
   npm install
   npm install -g eas-cli
   ```
2. Log in to Expo and link the project:
   ```bash
   eas login
   eas init
   ```
3. Replace `REPLACE_WITH_EAS_PROJECT_ID` in `app.json` with your real EAS Project ID.
4. Provide the official LIDER logo asset at `assets/images/lider-logo.png`, `assets/images/icon.png` (1024x1024), `assets/images/splash.png`, and `assets/images/adaptive-icon.png`, and set `officialLogoProvided: true` in `src/constants/brand.ts`.
5. Configure `.env` with `EXPO_PUBLIC_API_URL` pointing to your deployed backend server. Keep `OTCFEED_API_KEY` and `JWT_SECRET` strictly on the backend server.

## iOS Build Instructions
1. Ensure you have an active Apple Developer Program account.
2. Verify `ios.bundleIdentifier` (`com.mahmoudsennan.lidertraderx`) and `CFBundleDevelopmentRegion: "ar"` in `app.json`.
3. Build a preview IPA or production App Store archive:
   - Preview (internal testing):
     ```bash
     eas build --platform ios --profile preview
     ```
   - Production (App Store Connect):
     ```bash
     eas build --platform ios --profile production
     ```
4. Submit to App Store Connect when ready:
   ```bash
   eas submit --platform ios --profile production
   ```

## Android Build Instructions
1. Verify `android.package` (`com.mahmoudsennan.lidertraderx`) and permissions in `app.json`.
2. Build an APK for internal device testing or an AAB for Google Play:
   - Preview APK:
     ```bash
     eas build --platform android --profile preview
     ```
   - Production AAB (Google Play):
     ```bash
     eas build --platform android --profile production
     ```
3. Submit to Google Play Console when ready:
   ```bash
   eas submit --platform android --profile production
   ```
