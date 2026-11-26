// generate-hq-webp.js - Run with: node scripts/generate-hq-webp.js
// Converts public/5X5-hq.jpg to a high-quality public/5X5-hq.webp
const path = require('path');
const fs = require('fs');

const root = path.join(__dirname, '..');
const srcJpg = path.join(root, 'public', '5X5-hq.jpg');

let sharp;
try {
  sharp = require('sharp');
} catch (e) {
  console.error('sharp not installed. Run: npm install sharp --save-dev');
  process.exit(1);
}

sharp(srcJpg)
  .webp({ quality: 90, effort: 6 })
  .toFile(path.join(root, 'public', '5X5-hq.webp'))
  .then(info => console.log('Done:', info))
  .catch(err => console.error('Failed:', err.message));
