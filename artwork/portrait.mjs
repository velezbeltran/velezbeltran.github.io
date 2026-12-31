// Run with Node 18+. No font, image file or runtime library is required.
// node portrait.mjs             -> portrait.svg beside the script
// node portrait.mjs --png       -> also render portrait.png with ImageMagick 7
// node portrait.mjs --site --png refreshes the legacy illustration files only
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const settings = {
  background: '#ffefdc', face: '#faddc3', ink: '#403527',
  jacket: '#44382b', lapel: '#32291f', shirt: '#9c5737',
  glasses: { visible: true, color: '#4f3323', weight: 3, offsetY: 0 },
  size: 1080
};

function drawPortrait({background,face,ink,jacket,lapel,shirt,glasses,size}) {
  const height = Math.round(size*1037/1080);
  const parts = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+height+'" viewBox="0 0 560 537.704" stroke-linejoin="round" stroke-linecap="round">',
    '<title>Nicolas Beltran-Velez</title>'
  ];
  function layer(id,draw) {
    parts.push('<g id="'+id+'">');
    draw();
    parts.push('</g>');
  }
  function path(color,d,stroke='none',width=0) {
    const outline = width ? ' stroke="'+stroke+'" stroke-width="'+width+'" stroke-opacity="1"' : '';
    parts.push('<path fill="'+color+'" d="'+d+'"'+outline+'/>');
  }
  const line = (d,weight=6,color=ink) => path('none',d,color,weight);
  function eye(x,y) {
    parts.push('<circle fill="'+ink+'" cx="'+x+'" cy="'+y+'" r="9.5"/>');
    line('M'+(x-15.5)+' '+y+'q12 -13 32 -1.5',6.4);
  }
  layer('backdrop',()=>path(background,'M0 0H560V538H0Z'));
  layer('clothing',()=>{
    path(jacket,'M10 545Q17 507 46 486C74 464 116 446 148 430 157 414 171 407 189 375Q196 364 210 361L340 361C373 379 372 397 410 427Q463 447 495 464C524 479 531 490 546 545Z');
    path(shirt,'M205 399Q259 424 348 400C364 434 336 504 335 545H258C228 492 197 440 205 399Z');
    line('M157 422Q147 437 142 509Q140 523 177 504Q193 495 212 491L186 532L201 545M401 424C417 450 438 494 432 497C424 499 355 473 362 483L395 520 373 545M46 500Q61 517 74 545M515 489Q508 521 509 545',7.6,lapel);
  });
  layer('neck',()=>{
    path(ink,'M199 319Q208 347 201 381L352 380Q346 354 351 322Z');
    path(face,'M211 323Q213 354 205 401C237 442 313 447 348 409L339 321Z');
  });
  layer('face',()=>{
    path(face,'M152 202C134 202 128 216 138 251C146 276 161 289 180 281C198 342 249 379 288 379C334 379 373 327 381 272C391 286 407 260 412 231C415 211 407 194 394 197L377 88L258 63L167 100Z',ink,6.4);
  });
  layer('curls',()=>{
    path(ink,'M143 202Q133 180 136 157Q121 133 138 109C134 87 146 71 165 66C167 42 190 30 209 40C216 18 241 13 259 25C273 10 300 10 317 31C337 20 360 31 364 53Q392 62 394 89Q416 112 400 141Q407 167 399 198C391 198 388 208 387 217Q383 226 379 218C379 190 370 152 365 118Q347 115 344 100Q316 108 303 89C299 101 265 96 258 88C256 105 233 109 213 99Q218 116 192 120C191 142 190 156 185 173C180 190 180 209 180 222C180 232 171 230 168 221Q159 200 143 206Z');
  });
  layer('brows-and-eyes',()=>{
    path(ink,'M197 194C200 176 217 171 250 171Q265 170 269 183Q271 191 258 189C235 185 217 190 203 197Q196 200 197 194ZM307 184C307 168 323 165 349 171Q366 175 370 191Q370 196 363 193Q341 183 314 189Q305 193 307 184Z');
    eye(239,216.5); eye(333.5,215.1);
  });
  layer('expression',()=>{
    line('M299.3 202.5Q297.5 230 311 258C313 272 294 278 278.5 272',6.8);
    line('M245.5 300C269 313 305 313 330 300',6.4);
  });
  if(glasses.visible) layer('frames',()=>{
    const rim = d => line(d,glasses.weight,glasses.color);
    parts.push('<g transform="translate(0 '+glasses.offsetY+')">');
    rim('M204 217C205 205 217 196 238 196C259 196 274 205 273 218C272 235 258 249 239 249C219 249 204 236 204 217Z');
    rim('M301 216C302 203 317 195 336 195C355 195 369 204 368 217C367 234 353 247 334 247C315 247 301 233 301 216Z');
    rim('M273 214Q285 204 301 213M167 214H205M368 213H382');
    parts.push('</g>');
  });
  parts.push('</svg>');
  return parts.join('\n')+'\n';
}
const site = process.argv.includes('--site');
const local = name => fileURLToPath(new URL(name,import.meta.url));
const svg = local(site ? '../static/images/portrait.svg' : 'portrait.svg');
const png = local(site ? '../static/images/profile_picture_high_res.png' : 'portrait.png');
writeFileSync(svg,drawPortrait(settings));
if (process.argv.includes('--png')) {
  execFileSync('magick',['-background',settings.background,'-density','288',svg,
    '-resize',settings.size+'x','-alpha','off','-depth','8','-strip','PNG24:'+png]);
}
