// App de exemplo da Plataforma Terabits Deploy.
// Serve para testar o pipeline: build, testes, imagem no GHCR, deploy e rollback.
const http = require('node:http');

const VERSION = process.env.APP_VERSION || 'dev';

function createServer() {
  return http.createServer((req, res) => {
    // Rota usada pelo healthcheck (pipeline e plataforma)
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ status: 'ok', version: VERSION }));
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<h1>App exemplo Terabits</h1><p>Versão: ${VERSION}</p>`);
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createServer().listen(port, () => console.log(`App rodando na porta ${port}`));
}

module.exports = { createServer };
