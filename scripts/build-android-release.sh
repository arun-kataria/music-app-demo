#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="/Users/akataria2/.nvm/versions/node/v20.19.5/bin:${PATH:-}"
export JAVA_HOME="${JAVA_HOME:-/Library/Java/JavaVirtualMachines/amazon-corretto-21.jdk/Contents/Home}"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/android-sdk}"

cd "$ROOT"

echo "==> Building web assets..."
npm run build:mobile

echo "==> Syncing Capacitor Android project..."
npx cap sync android

echo "==> Building signed release APK + Play Store AAB..."
cd android
./gradlew assembleRelease bundleRelease --no-daemon

mkdir -p "$ROOT/releases"
cp app/build/outputs/apk/release/app-release.apk "$ROOT/releases/SpotifyMusic-v1.0.1-release.apk"
cp app/build/outputs/bundle/release/app-release.aab "$ROOT/releases/SpotifyMusic-v1.0.1-release.aab"

echo ""
echo "Android build complete:"
echo "  APK (install on device): $ROOT/releases/SpotifyMusic-v1.0.1-release.apk"
echo "  AAB (Google Play upload): $ROOT/releases/SpotifyMusic-v1.0.1-release.aab"
