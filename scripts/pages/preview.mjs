import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';

import { projectPath, siteRoot } from './project.mjs';

const mediaTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
};

const port = Number(process.env.PREVIEW_PORT || 4173);

await stat(path.join(siteRoot, 'index.html'));

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const name = decodeURIComponent(url.pathname);

    if (name !== projectPath && !name.startsWith(projectPath + '/')) {
      response.writeHead(404).end();

      return;
    }

    let file = path.resolve(siteRoot, '.' + name.slice(projectPath.length));

    if (file !== siteRoot && !file.startsWith(siteRoot + path.sep)) {
      response.writeHead(404).end();

      return;
    }

    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        response.writeHead(301, { location: url.pathname + '/' + url.search }).end();

        return;
      }

      file = path.join(file, 'index.html');
    }

    const { size } = await stat(file);
    response.writeHead(200, {
      'content-type': mediaTypes[path.extname(file)] || 'application/octet-stream',
      'content-length': size,
    });

    if (request.method === 'HEAD') {
      response.end();

      return;
    }

    await pipeline(createReadStream(file), response);
  } catch {
    if (!response.headersSent) {
      response.writeHead(404);
    }

    response.end();
  }
}).listen(port, '127.0.0.1', () =>
  console.log('Preview: http://127.0.0.1:' + port + projectPath + '/'),
);
