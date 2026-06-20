#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="${PATH:-}"

cd "$ROOT"

if ! command -v xcodebuild >/dev/null 2>&1; then
  echo "ERROR: Full Xcode is required to build iOS/IPA files."
  echo "Install Xcode from the Mac App Store, then run:"
  echo "  sudo xcode-select -s /Applications/Xcode.app/Contents/Developer"
  exit 1
fi

if ! command -v pod >/dev/null 2>&1; then
  echo "ERROR: CocoaPods is required. Install with:"
  echo "  sudo gem install cocoapods"
  exit 1
fi

echo "==> Building web assets..."
npm run build:mobile

if [ ! -d ios ]; then
  echo "==> Adding iOS platform..."
  npx cap add ios
fi

echo "==> Syncing Capacitor iOS project..."
npx cap sync ios

echo "==> Installing CocoaPods dependencies..."
cd ios/App
pod install

ARCHIVE_PATH="$ROOT/releases/SpotifyMusic-v1.0.0.xcarchive"
IPA_DIR="$ROOT/releases/ios"
EXPORT_DIR="$IPA_DIR/export"
mkdir -p "$IPA_DIR"

echo "==> Archiving iOS app..."
xcodebuild \
  -workspace App.xcworkspace \
  -scheme App \
  -configuration Release \
  -archivePath "$ARCHIVE_PATH" \
  archive

cat > "$IPA_DIR/ExportOptions.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>method</key>
  <string>app-store-connect</string>
  <key>uploadSymbols</key>
  <true/>
  <key>signingStyle</key>
  <string>automatic</string>
</dict>
</plist>
PLIST

echo "==> Exporting IPA for App Store..."
xcodebuild \
  -exportArchive \
  -archivePath "$ARCHIVE_PATH" \
  -exportPath "$EXPORT_DIR" \
  -exportOptionsPlist "$IPA_DIR/ExportOptions.plist"

mv "$EXPORT_DIR"/*.ipa "$ROOT/releases/SpotifyMusic-v1.0.0-release.ipa" 2>/dev/null || true

echo ""
echo "iOS build complete:"
echo "  Archive: $ARCHIVE_PATH"
echo "  IPA:     $ROOT/releases/SpotifyMusic-v1.0.0-release.ipa"
