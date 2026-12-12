#!/usr/bin/env node
/**
 * Regenerates the static social images in public/ (og.png, apple-touch-icon.png).
 * Run it by hand after changing the photo or the name: `node scripts/make-images.mjs`.
 */
import sharp from 'sharp';

const photo = 'src/assets/jameel.jpg';
const W = 1200;
const H = 630;

const grid =
  Array.from({ length: Math.ceil(W / 56) }, (_, i) => `<path d="M${i * 56} 0V${H}" />`).join('') +
  Array.from({ length: Math.ceil(H / 56) }, (_, i) => `<path d="M0 ${i * 56}H${W}" />`).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glow" cx="0.78" cy="0.2" r="0.6">
      <stop offset="0" stop-color="#4ade80" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#4ade80" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0b0d10"/>
  <g stroke="#ffffff" stroke-opacity="0.04">${grid}</g>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  <text x="80" y="150" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="28" fill="#4ade80">~ $ <tspan fill="#858f9c">whoami</tspan></text>
  <text x="80" y="270" font-family="'Segoe UI', 'Helvetica Neue', Arial, sans-serif" font-weight="700" font-size="92" fill="#e9ecf0" letter-spacing="-2">Jameel Sawafta</text>
  <text x="80" y="340" font-family="'Segoe UI', 'Helvetica Neue', Arial, sans-serif" font-weight="600" font-size="36" fill="#4ade80">Software Engineer</text>
  <text x="80" y="395" font-family="'Segoe UI', 'Helvetica Neue', Arial, sans-serif" font-size="28" fill="#b3bcc7">Backend · Linux · Rust · Open source</text>
  <text x="80" y="540" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="26" fill="#858f9c">jameelsawafta.com</text>
  <rect x="852" y="120" width="268" height="335" rx="20" fill="#111419" stroke="#2d3540" stroke-width="2"/>
  <path d="M836 150v-30a16 16 0 0 1 16-16h30" fill="none" stroke="#4ade80" stroke-width="4"/>
  <path d="M1136 425v30a16 16 0 0 1-16 16h-30" fill="none" stroke="#4ade80" stroke-width="4"/>
</svg>`;

const portrait = await sharp(photo)
  .resize(264, 331, { fit: 'cover', position: 'top' })
  .composite([
    {
      input: Buffer.from('<svg width="264" height="331"><rect width="264" height="331" rx="18"/></svg>'),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

await sharp(Buffer.from(svg))
  .composite([{ input: portrait, left: 854, top: 122 }])
  .png({ compressionLevel: 9 })
  .toFile('public/og.png');

await sharp(
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" fill="#4ade80"/><text x="90" y="116" text-anchor="middle" font-family="Consolas, monospace" font-weight="700" font-size="78" fill="#052e16">JS</text></svg>',
  ),
)
  .png()
  .toFile('public/apple-touch-icon.png');

console.log('wrote public/og.png and public/apple-touch-icon.png');
