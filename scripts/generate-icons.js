const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const sizes = [64, 192, 512];
const types = ['pwa', 'maskable'];

async function generateIcons() {
  const inputSvg = path.join(__dirname, '../public/icons/icon.svg');
  const publicDir = path.join(__dirname, '../public');

  // Ensure public directory exists
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
  }

  for (const type of types) {
    for (const size of sizes) {
      const outputName = `${type}-${size}x${size}.png`;
      const outputPath = path.join(publicDir, outputName);
      
      await sharp(inputSvg)
        .resize(size, size)
        // Add padding for maskable icons
        .extend({
          top: type === 'maskable' ? Math.floor(size * 0.1) : 0,
          bottom: type === 'maskable' ? Math.floor(size * 0.1) : 0,
          left: type === 'maskable' ? Math.floor(size * 0.1) : 0,
          right: type === 'maskable' ? Math.floor(size * 0.1) : 0,
          background: { r: 0, g: 0, b: 0, alpha: 1 }
        })
        .png()
        .toFile(outputPath);
        
      console.log(`Generated ${outputName}`);
    }
  }
}

generateIcons().catch(console.error);