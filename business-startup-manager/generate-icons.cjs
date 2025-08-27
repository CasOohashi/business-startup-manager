// Icon generation script for PWA
// This script converts the SVG icon to PNG format in different sizes

const fs = require('fs');
const path = require('path');

// Create placeholder PNG icons (base64 encoded)
// These are simple colored squares as placeholders - in production you'd use a proper icon generator

const generateIcon = (size, backgroundColor = '#667eea') => {
  // Simple base64 PNG placeholder
  const canvas = `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="${backgroundColor}" rx="${size * 0.125}"/>
    <g fill="white" transform="translate(${size * 0.25}, ${size * 0.1875})">
      <!-- Building -->
      <rect x="${size * 0.125}" y="${size * 0.15}" width="${size * 0.25}" height="${size * 0.45}" fill="white"/>
      <!-- Windows -->
      <rect x="${size * 0.15}" y="${size * 0.19}" width="${size * 0.045}" height="${size * 0.045}" fill="${backgroundColor}"/>
      <rect x="${size * 0.21}" y="${size * 0.19}" width="${size * 0.045}" height="${size * 0.045}" fill="${backgroundColor}"/>
      <rect x="${size * 0.27}" y="${size * 0.19}" width="${size * 0.045}" height="${size * 0.045}" fill="${backgroundColor}"/>
      <!-- Progress Circle -->
      <circle cx="${size * 0.4}" cy="${size * 0.4}" r="${size * 0.06}" fill="none" stroke="white" stroke-width="${size * 0.01}"/>
      <circle cx="${size * 0.4}" cy="${size * 0.4}" r="${size * 0.06}" fill="none" stroke="#10b981" 
              stroke-width="${size * 0.01}" stroke-dasharray="${size * 0.188}" 
              stroke-dashoffset="${size * 0.094}" transform="rotate(-90 ${size * 0.4} ${size * 0.4})"/>
    </g>
    <text x="${size * 0.5}" y="${size * 0.7}" text-anchor="middle" fill="white" 
          font-family="sans-serif" font-size="${size * 0.12}" font-weight="bold">開業</text>
  </svg>`;
  
  return canvas;
};

// Generate icons
const sizes = [192, 512];
const publicDir = path.join(__dirname, 'public');

sizes.forEach(size => {
  const svgContent = generateIcon(size);
  const filename = `icon-${size}.svg`;
  
  fs.writeFileSync(path.join(publicDir, filename), svgContent);
  console.log(`Generated ${filename}`);
});

// Create a simple favicon
const faviconSvg = generateIcon(32);
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg);

console.log('Icon generation completed!');
console.log('Note: These are SVG placeholders. For production, convert to PNG using a proper tool.');