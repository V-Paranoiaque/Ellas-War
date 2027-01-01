import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Same package as the Cordova app published on the Play Store
  appId: 'com.ellaswar.ewnextmobile',
  appName: 'EllasWar',
  // Angular "mobile" build (npm run mbuild)
  webDir: 'www',
  ios: {
    // Webview stays below the status bar (Cordova StatusBarOverlaysWebView=false)
    contentInset: 'automatic',
    // No notifications (they need a paid Apple account): without Firebase
    includePlugins: ['@capacitor/app', '@capgo/capacitor-social-login'],
  },
  // Keep the origins used by Cordova (https://localhost on Android,
  // app://localhost on iOS) so the localStorage (login token, server)
  // survives the update
  server: {
    androidScheme: 'https',
    iosScheme: 'app',
    hostname: 'localhost',
  },
  plugins: {
    SystemBars: {
      // Webview stays below the status bar (no viewport-fit=cover)
      insetsHandling: 'native',
    },
    SocialLogin: {
      providers: {
        google: true,
        facebook: false,
        apple: false,
        twitter: false,
      },
    },
  },
};

export default config;
