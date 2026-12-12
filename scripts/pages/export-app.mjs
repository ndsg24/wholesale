import { spawn } from 'node:child_process';
import {
  access,
  cp,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import names from '../../packages/storefront/src/shared/locales/language-names.json' with { type: 'json' };
import links from '../../packages/storefront/src/shared/locales/public-links.json' with { type: 'json' };
import { root, zoneFor } from '../workspaces/apps.mjs';
import { projectPath, buildRoot } from './project.mjs';

const next = fileURLToPath(import.meta.resolve('next/dist/bin/next'));
const shared = path.join(root, 'packages/storefront');

async function write(project, file, source) {
  const target = path.join(project, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, source);
}

async function prepare(app, project) {
  const workspace = path.join(root, 'apps', app);
  await cp(path.join(workspace, 'app'), path.join(project, 'app'), {
    recursive: true,
    filter: (item) => !['dictionaries', 'sitemap.ts', 'robots.ts'].includes(path.basename(item)),
  });
  await cp(path.join(workspace, 'src'), path.join(project, 'src'), { recursive: true });
  await cp(path.join(shared, 'src'), path.join(project, 'storefront'), { recursive: true });
  // Preserve any workspace-local peer dependencies as well as hoisted dependencies.
  const dependencies = path.join(shared, 'node_modules');

  if (
    await access(dependencies).then(
      () => true,
      () => false,
    )
  ) {
    await symlink(dependencies, path.join(project, 'node_modules'), 'dir');
  }

  for (const file of ['instrumentation-client.ts', 'package.json']) {
    await cp(path.join(workspace, file), path.join(project, file));
  }

  const config = JSON.parse(await readFile(path.join(root, 'tsconfig.storefront.json'), 'utf8'));
  config.compilerOptions.paths = {
    '@conce/storefront/*': ['storefront/*'],
  };
  await write(project, 'tsconfig.json', JSON.stringify(config));
  await cp(new URL('./next.config.mjs', import.meta.url), path.join(project, 'next.config.mjs'));

  await write(
    project,
    'storefront/shared/locales/public-links.json',
    JSON.stringify({
      ...links,
      clothingCatalog: links.routes.catalog + '/clothing/',
      footwearCatalog: links.routes.catalog + '/footwear/',
    }),
  );

  for (const folder of ['app', 'src', 'storefront']) {
    const directory = path.join(project, folder);

    for (const file of await readdir(directory, { recursive: true })) {
      if (!/\.(tsx?|css|json)$/.test(file)) {
        continue;
      }

      const target = path.join(directory, file);
      const original = await readFile(target, 'utf8');
      const scoped = original.replaceAll(/(?<=['"`(\s])\/design\//g, projectPath + '/design/');

      if (scoped !== original) {
        await writeFile(target, scoped);
      }
    }
  }
}

function nextBuild(cwd, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [next, 'build', '--webpack'], {
      cwd,
      env,
      stdio: 'inherit',
    });
    child.once('error', reject);
    child.once('exit', (status) =>
      status === 0 ? resolve() : reject(new Error('Next build failed for ' + env.PAGES_ROUTE_BASE)),
    );
  });
}

export async function exportApp(app, output) {
  const project = await mkdtemp(path.join(buildRoot, app + '-'));

  try {
    await prepare(app, project);

    for (const language of Object.keys(names)) {
      const locale = language === 'es' ? '' : '/' + language;
      const zone = zoneFor(app);
      const route = locale + zone;
      await nextBuild(project, {
        ...process.env,
        SITE_URL: '',
        NEXT_PUBLIC_PAGES_BASE: projectPath,
        NEXT_PUBLIC_STOREFRONT_ZONE: zone,
        PAGES_ROUTE_BASE: projectPath + route,
        PAGES_LANGUAGE: language,
        NEXT_TELEMETRY_DISABLED: '1',
      });
      await cp(path.join(project, 'out'), path.join(output, route), { recursive: true });
    }
  } finally {
    await rm(project, { recursive: true, force: true });
  }
}
