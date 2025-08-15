#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🐳 Setting up Docker environment files...');

// Copy backend environment file
const backendEnvSource = path.join(__dirname, '../backend/env.docker');
const backendEnvTarget = path.join(__dirname, '../backend/.env');

if (!fs.existsSync(backendEnvTarget)) {
  fs.copyFileSync(backendEnvSource, backendEnvTarget);
  console.log('✅ Copied backend environment file');
} else {
  console.log('ℹ️  Backend .env already exists, skipping');
}

// Copy frontend environment file
const frontendEnvSource = path.join(__dirname, '../frontend/env.docker');
const frontendEnvTarget = path.join(__dirname, '../frontend/.env.local');

if (!fs.existsSync(frontendEnvTarget)) {
  fs.copyFileSync(frontendEnvSource, frontendEnvTarget);
  console.log('✅ Copied frontend environment file');
} else {
  console.log('ℹ️  Frontend .env.local already exists, skipping');
}

console.log('🎉 Docker environment setup complete!');
console.log('');
console.log('Next steps:');
console.log('1. Run: npm run docker:setup');
console.log('2. Run: npm run docker:migrate');
console.log('3. Open: http://localhost:5173');
console.log('');
