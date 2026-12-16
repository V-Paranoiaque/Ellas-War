// Copy the package.json version into the Ubuntu Touch click manifest.
import { readFileSync, writeFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));

const file = 'ubuntu-touch/manifest.json';
const manifest = JSON.parse(readFileSync(file, 'utf8'));
manifest.version = version;
writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
console.log(`Ubuntu Touch version set to ${version}`);
