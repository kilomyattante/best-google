'use strict';
// Start the local web server and open the desktop in the default browser.
const { spawn } = require('node:child_process');
const { server } = require('./server');

const port = Number(process.env.PORT) || 3000;
const host = '127.0.0.1';
const url = `http://${host}:${port}/`;

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Close the other instance or set PORT to another port.`);
  } else {
    console.error('Could not start the local server:', error);
  }
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`Classroom Desktop is running at ${url}`);
  const opener = spawn('xdg-open', [url], { detached: true, stdio: 'ignore' });
  opener.on('error', () => console.log(`Open this address in your browser: ${url}`));
  opener.unref();
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
