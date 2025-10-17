import http from 'node:http';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateAlgorithmIdeas } from './services/algorithmGenerator.js';
import { createApiBooster } from './services/apiBooster.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, '..', 'public');

// API Booster instance
const apiBooster = createApiBooster();
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (req.method === 'GET' && url.pathname === '/api/health') {
      return json(res, { ok: true, ts: Date.now() });
    }
    if (req.method === 'POST' && url.pathname === '/api/generate') {
      const body = await readJson(req);
      const { prompt = '', count = 5 } = body ?? {};

      const ideas = generateAlgorithmIdeas(prompt, count);
      const enriched = await apiBooster.fetchJson('https://httpbin.org/post', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ prompt, ideas })
      });
      return json(res, { prompt, ideas, enriched });
    }

    // Static files
    if (req.method === 'GET') {
      const filePath = url.pathname === '/' ? path.join(publicDir, 'index.html') : path.join(publicDir, url.pathname);
      return serveFile(res, filePath);
    }

    res.statusCode = 404;
    res.end('Not Found');
  } catch (error) {
    res.statusCode = 500;
    json(res, { error: error?.message ?? 'Unknown error' });
  }
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

function json(res, obj) {
  const buf = Buffer.from(JSON.stringify(obj));
  res.setHeader('content-type', 'application/json');
  res.setHeader('content-length', String(buf.length));
  res.end(buf);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

import fs from 'node:fs';
function serveFile(res, filePath) {
  fs.readFile(filePath, (err, buf) => {
    if (err) {
      res.statusCode = 404;
      return res.end('Not Found');
    }
    res.setHeader('content-type', contentTypeFrom(filePath));
    res.setHeader('content-length', String(buf.length));
    res.end(buf);
  });
}

function contentTypeFrom(filePath) {
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
  if (filePath.endsWith('.js')) return 'text/javascript; charset=utf-8';
  if (filePath.endsWith('.css')) return 'text/css; charset=utf-8';
  if (filePath.endsWith('.json')) return 'application/json; charset=utf-8';
  if (filePath.endsWith('.svg')) return 'image/svg+xml';
  return 'text/plain; charset=utf-8';
}
