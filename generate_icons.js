const fs = require('fs');
const path = require('path');
const sharp = require('sharp'); // Necesita 'npm install sharp'

const inputImagePath = path.join(__dirname, 'logoapp.jpg');

if (!fs.existsSync(inputImagePath)) {
  console.error(`ERROR: No se encontró '${inputImagePath}'.`);
  process.exit(1);
}

const sizes = {
  'mipmap-mdpi': 48,
  'mipmap-hdpi': 72,
  'mipmap-xhdpi': 96,
  'mipmap-xxhdpi': 144,
  'mipmap-xxxhdpi': 192,
};

const baseResDir = path.join(__dirname, 'android', 'app', 'src', 'main', 'res');

async function generate() {
  console.log("Procesando logoapp.jpg...");
  const { data, info } = await sharp(inputImagePath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Mejorar la tolerancia para JPG (eliminar blancos sucios)
  for (let i = 0; i < data.length; i += info.channels) {
    if (data[i] > 220 && data[i + 1] > 220 && data[i + 2] > 220) {
      data[i + 3] = 0; // Transparente
    }
  }

  const processedImage = sharp(data, {
    raw: { width: info.width, height: info.height, channels: info.channels }
  }).png();

  await processedImage.toFile('logo_transparent.png');
  console.log("Fondo eliminado.");

  for (const [folder, size] of Object.entries(sizes)) {
    const folderPath = path.join(baseResDir, folder);
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
    
    // sharp resize
    const resized = processedImage.resize({ width: size, height: size, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } });
    
    await resized.toFile(path.join(folderPath, 'ic_launcher.png'));
    await resized.toFile(path.join(folderPath, 'ic_launcher_round.png'));
    console.log(`Generado: ${folder} (${size}x${size})`);
  }
}

generate().catch(console.error);
