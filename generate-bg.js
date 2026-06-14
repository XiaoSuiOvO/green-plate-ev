const fs = require('fs');

// ===== UNIFIED COLOR PALETTE =====
// Base:    #0a1628  (deep navy)
// Dark:    #2d695a  (dark teal-green)
// Mid:     #69c9a1  (muted teal-green)
// Light:   #87e169  (lime green)
// All use opacities 0.02-0.12 only — subtle, never loud

// ===== BG 1: Mesh Gradient (body base) =====
const bg1 = `<svg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080' viewBox='0 0 1920 1080'>
  <defs>
    <radialGradient id='g1' cx='20%' cy='10%' r='50%'>
      <stop offset='0%' stop-color='#2d695a' stop-opacity='0.3'/>
      <stop offset='60%' stop-color='#2d695a' stop-opacity='0.05'/>
      <stop offset='100%' stop-color='#0a1628' stop-opacity='0'/>
    </radialGradient>
    <radialGradient id='g2' cx='75%' cy='55%' r='45%'>
      <stop offset='0%' stop-color='#87e169' stop-opacity='0.06'/>
      <stop offset='100%' stop-color='#0a1628' stop-opacity='0'/>
    </radialGradient>
    <radialGradient id='g3' cx='35%' cy='80%' r='40%'>
      <stop offset='0%' stop-color='#69c9a1' stop-opacity='0.07'/>
      <stop offset='100%' stop-color='#0a1628' stop-opacity='0'/>
    </radialGradient>
    <filter id='noise'>
      <feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/>
      <feColorMatrix type='saturate' values='0'/>
      <feComponentTransfer><feFuncA type='linear' slope='0.03'/></feComponentTransfer>
    </filter>
  </defs>
  <rect width='1920' height='1080' fill='#0a1628'/>
  <rect width='1920' height='1080' fill='url(#g1)'/>
  <rect width='1920' height='1080' fill='url(#g2)'/>
  <rect width='1920' height='1080' fill='url(#g3)'/>
  <rect width='1920' height='1080' filter='url(#noise)'/>
</svg>`;
fs.writeFileSync('图片/bg-mesh-gradient.svg', bg1);
console.log('Created bg-mesh-gradient.svg');

// ===== BG 2: Tech Grid =====
const bg2 = `<svg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080' viewBox='0 0 1920 1080'>
  <defs>
    <pattern id='gridLarge' width='200' height='200' patternUnits='userSpaceOnUse'>
      <circle cx='100' cy='100' r='1.5' fill='#87e169' opacity='0.08'/>
      <line x1='0' y1='100' x2='1920' y2='100' stroke='#87e169' stroke-width='0.4' opacity='0.03'/>
      <line x1='100' y1='0' x2='100' y2='1080' stroke='#87e169' stroke-width='0.4' opacity='0.03'/>
    </pattern>
    <pattern id='gridSmall' width='50' height='50' patternUnits='userSpaceOnUse'>
      <circle cx='25' cy='25' r='0.6' fill='#87e169' opacity='0.06'/>
    </pattern>
    <radialGradient id='fade' cx='50%' cy='50%' r='55%'>
      <stop offset='40%' stop-color='#0a1628' stop-opacity='0'/>
      <stop offset='100%' stop-color='#0a1628' stop-opacity='1'/>
    </radialGradient>
  </defs>
  <rect width='1920' height='1080' fill='#0a1628'/>
  <rect width='1920' height='1080' fill='url(#gridLarge)'/>
  <rect width='1920' height='1080' fill='url(#gridSmall)'/>
  <rect width='1920' height='1080' fill='url(#fade)'/>
</svg>`;
fs.writeFileSync('图片/bg-tech-grid.svg', bg2);
console.log('Created bg-tech-grid.svg');

// ===== BG 3: Geometric Glow Shapes (hero) =====
const bg3 = `<svg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080' viewBox='0 0 1920 1080'>
  <defs>
    <radialGradient id='glow1' cx='50%' cy='50%' r='50%'>
      <stop offset='0%' stop-color='#2d695a' stop-opacity='0.35'/>
      <stop offset='40%' stop-color='#2d695a' stop-opacity='0.10'/>
      <stop offset='100%' stop-color='#2d695a' stop-opacity='0'/>
    </radialGradient>
    <radialGradient id='glow2' cx='50%' cy='50%' r='50%'>
      <stop offset='0%' stop-color='#69c9a1' stop-opacity='0.20'/>
      <stop offset='50%' stop-color='#69c9a1' stop-opacity='0.06'/>
      <stop offset='100%' stop-color='#69c9a1' stop-opacity='0'/>
    </radialGradient>
    <radialGradient id='glow3' cx='50%' cy='50%' r='50%'>
      <stop offset='0%' stop-color='#87e169' stop-opacity='0.12'/>
      <stop offset='60%' stop-color='#87e169' stop-opacity='0.03'/>
      <stop offset='100%' stop-color='#87e169' stop-opacity='0'/>
    </radialGradient>
    <filter id='blurLg'><feGaussianBlur stdDeviation='100'/></filter>
    <filter id='blurMd'><feGaussianBlur stdDeviation='60'/></filter>
    <filter id='noise'>
      <feTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='2' stitchTiles='stitch'/>
      <feColorMatrix type='saturate' values='0'/>
      <feComponentTransfer><feFuncA type='linear' slope='0.025'/></feComponentTransfer>
    </filter>
  </defs>
  <rect width='1920' height='1080' fill='#0a1628'/>
  <ellipse cx='250' cy='180' rx='550' ry='380' fill='url(#glow1)' filter='url(#blurLg)'/>
  <ellipse cx='1550' cy='520' rx='420' ry='320' fill='url(#glow2)' filter='url(#blurMd)'/>
  <ellipse cx='900' cy='880' rx='500' ry='280' fill='url(#glow3)' filter='url(#blurLg)'/>
  <polygon points='0,0 650,0 400,420 0,320' fill='#2d695a' opacity='0.03'/>
  <polygon points='1920,1080 1350,1080 1600,720 1920,880' fill='#87e169' opacity='0.02'/>
  <rect width='1920' height='1080' filter='url(#noise)'/>
</svg>`;
fs.writeFileSync('图片/bg-geometric.svg', bg3);
console.log('Created bg-geometric.svg');

// ===== BG 4: Data Flow Lines =====
const bg4 = `<svg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080' viewBox='0 0 1920 1080'>
  <defs>
    <linearGradient id='lineL' x1='0%' y1='0%' x2='100%' y2='0%'>
      <stop offset='0%' stop-color='#87e169' stop-opacity='0'/>
      <stop offset='20%' stop-color='#87e169' stop-opacity='0.06'/>
      <stop offset='80%' stop-color='#87e169' stop-opacity='0.06'/>
      <stop offset='100%' stop-color='#87e169' stop-opacity='0'/>
    </linearGradient>
    <linearGradient id='lineR' x1='100%' y1='0%' x2='0%' y2='0%'>
      <stop offset='0%' stop-color='#69c9a1' stop-opacity='0'/>
      <stop offset='25%' stop-color='#69c9a1' stop-opacity='0.05'/>
      <stop offset='75%' stop-color='#69c9a1' stop-opacity='0.05'/>
      <stop offset='100%' stop-color='#69c9a1' stop-opacity='0'/>
    </linearGradient>
  </defs>
  <rect width='1920' height='1080' fill='#0a1628'/>
  <line x1='-100' y1='160' x2='2020' y2='160' stroke='url(#lineL)' stroke-width='0.8'/>
  <line x1='2020' y1='310' x2='-100' y2='310' stroke='url(#lineR)' stroke-width='0.6'/>
  <line x1='-100' y1='470' x2='2020' y2='470' stroke='url(#lineL)' stroke-width='0.5'/>
  <line x1='2020' y1='630' x2='-100' y2='630' stroke='url(#lineR)' stroke-width='0.4'/>
  <line x1='-100' y1='800' x2='2020' y2='800' stroke='url(#lineL)' stroke-width='0.3'/>
  <circle cx='260' cy='160' r='2.5' fill='#87e169' opacity='0.12'/>
  <circle cx='720' cy='310' r='2'   fill='#87e169' opacity='0.10'/>
  <circle cx='1350' cy='470' r='2.5' fill='#87e169' opacity='0.12'/>
  <circle cx='520' cy='630' r='2'   fill='#69c9a1' opacity='0.08'/>
  <circle cx='1150' cy='800' r='2'   fill='#69c9a1' opacity='0.08'/>
  <circle cx='1680' cy='160' r='1.5' fill='#87e169' opacity='0.10'/>
  <circle cx='1580' cy='630' r='1.5' fill='#69c9a1' opacity='0.07'/>
</svg>`;
fs.writeFileSync('图片/bg-data-flow.svg', bg4);
console.log('Created bg-data-flow.svg');

console.log('\nAll 4 background SVGs regenerated with UNIFIED teal-green color palette.');
console.log('Colors used: #0a1628 (base), #2d695a (dark), #69c9a1 (mid), #87e169 (light)');
