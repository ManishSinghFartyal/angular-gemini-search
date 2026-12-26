// Copies the key from .env (or Docker variables) into public/env.js so the browser can read it.
const fs = require('fs');
if (fs.existsSync('.env')) process.loadEnvFile('.env');
const env = {
  apiKey: process.env.OPENAI_API_KEY || '',
  model: process.env.OPENAI_MODEL || 'gpt-6-luna',
};
fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/env.js', `window.env = ${JSON.stringify(env)};\n`);
