// Copy the package.json version into the Sailfish OS RPM spec.
// RPM versions cannot contain "-": pre-release suffixes are dropped (like iOS).
import { readFileSync, writeFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const rpmVersion = version.split('-')[0];

const spec = 'sailfish/rpm/harbour-ellaswar.spec';
const content = readFileSync(spec, 'utf8').replace(
  /^Version:.*$/m,
  `Version:    ${rpmVersion}`
);
writeFileSync(spec, content);
console.log(`Sailfish OS version set to ${rpmVersion}`);
