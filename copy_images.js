const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\vigne\\.gemini\\antigravity\\brain\\ab398b65-fc25-4615-8f67-40c89007cbe7';
const destDir = 'd:\\Uber Clone\\assets';

const files = [
  { src: 'onboarding_bg_1776868597507.png', dest: 'onboarding_bg.png' },
  { src: 'uber_premium_car_1776868619465.png', dest: 'uber_premium_car.png' },
  { src: 'uber_xl_car_1776868642962.png', dest: 'uber_xl_car.png' },
];

files.forEach(f => {
  const srcPath = path.join(srcDir, f.src);
  const destPath = path.join(destDir, f.dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${f.src} to ${f.dest}`);
  } else {
    console.error(`File not found: ${srcPath}`);
  }
});
