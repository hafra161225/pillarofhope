import { spawn } from 'node:child_process';

const php = spawn('php', ['-S', '127.0.0.1:8081', '-t', 'public/api', 'public/api/router.php'], {
  stdio: 'inherit',
  windowsHide: true,
});

const vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js'], {
  stdio: 'inherit',
});

function stop() {
  php.kill();
  vite.kill();
}

php.on('exit', (code, signal) => {
  if (signal !== 'SIGTERM' && code) {
    console.error(`PHP API stopped (${code})`);
  }
});

vite.on('exit', (code) => {
  php.kill();
  process.exit(code ?? 0);
});

process.on('SIGINT', stop);
process.on('SIGTERM', stop);
