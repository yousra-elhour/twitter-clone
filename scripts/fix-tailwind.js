#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔧 Fixing Tailwind CSS configuration...');

const frontendDir = path.join(__dirname, '../frontend');

try {
  // Change to frontend directory
  process.chdir(frontendDir);
  
  console.log('📦 Uninstalling problematic Tailwind CSS v4...');
  execSync('npm uninstall tailwindcss @tailwindcss/postcss', { stdio: 'inherit' });
  
  console.log('📦 Installing stable Tailwind CSS v3...');
  execSync('npm install -D tailwindcss@^3.4.0 postcss autoprefixer', { stdio: 'inherit' });
  
  console.log('⚙️ Updating configuration files...');
  
  // Fix PostCSS config (use .cjs extension for ES module compatibility)
  const postcssConfig = `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`;
  
  fs.writeFileSync('postcss.config.cjs', postcssConfig);
  
  // Fix Tailwind config (use .cjs extension for ES module compatibility)
  const tailwindConfig = `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        twitter: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#1d9bf0', // Twitter blue
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
      },
    },
  },
  plugins: [],
}`;
  
  fs.writeFileSync('tailwind.config.cjs', tailwindConfig);
  
  console.log('✅ Tailwind CSS configuration fixed!');
  console.log('🚀 You can now run: npm run dev');
  
} catch (error) {
  console.error('❌ Error fixing Tailwind CSS:', error.message);
  process.exit(1);
}
