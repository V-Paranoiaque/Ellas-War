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

// Harbour wants one changelog entry per release, newest on top
const release = /^Release:\s*(\S+)/m.exec(content)?.[1] ?? '1';
const changes = 'sailfish/rpm/harbour-ellaswar.changes';
const top = readFileSync(changes, 'utf8').split('\n')[0];
if (!top.endsWith(` - ${rpmVersion}-${release}`)) {
  console.warn(
    `Warning: add an entry for ${rpmVersion}-${release} on top of ${changes}, e.g.\n` +
      `* Mon Jan 04 2027 Ellas War Team <contact@ellaswar.com> - ${rpmVersion}-${release}\n` +
      `- What changed`
  );
}
