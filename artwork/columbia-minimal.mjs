// Low Plaza in eight flat colors. Run with Node 18+.
// node columbia-minimal.mjs         writes a standalone SVG beside this file.
// node columbia-minimal.mjs --png   also renders a PNG using ImageMagick 7.
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const width = 1500;
const sky = '#fff4e2', stone = '#f3dcb7', sand = '#dfbc8c', clay = '#be6446';
const sage = '#9ead82', leaf = '#558474', pine = '#265e54', bronze = '#183f3c';

const svg = [
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width / 3}" viewBox="0 0 1500 500">`,
  '<title>Low Plaza, Columbia University</title>',
  '<desc>Low Memorial Library among green trees, with Alma Mater framed by the columns and two bronze lamps.</desc>'
];
const path = (fill, d) => svg.push(`  <path fill="${fill}" d="${d}"/>`);
const rect = (fill, x, y, w, h) => path(fill, `M${x} ${y}h${w}v${h}h-${w}Z`);
const center = (fill, y, w, h) => rect(fill, 750 - w / 2, y, w, h);
const circle = (fill, x, y, r) => svg.push(`  <circle fill="${fill}" cx="${x}" cy="${y}" r="${r}"/>`);
function group(attributes, draw) {
  svg.push(`<g ${attributes}>`);
  draw();
  svg.push('</g>');
}
function pair(draw) {
  draw();
  group('transform="translate(1500 0) scale(-1 1)"', draw);
}

group('id="campus"', () => {
  rect(sky, 0, 0, 1500, 500);
  // Separate silhouettes keep the trees on either side slightly different.
  path(sage, 'M0 400V295Q80 203 201 273C245 161 396 159 434 278Q481 255 532 304V400Z');
  path(sage, 'M970 400V290Q1037 258 1086 282C1145 161 1270 202 1308 267Q1410 194 1500 230V400Z');
  path(leaf, 'M0 399V252Q51 198 109 223C155 107 315 147 325 267Q391 262 427 342Q487 311 506 355V399Z');
  path(leaf, 'M1000 399V346Q1035 311 1092 320Q1131 252 1206 254C1242 125 1419 138 1438 261Q1470 240 1500 259V399Z');
  path(pine, 'M0 400V215C71 175 169 212 188 296Q279 258 340 345Q403 316 456 355V400Z');
  path(pine, 'M1042 400V354Q1094 328 1150 349Q1204 279 1291 313C1328 217 1428 195 1500 242V400Z');
});

group('id="library"', () => {
  // Low dome, narrow wings and a flat parapet.
  path(sand, 'M655 126Q750 73 845 126Z');
  center(stone, 120, 202, 15);
  center(sand, 129, 202, 10);
  center(stone, 202, 640, 192);
  center(sand, 202, 640, 8);
  pair(() => {
    rect(leaf, 456, 218, 17, 18);
    rect(leaf, 454, 246, 21, 25);
    rect(sand, 505, 210, 20, 151);
  });
  center(stone, 135, 476, 226);
  center(sand, 179, 476, 8);
  center(stone, 171, 492, 8);
  center(leaf, 209, 452, 151);
  center(pine, 209, 452, 14);
  center(sand, 280, 54, 78);
  center(stone, 275, 54, 7);
  // Ten columns, each reduced to a shaft, capital and base.
  for (let i = 0; i < 10; i++) {
    const x = 552 + 44 * i;
    rect(stone, x - 10, 209, 20, 150);
    rect(stone, x - 15, 209, 30, 7);
    rect(stone, x - 14, 350, 28, 9);
  }
});

group('id="steps"', () => {
  center(stone, 358, 580, 38);
  for (const y of [358, 370, 382]) center(sand, y, 570, 5);
  pair(() => {
    path(sand, 'M477 337L548 357 477 393Z');
    rect(sand, 446, 337, 32, 57);
    rect(stone, 446, 343, 26, 51);
    rect(sand, 441, 333, 42, 6);
  });
  rect(stone, 0, 393, 1500, 107);
  for (const y of [394, 408, 423, 439]) rect(sand, 0, y, 1500, 6);
  // Nested brick inlays seen in perspective.
  rect(clay, 0, 458, 1500, 10);
  pair(() => {
    path(clay, 'M410 466H500L390 500H285Z');
    path(clay, 'M0 480H265L194 500H95L139 489H0Z');
  });
  path(clay, 'M535 500 601 480H899L965 500H865L839 491H661L635 500Z');
});

group('id="lamps"', () => pair(() => {
  path(bronze, 'M450 333V329H455V312L447 301H477L469 312V329H474V333Z');
  circle(sky, 453, 295, 6);
  circle(sky, 471, 295, 6);
  circle(sky, 462, 287, 7);
}));
group('id="alma-mater"', () => {
  center(stone, 388, 56, 26);
  center(sand, 388, 56, 4);
  center(sand, 411, 70, 5);
  center(bronze, 381, 52, 7);
  circle(bronze, 750, 317, 7);
  path(bronze, 'M729 382L734 355 739 349 737 339Q725 338 720 320L725 319 733 329 746 325V321H754V325L767 329 777 319 781 321Q774 338 763 339L761 349 766 355 771 382Z');
  path(bronze, 'M717 311L720 310 735 359 732 360Z');
  path(leaf, 'M739 350H761L753 354 750 375 746 354Z');
});
svg.push('</svg>');

export const scene = svg.slice(3, -1).join('\n');
export const palette = [sky, stone, sand, clay, sage, leaf, pine, bronze];
export const documentSVG = svg.join('\n') + '\n';

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const output = ext => fileURLToPath(new URL('columbia-minimal.' + ext, import.meta.url));
  writeFileSync(output('svg'), documentSVG);
  if (process.argv.includes('--png')) {
    execFileSync('magick', ['-background', sky, '-density', '288', output('svg'),
      '-resize', width + 'x', '-alpha', 'off', '-depth', '8', '-strip', 'PNG24:' + output('png')]);
  }
}
