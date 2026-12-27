const { spawn } = require('child_process');
const path = require('path');
const electronPath = require('electron');

const env = {
  ...process.env,
  VITE_DEV_SERVER_URL: process.env.VITE_DEV_SERVER_URL || 'http://localhost:3000',
};

const child = spawn(electronPath, [path.resolve(__dirname, '..')], {
  env,
  stdio: 'inherit',
});

child.on('close', (code) => {
  process.exit(code ?? 0);
});
