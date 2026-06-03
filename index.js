const http = require('http');
const fs = require('fs');
const path = require('path');

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'text/png',
  '.jpg': 'text/jpeg',
  '.jpeg': 'text/jpeg',
  '.gif': 'text/gif',
  '.svg': 'text/svg+xml',
  '.ico': 'text/x-icon',
  '.mp3': 'audio/mpeg',
}

const server = http.createServer(async (req, res) => {
  const fullUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = fullUrl.pathname;
  const fileName = pathname === '/' ? 'index.html' : pathname.substring(1);
  const filePath = path.join(__dirname, 'public', fileName);
  const ext = path.extname(filePath);

  fs.stat(filePath, async (err, stats) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 File Not Found');
      return;
    }

    const contentType = mimeTypes[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
    console.log(`Serving ${filePath} with content type ${contentType}, size: ${(stats.size / 1024).toFixed(2)} KB`);

    stream.on('error', (streamErr) => {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('500 Internal Server Error');
      console.error(streamErr);
    });
  })
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Listening on ${PORT}`);
  console.log(`http://localhost:${PORT}`);
})