const http = require('http');

const server = http.createServer((req, res) => {
  console.log(`Получен запрос: ${req.method}, пользователь: ${req.headers['user-agent']}`);

  if (req.url === '/admin') {
    res.writeHead(403, {'Content-Type': 'text/plain; charset=utf-8'});
    res.end('Доступ ограничен');
    return;
  }

  if (req.url === '/html') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end('<h1>Инфо-панель</h1>');
    return;
  }

  res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
  res.end('Система готова к работе')
})

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server Alpha работает на порте ${PORT}`);
  console.log(`Адрес: http://localhost:${PORT}`);
})