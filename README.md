# Swifty Companion

Mobile app to look up 42 students: profile details, skills and projects.
Built with React Native, Expo and TypeScript.

## Getting started

Requires [Node.js](https://nodejs.org) and npm.

```bash
npm install
```

### On a phone (Expo Go)

1. Install **Expo Go** from the App Store or Google Play.
2. Run `npm start`.
3. Scan the QR code: with the Camera app on iOS, or inside Expo Go on Android.

The phone and the computer must be on the same Wi-Fi. If the network blocks device-to-device traffic, use `npx expo start --tunnel`.

### In the browser

```bash
npm run web
```

Opens http://localhost:8081. Meant for quick layout checks only: the header, gestures and keyboard differ from a real device.

### Environment variables

Copy `.env.example` to `.env` and fill in your own 42 API credentials (create an app at [profile.intra.42.fr/oauth/applications](https://profile.intra.42.fr/oauth/applications)). `.env` is git-ignored and must never be committed. Without valid credentials the app fails fast on startup with a clear error instead of a confusing network failure.

Search any real 42 login.

## Building native apps

### Locally

Needs Android Studio (Android) or Xcode (iOS, macOS only) installed and set up.

```bash
npx expo run:android
npx expo run:ios
```

This generates the git-ignored `android/` and `ios/` folders on first run, compiles the app and installs it on a connected device or emulator.

### In the cloud with EAS

No local Android Studio or Xcode needed, but it requires a free [Expo account](https://expo.dev/signup).

```bash
npx eas-cli@latest login
npx eas-cli@latest build:configure
```

Add a `preview` profile to the generated `eas.json`:

```json
{
  "build": {
    "preview": {
      "android": { "buildType": "apk" },
      "ios": { "simulator": true }
    }
  }
}
```

Then build:

```bash
npx eas-cli@latest build -p android --profile preview   # installable .apk
npx eas-cli@latest build -p ios --profile preview       # iOS Simulator build
```

- **Android:** open the build's download link on the phone and install the `.apk` (or `adb install app.apk`).
- **iOS Simulator:** no Apple Developer account needed; `npx eas-cli@latest build:run -p ios --latest` installs it into the simulator.
- **A physical iPhone** requires an Apple Developer account (paid) for signing.

### Testing

- test token: `npx tsx --env-file=.env scripts/test-token.mjs`

### Benchmarks

```bash
npm run bench
```

Runs the [Vitest](https://vitest.dev/guide/benchmarking) benchmarks in `bench/`: parsing 42 API profiles and search results (`fetchUser`, `searchUsers`, with `fetch` stubbed, so no credentials or network are needed) and the progress helpers. In CI, [CodSpeed](https://codspeed.io) runs them on every pull request and on `main` (`.github/workflows/codspeed.yml`) and reports performance changes on the pull request.
