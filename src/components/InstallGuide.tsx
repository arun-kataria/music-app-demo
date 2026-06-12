import React, { useState } from "react";
import { 
  Smartphone, 
  Terminal, 
  Cpu, 
  HelpCircle, 
  Code2, 
  CheckCircle2, 
  Copy, 
  Play, 
  Compass, 
  Layers, 
  Music,
  ExternalLink,
  BookOpen
} from "lucide-react";

export const InstallGuide: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<"expo" | "android" | "ios" | "reactnative">("expo");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const expoCommands = `npm list -g expo-cli || npm install -g expo-cli
npx create-expo-app SpotifyRN --template blank-typescript
cd SpotifyRN
npm install @react-native-community/slider react-native-safe-area-context lucide-react-native expo-av
npx expo start`;

  const easAndroidConfig = `npm install -g eas-cli
eas login
eas build:configure

# Build a debug/release APK for local installation:
eas build --platform android --profile preview`;

  const easIosConfig = `# Install eas-cli and configure
eas build:getconfig

# Register your device UUID & build ad-hoc executable IPA:
eas build --platform ios --profile preview`;

  const codeDiffExam = `// Web (React) code:
<div className="flex flex-row items-center p-3 bg-neutral-900 rounded-lg">
  <img src={cover} className="w-12 h-12 rounded" />
  <p className="text-white ml-3 font-semibold">{title}</p>
</div>

// Native (React Native) equivalent:
import { View, Text, Image, StyleSheet } from 'react-native';

<View style={styles.card}>
  <Image source={{ uri: cover }} style={styles.cover} />
  <Text style={styles.title}>{title}</Text>
</View>`;

  return (
    <div className="text-white max-w-4xl mx-auto p-4 md:p-6" id="install-guide-container">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2 flex items-center gap-3">
          <Smartphone className="text-emerald-400 w-8 h-8" />
          React Native Dev & Installer Hub
        </h1>
        <p className="text-neutral-400 text-sm md:text-base max-w-3xl">
          Because this app is running in a live browser preview, we have provided a fully-functional Web-based React clone that visualizes all 20 playlists and plays audio instantly. Follow this interactive guide to convert, compile, and run this code as a standalone native app on iOS or Android.
        </p>
      </div>

      {/* Selector Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-neutral-800 pb-3">
        <button
          onClick={() => setActiveSubTab("expo")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
            activeSubTab === "expo"
              ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20"
              : "bg-neutral-900 text-neutral-300 hover:bg-neutral-800"
          }`}
          id="btn-expo-tab"
        >
          <Play className="w-4 h-4" />
          1. Expo Go (Run Instantly)
        </button>

        <button
          onClick={() => setActiveSubTab("reactnative")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
            activeSubTab === "reactnative"
              ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20"
              : "bg-neutral-900 text-neutral-300 hover:bg-neutral-800"
          }`}
          id="btn-rn-tab"
        >
          <Code2 className="w-4 h-4" />
          2. Code Transition
        </button>

        <button
          onClick={() => setActiveSubTab("android")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
            activeSubTab === "android"
              ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20"
              : "bg-neutral-900 text-neutral-300 hover:bg-neutral-800"
          }`}
          id="btn-android-tab"
        >
          <Cpu className="w-4 h-4" />
          3. Android APK Builder
        </button>

        <button
          onClick={() => setActiveSubTab("ios")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
            activeSubTab === "ios"
              ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20"
              : "bg-neutral-900 text-neutral-300 hover:bg-neutral-800"
          }`}
          id="btn-ios-tab"
        >
          <Smartphone className="w-4 h-4" />
          4. iOS TestFlight / IPA
        </button>
      </div>

      {/* Tab Contents */}
      {activeSubTab === "expo" && (
        <div className="space-y-6 animate-fade-in" id="expo-content">
          <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 md:p-6 shadow-xl leading-relaxed">
            <h2 className="text-xl font-bold mb-3 text-emerald-400 flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-400" />
              Fastest Testing Path: Expo Go App
            </h2>
            <p className="text-neutral-300 mb-4 text-sm md:text-base">
              The fastest way to test code on physical devices without compiling raw binary bundles is by using <strong>Expo Go</strong>. Expo is the official system wrapper around raw React Native components.
            </p>

            <h3 className="text-sm font-bold text-neutral-200 uppercase tracking-wider mb-2">Step 1: Install Expo Go App</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
              <div className="bg-neutral-900 p-4 rounded-lg border border-neutral-800/60">
                <p className="font-semibold text-white mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span> iPhone / iOS App Store
                </p>
                <p className="text-xs text-neutral-400 mb-3">Install "Expo Go" on your iPhone from the App Store.</p>
                <a 
                  href="https://apps.apple.com/app/expo-go/id984023095" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold hover:underline"
                >
                  Download iOS App Store <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="bg-neutral-900 p-4 rounded-lg border border-neutral-800/60">
                <p className="font-semibold text-white mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Android Google Play Store
                </p>
                <p className="text-xs text-neutral-400 mb-3">Install "Expo Go" on your phone from the Google Play Store.</p>
                <a 
                  href="https://play.google.com/store/apps/details?id=host.exp.exponent" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold hover:underline"
                >
                  Download Google Play <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <h3 className="text-sm font-bold text-neutral-200 uppercase tracking-wider mb-2 flex justify-between items-center">
              <span>Step 2: Bootstrap the App on Local Computer</span>
              <button 
                onClick={() => copyToClipboard(expoCommands, "expo-cli")}
                className="text-xs bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/50 px-2 py-1 rounded text-neutral-300 transition flex items-center gap-1"
                id="copy-expo-commands"
              >
                {copiedText === "expo-cli" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedText === "expo-cli" ? "Copied!" : "Copy Commands"}
              </button>
            </h3>
            <pre className="bg-black text-neutral-300 p-4 rounded-lg border border-neutral-800 font-mono text-xs overflow-x-auto mb-5 leading-normal">
              {expoCommands}
            </pre>

            <h3 className="text-sm font-bold text-neutral-200 uppercase tracking-wider mb-2">Step 3: Scan the QR Code</h3>
            <ul className="list-disc list-inside space-y-2 text-neutral-300 text-sm md:text-base">
              <li>Your computer terminal will display a massive <strong>QR Code</strong> from Expo.</li>
              <li>Ensure your phone and local computer are connected to the <strong>same Wi-Fi network</strong>.</li>
              <li><strong>iOS Users:</strong> Open the native Camera App on your iPhone and point it at the QR code. Tap "Open in Expo".</li>
              <li><strong>Android Users:</strong> Open the Expo Go app on your phone and tap "Scan QR Code".</li>
            </ul>
          </div>
        </div>
      )}

      {activeSubTab === "reactnative" && (
        <div className="space-y-6 animate-fade-in" id="rn-content">
          <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 md:p-6 shadow-xl leading-relaxed">
            <h2 className="text-xl font-bold mb-3 text-emerald-400 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-emerald-400" />
              HTML React Web vs. React Native Differences
            </h2>
            <p className="text-neutral-300 mb-4 text-sm md:text-base">
              React Native compiles your code to native OEM controls rather than the browser DOM tree. You must substitute standard HTML elements with core React Native abstractions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              <div className="bg-neutral-900/60 p-4 rounded-lg border border-neutral-800/80">
                <span className="text-xs font-bold bg-amber-400/20 text-amber-400 px-2 py-0.5 rounded uppercase tracking-wide">Web Standard DOM</span>
                <ul className="mt-3 space-y-2 text-xs md:text-sm text-neutral-300">
                  <li className="flex items-center gap-2">❌ <code>&lt;div&gt;</code> for layout containers</li>
                  <li className="flex items-center gap-2">❌ <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code> for formatting</li>
                  <li className="flex items-center gap-2">❌ <code>&lt;img src="" /&gt;</code> for images</li>
                  <li className="flex items-center gap-2">❌ <code>&lt;button onClick=...&gt;</code></li>
                  <li className="flex items-center gap-2">❌ Standard <code>&lt;audio&gt;</code> or HTML5 media API</li>
                </ul>
              </div>
              <div className="bg-neutral-900/60 p-4 rounded-lg border border-neutral-800/80">
                <span className="text-xs font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded uppercase tracking-wide">Native Compilation</span>
                <ul className="mt-3 space-y-2 text-xs md:text-sm text-emerald-300">
                  <li className="flex items-center gap-2">✅ <code>&lt;View&gt;</code> layouts (rendered in Flexbox)</li>
                  <li className="flex items-center gap-2">✅ <code>&lt;Text&gt;</code> for all text labels</li>
                  <li className="flex items-center gap-2">✅ <code>&lt;Image source=... /&gt;</code></li>
                  <li className="flex items-center gap-2">✅ <code>&lt;TouchableOpacity onPress=...&gt;</code></li>
                  <li className="flex items-center gap-2">✅ <code>expo-av</code> (Expo Audio) or <code>react-native-track-player</code></li>
                </ul>
              </div>
            </div>

            <h3 className="text-sm font-bold text-neutral-200 uppercase tracking-wider mb-2 flex justify-between items-center">
              <span>Layout Conversion Example</span>
              <button 
                onClick={() => copyToClipboard(codeDiffExam, "code-convert")}
                className="text-xs bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/50 px-2 py-1 rounded text-neutral-300 transition flex items-center gap-1"
                id="copy-code-convert"
              >
                {copiedText === "code-convert" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedText === "code-convert" ? "Copied!" : "Copy Snippet"}
              </button>
            </h3>
            <pre className="bg-black text-neutral-300 p-4 rounded-lg border border-neutral-800 font-mono text-xs overflow-x-auto leading-relaxed">
              {codeDiffExam}
            </pre>
          </div>
        </div>
      )}

      {activeSubTab === "android" && (
        <div className="space-y-6 animate-fade-in" id="android-content">
          <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 md:p-6 shadow-xl leading-relaxed">
            <h2 className="text-xl font-bold mb-3 text-emerald-400 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-400" />
              Build a Standalone Installer File (.APK) for Android
            </h2>
            <p className="text-neutral-300 mb-4 text-sm md:text-base">
              An APK file can be directly transferred to your Android phone over USB, email, or cloud drive and installed instantly by checking "Install unknown apps" under settings.
            </p>

            <h2 className="text-base font-bold text-neutral-100 flex items-center gap-2 mt-4 mb-2">
              <span className="bg-neutral-800 text-neutral-300 w-6 h-6 rounded-full flex items-center justify-center text-xs">A</span>
              Method 1: EAS Build (Cloud compiler - Highly Recommended)
            </h2>
            <p className="text-neutral-300 text-sm mb-3">Expo Application Services (EAS) compiles Android binaries on high-capacity cloud computers, bypassing complex local gradle setups.</p>
            
            <pre className="bg-black text-neutral-300 p-4 rounded-lg border border-neutral-800 font-mono text-xs overflow-x-auto mb-4 leading-normal">
              {easAndroidConfig}
            </pre>

            <h2 className="text-base font-bold text-neutral-100 flex items-center gap-2 mt-5 mb-2">
              <span className="bg-neutral-800 text-neutral-300 w-6 h-6 rounded-full flex items-center justify-center text-xs">B</span>
              Method 2: Local compilation (Via Android Studio)
            </h2>
            <ol className="list-decimal list-inside space-y-2.5 text-neutral-300 text-xs md:text-sm mb-4 bg-neutral-900/40 p-4 rounded-lg border border-neutral-800">
              <li>On your local project root directory, run: <code className="bg-neutral-900 border border-neutral-700/60 px-1 py-0.5 rounded text-white text-xs">npx expo prebuild</code> to generate the native <code className="text-emerald-400">/android</code> directory containing gradle script files.</li>
              <li>Install <strong>Android Studio</strong> on your computer, open the generated <code className="text-emerald-400">/android</code> directory as a project.</li>
              <li>Let gradle build index dependencies. Select <strong>Build &gt; Build Bundle(s) / APK(s) &gt; Build APK(s)</strong>.</li>
              <li>Once compiled, click <strong>"Locate APK"</strong> to open the build outputs file container.</li>
            </ol>

            <div className="bg-neutral-900/60 border border-neutral-800 p-4 rounded-lg flex items-start gap-3 mt-4">
              <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white text-sm">How to install on Android Phone:</p>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  Transfer the compiled <code className="text-white">app-debug.apk</code> to your device. Using any file manager app on your Android device, tap on the apk. Grant the permission to "Install unknown apps" from the browser or file manager when prompted.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === "ios" && (
        <div className="space-y-6 animate-fade-in" id="ios-content">
          <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 md:p-6 shadow-xl leading-relaxed">
            <h2 className="text-xl font-bold mb-3 text-emerald-400 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-emerald-400" />
              Build & Install Executable (.IPA) for iPhone
            </h2>
            <p className="text-neutral-300 mb-4 text-xs md:text-sm">
              Apple enforces strict device-level code signing requirements. You cannot simply install raw .ipa packages on non-jailbroken iPhones. Use one of the certified deployment processes:
            </p>

            <h2 className="text-base font-bold text-neutral-100 flex items-center gap-2 mt-4 mb-2">
              <span className="bg-neutral-800 text-neutral-300 w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
              Method A: Self-Signing with Cydia Impactor or AltStore
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-neutral-300 text-xs md:text-sm bg-neutral-900/40 p-4 rounded-lg border border-neutral-800 mb-4">
              <li>Compile your Expo project to an Ad-hoc IPA using: <code className="bg-neutral-900/80 border border-neutral-700/60 px-1 rounded text-white text-xs">eas build --platform ios</code></li>
              <li>Install <strong>AltStore</strong> on your computer (Mac or Windows) and your iPhone.</li>
              <li>Sideload the compiled iOS executable package directly onto your iPhone wirelessly using your Apple ID account credentials.</li>
            </ol>

            <h2 className="text-base font-bold text-neutral-100 flex items-center gap-2 mt-5 mb-2">
              <span className="bg-neutral-800 text-neutral-300 w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
              Method B: Native compilation (Local Xcode - Mac Required)
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-neutral-300 text-xs md:text-sm bg-neutral-900/40 p-4 rounded-lg border border-neutral-800 mb-4 animate-fade-in">
              <li>Open your project terminal, execute: <code className="bg-neutral-900 border border-neutral-700/50 px-1 rounded text-white text-xs">npx expo prebuild</code> to generate the native <code className="text-emerald-400">/ios</code> directory containing cocoa source files.</li>
              <li>Install **Xcode** from Mac App Store. Open the <code className="text-white">SpotifyRN.xcworkspace</code> workspace project file inside Xcode.</li>
              <li>Connect your iPhone to your Mac over USB. Inside Xcode, set active target scheme to your physical iPhone.</li>
              <li>Configure <strong>Signing & Capabilities</strong> by linking your Apple developer ID, then click the **Play** button inside Xcode (Run/Build) to sideload and install directly.</li>
            </ol>

            <div className="bg-neutral-900/60 border border-neutral-800 p-4 rounded-lg flex items-start gap-3 mt-4">
              <BookOpen className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white text-sm">Deployment Recommendation (TestFlight):</p>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  For formal customer testing, upload your iOS archive to App Store Connect from Xcode or via EAS, register internal/external test players, and install seamlessly via the Apple **TestFlight** app.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
