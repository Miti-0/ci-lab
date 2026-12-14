import http from 'node:http';

export function greet(name = 'world') {
  const clean = String(name).trim();
  return `Hello, ${clean || 'world'}!`;
}

export function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', message: greet('ci-lab') }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(greet('ci-lab'));
  });
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'));
if (isMain) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, '0.0.0.0', () => {
    console.log(`Listening on ${port}`);
  });
}
