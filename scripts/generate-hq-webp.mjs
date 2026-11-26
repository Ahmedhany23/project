/**
 * Generates a high-quality WebP from 5X5-hq.jpg using the sharp package.
 * Run: node scripts/generate-hq-webp.mjs
 */
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

// Try sharp first
let sharp;
try {
  const require = createRequire(import.meta.url);
  sharp = require('sharp');
  console.log('Using sharp for conversion');
} catch {
  console.log('sharp not available, skipping');
  process.exit(1);
}

const src = path.join(root, 'public', '5X5-hq.jpg');
const dest = path.join(root, 'public', '5X5.webp');

if (!fs.existsSync(src)) {
  console.error('Source not found:', src);
  process.exit(1);
}

sharp(src)
  .webp({ quality: 90, effort: 6 })
  .toFile(dest)
  .then(info => {
    console.log('Generated high-quality WebP:', info);
    console.log('Output:', dest);
  })
  .catch(err => {
    console.error('Error:', err.message);
    process.exit(1);
  });
