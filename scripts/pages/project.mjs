import path from 'node:path';
import { root } from '../workspaces/apps.mjs';

import { projectPath } from './path.ts';

export { projectPath };

export const buildRoot = path.join(root, '.pages-build');

export const siteRoot = path.join(buildRoot, 'host', projectPath.slice(1));
