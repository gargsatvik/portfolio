const fs = require('fs');
const path = require('path');

// Create placeholder images for all required assets
const assets = [
  // Project images
  { path: 'public/assets/projects/aether/poster.jpg', width: 400, height: 225, text: 'Aether Project' },
  { path: 'public/assets/projects/ai_gym/poster.jpg', width: 400, height: 225, text: 'AI Gym Buddy' },
  { path: 'public/assets/projects/sccp/poster.jpg', width: 400, height: 225, text: 'SCCP Platform' },
  
  // Experience images
  { path: 'public/assets/experience/placeholder.jpg', width: 400, height: 225, text: 'Work Experience' },
  
  // Education images
  { path: 'public/assets/education/placeholder.jpg', width: 400, height: 225, text: 'Education' },
  
  // Role images
  { path: 'public/assets/roles/placeholder.jpg', width: 400, height: 225, text: 'Leadership Roles' },
  
  // Avatar images
  { path: 'public/avatars/satvik.jpg', width: 160, height: 160, text: 'Satvik' },
  { path: 'public/avatars/guest.jpg', width: 160, height: 160, text: 'Guest' }
];

// Create SVG placeholder
function createPlaceholderSVG(width, height, text) {
  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${width}" height="${height}" fill="#1a1a1a"/>
    <rect x="10" y="10" width="${width-20}" height="${height-20}" fill="#2d2d2d" stroke="#404040" stroke-width="2"/>
    <text x="${width/2}" y="${height/2}" text-anchor="middle" fill="#666" font-family="Arial, sans-serif" font-size="${Math.min(width, height) / 20}">${text}</text>
  </svg>`;
}

// Generate all placeholder images
assets.forEach(asset => {
  const svg = createPlaceholderSVG(asset.width, asset.height, asset.text);
  const svgPath = asset.path.replace('.jpg', '.svg');
  
  // Ensure directory exists
  const dir = path.dirname(svgPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  // Write SVG file
  fs.writeFileSync(svgPath, svg);
  console.log(`Created ${svgPath}`);
});

console.log('All placeholder images generated!');