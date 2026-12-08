const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const route = `${req.method} ${url.pathname}`;

  res.setHeader("Content-Type", "application/json");

  switch (route) {
    case 'GET /':
      res.statusCode = 200;
      res.end(JSON.stringify({ message: 'Home route active' }));
      break;

    case 'GET /about':
      res.statusCode = 200;
      res.end(JSON.stringify({ message: 'About route active' }));
      break;

    case 'GET /health':
      res.statusCode = 200;
      res.end(JSON.stringify({ status: 'ok' }));
      break;

    default:
      res.statusCode = 404;
      res.end(JSON.stringify({ error: 'Route not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
})
