import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../../', import.meta.url));

export const designs = ['wholesale'];

export const apps = designs;

export const zoneFor = () => '';

export const portFor = (app, basePort) => basePort + apps.indexOf(app);
