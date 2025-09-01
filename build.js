const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

try {
  console.log('Installing frontend dependencies...');
  execSync('cd frontend && npm install', { stdio: 'inherit' });

  console.log('Building frontend...');
  execSync('cd frontend && npm run build', { stdio: 'inherit' });

  console.log('Frontend built successfully!');

  // Verify dist folder exists
  const distPath = path.join(__dirname, 'frontend', 'dist');
  if (fs.existsSync(distPath)) {
    console.log('✓ Frontend dist folder created');
  } else {
    console.error('✗ Frontend dist folder not found');
  }
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}