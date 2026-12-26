// Run node columbia-diffusion.mjs --png with Node 18+ and ImageMagick 7.
// Both banners sample the same scene. The output SVG files stand alone.
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { scene, palette, documentSVG } from './columbia-minimal.mjs';

const width = 1500, height = 500;
const [sky] = palette;
const rgb = execFileSync('magick', ['svg:-', '-resize', '1500x500!', '-depth', '8', 'rgb:-'],
  { input: documentSVG, maxBuffer: 4_000_000 });
if (rgb.length !== 3 * width * height) throw Error('Unexpected sample size');

// Snap antialiased edge samples to one of the eight print colors.
const colors = palette.map(hex => hex.slice(1).match(/../g).map(s => parseInt(s, 16)));
function sample(x, y) {
  const offset = 3 * (Math.round(y) * width + Math.round(x));
  let best = Infinity, index = 0;
  colors.forEach((channels, i) => {
    const d = channels.reduce((sum, value, k) => sum + (value - rgb[offset + k]) ** 2, 0);
    if (d < best) { best = d; index = i; }
  });
  return palette[index];
}

function gaussian(seed) {
  const uniform = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  return () => Math.sqrt(-2 * Math.log(1 - uniform())) * Math.cos(2 * Math.PI * uniform());
}
const round = x => +x.toFixed(2);
const dot = (c, x, y, r) => `<circle fill="${c}" cx="${round(x)}" cy="${round(y)}" r="${round(r)}"/>`;
const paper = (w, x = 0) => `<rect fill="${sky}" x="${x}" width="${w}" height="500"/>`;
function smooth(t) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
}

// A spatial metaphor. Jitter falls from left to right, then a halftone
// transition joins the displaced points to the original vector silhouettes.
function panorama() {
  const normal = gaussian(1754);
  const shift = 205, step = 12.5;
  const layers = [paper(width), `<g transform="translate(${shift} 0)">${scene}</g>`, paper(475)];
  const dots = [];
  for (let x = step/2; x < 635; x += step) {
    const noise = smooth(1 - x / 690);
    for (let y = step/2; y < height; y += step) {
      const color = sample(Math.max(0, x - shift), y);
      if (color === sky && x < 450) continue;
      const dx = normal() * noise * 54, dy = normal() * noise * 106;
      if (x >= 450) layers.push(dot(sky, x, y, 9.6 * (1 - smooth((x - 425) / 210))));
      if (color !== sky) dots.push(dot(color, x + dx, y + dy, 1.4 + 4.95 * (1 - noise)));
    }
  }
  return [...layers, ...dots];
}

// For point positions centered at the origin use the Gaussian forward
// marginals in reverse order: x(s) = sqrt(1-s²) x(0) + s * 52 * epsilon.
// Reuse each point's noise across stages. Colors stay fixed throughout.
// This is an illustration, not a learned reverse sampler.
function sequence() {
  const normal = gaussian(1754);
  const points = [], spacing = 5, scale = 0.4;
  for (let y = -100 + spacing/2; y < 100; y += spacing) {
    for (let x = -160 + spacing/2; x < 160; x += spacing) {
      const color = sample(750 + x / scale, 250 + y / scale);
      if (color !== sky) points.push({ x, y, color, ex: normal(), ey: normal() });
    }
  }
  // Draw the clean vector endpoint first, then crop its sides with paper.
  const layers = [paper(width), `<g transform="translate(1005 135) scale(${scale})">${scene}</g>`,
    paper(1145), paper(35, 1465)];
  const stages = [1, 0.255, 0.035];
  stages.forEach((s, i) => {
    const a = Math.sqrt(1 - s*s), radius = [1.8, 2.2, 2.6][i];
    for (const {x, y, color, ex, ey} of points) {
      layers.push(dot(color, 195 + 370*i + a*x + 52*s*ex, 235 + a*y + 52*s*ey, radius));
    }
  });
  return layers;
}

function render(name, description, layers) {
  const file = ext => fileURLToPath(new URL(name + '.' + ext, import.meta.url));
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="500" viewBox="0 0 1500 500">',
    '<title>Low Plaza, Columbia University</title>', '<desc>' + description + '</desc>',
    ...layers, '</svg>'
  ];
  writeFileSync(file('svg'), svg.join('\n') + '\n');
  if (process.argv.includes('--png')) {
    execFileSync('magick', ['-background', sky, '-density', '288', file('svg'),
      '-resize', '1500x500', '-alpha', 'off', '-depth', '8', '-strip', 'PNG24:' + file('png')]);
  }
}
render('columbia-diffusion', 'Colored points resolve into trees and the steps of Low Memorial Library.', panorama());
render('columbia-sequence', 'Four stages from a Gaussian point cloud to the complete Low Plaza illustration.', sequence());
