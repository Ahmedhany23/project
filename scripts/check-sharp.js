const fs = require('fs');
const path = require('path');
const sharpPath = path.join(__dirname, '..', 'node_modules', 'sharp');
console.log('sharp exists:', fs.existsSync(sharpPath));
