// Copy the package.json version into the iOS Xcode project
// (Android reads it directly from android/app/build.gradle).
// versionCode/build number: major * 10000 + minor * 100 + patch (Cordova formula)
import { readFileSync, writeFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const [major, minor, patch] = version.split('-')[0].split('.').map(Number);
const build = major * 10000 + minor * 100 + patch;

const pbxproj = 'ios/App/App.xcodeproj/project.pbxproj';
const content = readFileSync(pbxproj, 'utf8')
  .replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${version};`)
  .replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${build};`);
writeFileSync(pbxproj, content);
console.log(`iOS version set to ${version} (${build})`);
