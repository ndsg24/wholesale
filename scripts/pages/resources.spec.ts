import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { expect, test } from '@playwright/test';

import { projectPath } from './path.ts';

const prefix = projectPath + '/';
const site = path.resolve('.pages-build/host', projectPath.slice(1));

test('serves all exported pages, linked files, responsive image candidates and CSS assets', async ({
  page,
  request,
  baseURL,
}) => {
  const files = await readdir(site, { recursive: true });
  const urls = new Set<string>();

  function collect(reference: string, parent: URL) {
    const url = new URL(reference, parent);

    if (url.origin === baseURL) {
      expect(url.pathname, 'Reference in ' + parent.pathname).toEqual(
        expect.stringContaining(prefix),
      );
      urls.add(url.pathname);
    }
  }

  for (const file of files.filter((name) => /\.(?:html|css)$/.test(name))) {
    const parent = new URL(prefix + file.replace(/index\.html$/, ''), baseURL);
    const source = await readFile(path.join(site, file), 'utf8');
    urls.add(parent.pathname);

    if (file.endsWith('.css')) {
      for (const match of source.matchAll(/url\(\s*["']?([^)'"]+)["']?\s*\)/g)) {
        collect(match[1], parent);
      }

      continue;
    }

    const references = await page.evaluate((markup) => {
      const doc = new DOMParser().parseFromString(markup, 'text/html');
      const resources = Array.from(doc.querySelectorAll('[src], [href], [poster]')).flatMap((el) =>
        ['src', 'href', 'poster']
          .map((attr) => el.getAttribute(attr))
          .filter((value): value is string => !!value),
      );
      const candidates = Array.from(doc.querySelectorAll('[srcset]')).flatMap((el) =>
        (el.getAttribute('srcset') || '')
          .split(',')
          .map((candidate) => candidate.trim().split(/\s+/)[0]),
      );

      return resources.concat(candidates);
    }, source);

    for (const resource of references) {
      collect(resource, parent);
    }
  }

  const targets = Array.from(urls);

  for (let start = 0; start < targets.length; start += 16) {
    await Promise.all(
      targets.slice(start, start + 16).map(async (target) => {
        const response = await request.head(target);
        expect(response.status(), target).toBe(200);
        expect(Number(response.headers()['content-length']), target).toBeGreaterThan(0);
      }),
    );
  }

  for (const missing of ['/design/missing.webp', prefix + 'missing/']) {
    expect((await request.get(missing)).status(), missing).toBe(404);
  }

  console.log('Verified ' + targets.length + ' project URLs.');
});
