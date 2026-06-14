const QRCode = require('qrcode');
const fs = require('fs');

// Generate QR code SVG for a given URL
// Usage: node generate-qr.js "https://your-url.com"

const url = process.argv[2] || 'https://YOUR_USERNAME.github.io/green-plate-ev';

QRCode.toString(url, {
  type: 'svg',
  color: { dark: '#87e169', light: '#0a1628' },
  width: 400,
  margin: 2,
  errorCorrectionLevel: 'M'
}).then(svg => {
  fs.writeFileSync('图片/qrcode.svg', svg);
  console.log('QR code generated: 图片/qrcode.svg');
  console.log('URL: ' + url);
  console.log('\nTo regenerate with your actual URL:');
  console.log('  node generate-qr.js "https://your-actual-url.com"');
}).catch(err => {
  console.error('Error:', err.message);
});
