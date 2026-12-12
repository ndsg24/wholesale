import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { apps, root } from './workspaces/apps.mjs';

const owners = [
  ...apps.map((name) => path.join(root, 'apps', name)),
  path.join(root, 'packages/storefront'),
];

for (const owner of owners) {
  for (const folder of owner.includes('/apps/') ? ['app', 'src'] : ['src']) {
    const dir = path.join(owner, folder);

    for (const file of readdirSync(dir, { recursive: true }).filter((file) =>
      /\.(tsx?|css)$/.test(file),
    )) {
      const filename = path.join(dir, file);
      const source = readFileSync(filename, 'utf8');

      for (const [, specifier] of source.matchAll(
        /(?:\bfrom\s*|\bimport\s*(?:\(\s*)?|@import\s*)['"]([^'"]+)['"]/g,
      )) {
        const other = apps.some(
          (name) =>
            specifier === '@conce/' + name ||
            specifier.startsWith('@conce/' + name + '/') ||
            (specifier.startsWith('.') &&
              path
                .resolve(path.dirname(filename), specifier)
                .startsWith(path.join(root, 'apps', name) + path.sep) &&
              owner !== path.join(root, 'apps', name)),
        );

        if (other) {
          throw new Error(
            path.relative(root, filename) + ' imports another application: ' + specifier,
          );
        }
      }
    }
  }
}

console.log('Applications and shared packages respect workspace boundaries.');
