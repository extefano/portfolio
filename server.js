const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const port = Number.parseInt(process.env.PORT || '8080', 10);
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const outDir = path.join(__dirname, 'out');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.txt', '.xml', '.webmanifest']);
const REVALIDATE_EXTENSIONS = new Set(['.html', '.txt', '.json', '.webmanifest', '.xml']);

function getCacheControl(relPath, ext) {
  const normalized = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (normalized.startsWith('_next/static/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (REVALIDATE_EXTENSIONS.has(ext)) {
    return 'public, max-age=0, must-revalidate';
  }
  return 'public, max-age=3600, must-revalidate';
}

function resolveFilePath(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split('?')[0] || '/');
  const safePath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, '');
  const candidate = path.join(outDir, safePath);

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }
  const indexCandidate = path.join(candidate, 'index.html');
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) {
    return indexCandidate;
  }
  const htmlCandidate = `${candidate}.html`;
  if (fs.existsSync(htmlCandidate) && fs.statSync(htmlCandidate).isFile()) {
    return htmlCandidate;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const reqUrl = req.url || '/';
  const filePath = resolveFilePath(reqUrl);

  if (!filePath) {
    const notFound = path.join(outDir, '404.html');
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    if (fs.existsSync(notFound)) {
      fs.createReadStream(notFound).pipe(res);
    } else {
      res.end('Not Found');
    }
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const relPath = path.relative(outDir, filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = getCacheControl(relPath, ext);
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const shouldGzip = COMPRESSIBLE.has(ext) && acceptEncoding.includes('gzip');

  const headers = {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Accept-Encoding',
  };

  if (req.method === 'HEAD') {
    if (shouldGzip) {
      headers['Content-Encoding'] = 'gzip';
    }
    res.writeHead(200, headers);
    res.end();
    return;
  }

  if (shouldGzip) {
    headers['Content-Encoding'] = 'gzip';
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
  } else {
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(res);
  }
});

if (require.main === module) {
  server.listen(port, host, () => {
    console.log(`Portfolio ready on http://localhost:${port}`);
  });
}

module.exports = { getCacheControl, resolveFilePath };
