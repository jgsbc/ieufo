import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out/', import.meta.url));
const port = Number(process.env.RODEOH_PREVIEW_PORT ?? 4173);
const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Port de recette invalide.');
if (prefix && !/^\/[a-z\d-]+(?:\/[a-z\d-]+)*$/i.test(prefix)) throw new Error('Préfixe de recette invalide.');

const types = {
  '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.xml': 'application/xml; charset=utf-8',
};

const server = createServer(async (req, res) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://127.0.0.1').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (prefix && pathname === prefix) {
    res.writeHead(308, { Location: prefix + '/' }).end();
    return;
  }
  const inPrefix = !prefix || pathname.startsWith(prefix + '/');
  const relative = pathname.slice(prefix.length).replace(/^\/+/, '');
  const target = path.resolve(root, pathname.endsWith('/') ? path.join(relative, 'index.html') : relative);
  const localPath = path.relative(root, target);

  let status = 200;
  let file = target;
  if (!inPrefix || !localPath || localPath === '..' || localPath.startsWith('..' + path.sep) || path.isAbsolute(localPath)) {
    status = 404;
  } else {
    const info = await stat(target).catch(() => undefined);
    if (info?.isDirectory()) {
      res.writeHead(308, { Location: pathname + '/' }).end();
      return;
    }
    if (!info?.isFile() || relative === '404.html') status = 404;
  }
  if (status === 404) file = path.join(root, '404.html');
  const stream = createReadStream(file);
  stream.on('open', () => {
    res.writeHead(status, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
    if (req.method === 'HEAD') {
      stream.destroy();
      res.end();
    } else {
      stream.pipe(res);
    }
  });
  stream.on('error', () => { if (!res.headersSent) res.statusCode = 500; res.end(); });
});

await stat(path.join(root, 'index.html'));
server.listen(port, '127.0.0.1', () => console.log(`Recette locale : http://127.0.0.1:${port}${prefix}/`));
