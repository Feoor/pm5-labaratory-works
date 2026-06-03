const http = require('http');

let devices = [
  {
    id: 1,
    name: 'Монитор',
    status: 'active',
  },
  {
    id: 2,
    name: 'Телефон',
    status: 'active',
  },
  {
    id: 3,
    name: 'Ноутбук',
    status: 'inactive',
  }
]

function getDevices(status = null) {
  let result = [];

  if (status) {
    result = devices.filter(device => device.status === status);
  } else {
    result = devices;
  }

  return result;
}

const server = http.createServer((req, res) => {
  const fullUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = fullUrl.pathname;

  switch(pathname) {
    case '/devices':

      if (req.method === 'GET') {
        const filterByStatus = fullUrl.searchParams.get('status');
        const result = {
          message: getDevices(filterByStatus)
        }

        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify(result));
        break;
      }

      if (req.method === 'POST') {
        let body = '';

        req.on('data', (chunk) => {
          body += chunk;
        });

        req.on('end', () => {
          try {
            const newDevice = JSON.parse(body);

            if (!newDevice.name || !newDevice.status) {
              res.writeHead(400, {'Content-Type': 'application/json; charset=utf-8'});
              res.end(JSON.stringify({ message: 'Name and status are required' }));
              return;
            }

            newDevice.id = devices.length + 1;
            devices.push(newDevice);

            res.writeHead(201, {'Content-Type': 'application/json; charset=utf-8'});
            res.end(JSON.stringify({ message: 'Device created', device: newDevice }));
            console.log(`[ADD]: Добавлено устройство ${newDevice.name}`);
          } catch (err) {
            console.error(err);
            res.writeHead(500, {'Content-Type': 'application/json; charset=utf-8'});
            res.end(JSON.stringify({ message: 'Error creating device' }));
          }
        })
        break;
      }

      console.log(`Received ${req.method} request for ${pathname}`);
      res.writeHead(405, {'Content-Type': 'application/json; charset=utf-8'});
      res.end(JSON.stringify({ message: 'Method Not Allowed' }));
      break;
    default:
      res.writeHead(404, {'Content-Type': 'text/plain'});
      res.end('Not Found');
      break;
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Listening on ${PORT}`);
  console.log(`http://localhost:${PORT}`);
})