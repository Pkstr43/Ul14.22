#!/usr/bin/env node
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { extname, join, normalize } from 'node:path';

const ROOT = process.cwd();
const PORT = Number(process.env.PORT || 8080);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.css': 'text/css; charset=utf-8'
};
const lan = () => Object.values(networkInterfaces()).flat()
  .filter(i => i && i.family === 'IPv4' && !i.internal).map(i => i.address);

createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  let p = normalize(decodeURIComponent(u.pathname)).replace(/^(\.\.[/\\])+/, '');
  if (p.endsWith('/')) p += 'index.html';
  const f = join(ROOT, p);
  if (!f.startsWith(ROOT)) return res.writeHead(403).end();
  try {
    if (!(await stat(f)).isFile()) throw 0;
    res.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream',
      'cache-control': 'no-store' });
    res.end(await readFile(f));
  } catch { res.writeHead(404, { 'content-type': 'text/plain' }).end('404'); }
}).listen(PORT, '0.0.0.0', () => {
  console.log('serving ' + ROOT);
  for (const ip of lan()) console.log('  PS5 →  http://' + ip + ':' + PORT + '/ul.html?fw=14.22');
});
