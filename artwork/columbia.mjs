// Low Plaza, looking north. Run with Node 18+ from any directory.
// node columbia.mjs              generates the editable SVG beside this file
// node columbia.mjs --png        also renders the header with ImageMagick 7
// Add --quiet to remove the students. No fonts or external assets are needed.
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cfg = {
  seed: 1754, // change to vary the individual tree crowns
  students: !process.argv.includes('--quiet'),
  width: 1500,
  sky: '#fff5e1', marble: '#f3dbb4', light: '#fff1d4', sand: '#dfbe91',
  shade: '#c4a075', masonry: '#ab8763', dark: '#73533d',
  teal: '#173f40', bronze: '#245c57', patina: '#539084',
  ivy: '#19504a', pine: '#266457', leaves: '#467965', sage: '#7e9866',
  lime: '#a8b47c', brick: '#bd6144'
};
const { sky, marble, light, sand, shade, masonry, dark, teal, bronze, patina,
  ivy, pine, leaves, sage, lime, brick } = cfg;
let seed = cfg.seed;
const rand = () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296);
const n = x => +x.toFixed(2);
const rows = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="' + cfg.width + '" height="' + cfg.width/3 +
  '" viewBox="0 0 1500 500" stroke-linejoin="round" stroke-linecap="round">',
  '<title>Low Plaza, Columbia University</title>',
  '<desc>Alma Mater sits between two bronze lamps on Low Steps, with the ten Ionic columns of Low Memorial Library and a shallow limestone dome behind her.</desc>'
];
const add = tag => rows.push(tag);
function group(attrs, draw) {
  add('<g '+attrs+'>');
  draw();
  add('</g>');
}
const layer = (id, draw) => group('id="'+id+'"', draw);
const place = (x,y,draw,s=1,h=s) => group('transform="translate('+n(x)+' '+n(y)+') scale('+s+' '+h+')"',draw);
const sides = draw => { draw(); place(1500,0,draw,-1,1); };
const path = (color,d) => add('<path fill="'+color+'" d="'+d+'"/>');
const line = (color,w,d) => add('<path fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-opacity="1" d="'+d+'"/>');
const box = (color,x,y,w,h) => path(color,'M'+n(x)+' '+n(y)+'h'+n(w)+'v'+n(h)+'h'+n(-w)+'Z');
const band = (color,y,w,h) => box(color,750-w/2,y,w,h);
const oval = (color,x,y,rx,ry=rx) => add('<ellipse fill="'+color+'" cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(rx)+'" ry="'+n(ry)+'"/>');
const repeat = (count,fn) => { for(let i=0;i<count;i++) fn(i); };

// Overlapping scallops and a low frequency wave give each canopy its own contour.
function crown(x,y,rx,ry,color) {
  const count = Math.max(12,Math.floor((rx+ry)/3.3));
  const phase = rand()*6.28;
  const point = (i,r) => {
    const a = i*2*Math.PI/count;
    r += 0.06*Math.sin(5*a+phase) + 0.04*Math.sin(8*a+phase);
    return n(x+rx*r*Math.cos(a))+' '+n(y+ry*r*Math.sin(a));
  };
  let d = 'M'+point(0,1);
  repeat(count,i => { d += 'Q'+point(i+0.5,1.07+rand()*0.13)+' '+point(i+1,i===count-1?1:0.95+rand()*0.09); });
  path(color,d+'Z');
}
function tree(x,y,scale,flip,base,top) {
  place(x,y,()=>{
    crown(-18,-204,92,55,top);
    crown(-69,-155,64,43,base);
    crown(55,-168,79,61,top);
    crown(4,-155,79,55,base);
    path('#574c36','M-9 3Q-4 -38 -8 -81L-45 -134 -13 -101 -21 -171 -3 -107 37 -164 5 -98 62 -133 9 -83Q2 -36 9 3Z');
    line('#574c36',4,'M-17 -105L-67 -145 -86 -174M-67 -145L-94 -151M33 -110L80 -146 94 -170M15 -135L13 -175');
    path('#93744b','M-8 1Q-3 -46 -8 -81L-35 -120 -3 -85 -1 -55 -3 1Z');
    crown(-74,-157,58,31,base);
    crown(63,-137,47,29,base);
    crown(-6,-181,65,41,base);
    crown(-42,-206,37,23,top);
    crown(31,-194,40,28,top);
  },scale*flip,scale);
}
layer('campus',()=>{
  box(sky,0,0,1500,500);
  sides(()=>{
    box('#789563',285,327,150,60);
    box(brick,0,273,366,124);
    box('#924f3d',0,271,368,5);
    box('#d1835a',0,263,364,9);
    box(brick,71,243,44,25);
    repeat(14,i=>repeat(3,j=>box(marble,8+i*26,286+j*32,9,16)));
    box(leaves,0,370,470,40);
  });
  tree(302,392,0.97,-1,sage,lime);
  tree(1155,394,0.91,1,sage,lime);
  tree(30,391,0.79,1,pine,leaves);
  tree(1470,392,0.85,-1,pine,leaves);
  tree(166,391,1.12,1,ivy,pine);
  tree(1338,390,1.06,-1,ivy,pine);
  tree(355,390,0.67,-1,pine,leaves);
  tree(1140,392,0.64,1,pine,leaves);
  repeat(2,k=>repeat(10,i=>crown(k?1500-i*45:i*45,378+rand()*11,50,23+rand()*33,[ivy,pine,pine,leaves,ivy][(i+k)%5])));
});


// All inscription strokes are paths, so the lettering travels with the SVG.
const glyphs = {
  A:'M0 8L3 0 6 8M1 5.5H5', B:'M0 0V8H3.5C7 8 7 4 3.5 4H0 3C6.3 4 6.3 0 3 0Z',
  C:'M6 1Q0 -2 0 4Q0 10 6 7', E:'M6 0H0V8H6M0 4H5', F:'M6 0H0V8M0 4H5',
  H:'M0 0V8M6 0V8M0 4H6', I:'M1 0H5M3 0V8M1 8H5', L:'M0 0V8H6',
  M:'M0 8V0L3 5 6 0V8', N:'M0 8V0L6 8V0',
  O:'M3 0C-1.2 0 -1.2 8 3 8S7.2 0 3 0Z', R:'M0 8V0H3C7 0 7 4.5 3 4.5H0M3 4.5L6 8',
  S:'M5.7 1C4 -1 0 0 .2 2S6 4 5.8 6 2 9 0 7', T:'M0 0H6M3 0V8',
  U:'M0 0V5C0 9 6 9 6 5V0', V:'M0 0L3 8 6 0', Y:'M0 0L3 4 6 0M3 4V8'
};
function inscription(label,y,size,color) {
  const left=750-(label.length*10-4)*size/2;
  [...label].forEach((letter,i)=>{
    if(letter!==' ') place(left+10*size*i,y,()=>line(color,1,glyphs[letter]),size);
  });
}
function windowPane(x,y,w,h) {
  box(light,x-2,y-2,w+4,h+5);
  box(masonry,x-1,y-1,w+2,h+2);
  box('#394847',x,y,w,h);
  box('#627270',x+2,y+4,w-2,h-4);
  box('#384543',x,y+h*0.43,w,1.5);
  box('#384543',x+w*0.5,y,1,h);
}
layer('limestone-wings',()=>sides(()=>{
  box(marble,417,192,104,195);
  box(sand,488,194,36,174);
  box(shade,417,192,104,8);
  box(light,410,184,112,6);
  box(masonry,412,190,110,3);
  box(sand,417,234,98,10);
  box(light,411,232,104,5);
  box(shade,414,237,100,3);
  windowPane(445,208,16,22);
  windowPane(441,260,24,40);
  box(sand,431,303,45,5);
  box(shade,417,330,95,4);
  path(shade,'M487 195H515V352H475L487 330Z');
}));
layer('dome-and-parapet',()=>{
  path(shade,'M650 92Q750 42 850 92Z');
  path(sand,'M650 92Q725 49 807 92Z');
  path(marble,'M650 92Q717 55 761 92Z');
  path(light,'M659 88Q730 50 822 82Q734 54 659 88Z');
  repeat(11,i=>{ const dx=(i-5)*17; line(shade,0.9,'M'+(750+dx)+' 91Q'+(750+dx*0.83)+' 75 750 67'); });
  band(masonry,87,219,12);
  repeat(36,i=>box(marble,643+i*6,86,4,10));
  band(light,85,220,3);
  band(sand,95,228,7);
  band(marble,99,464,5);
  band(shade,104,456,7);
  band(marble,109,493,50);
  band(sand,116,435,38);
  band(marble,118,431,34);
  sides(()=>{
    box(shade,520,110,4,46);
    box(light,516,110,4,46);
    box(sand,493,116,23,42);
    box(masonry,489,115,27,6);
    box(sand,486,111,30,5);
    repeat(4,i=>oval(shade,489+i*7,109,2.4,3));
  });
  band(light,154,513,4);
  band(sand,158,504,5);
  band(masonry,163,494,6);
  band(dark,169,482,4);
  band(marble,173,478,18);
  inscription('THE LIBRARY OF COLUMBIA UNIVERSITY',177,0.84,dark);
  sides(()=>{
    oval(masonry,536,180,6); oval(marble,536,180,4);
    box(sand,493,174,30,24);
  });
  band(shade,188,485,3);
  band(light,191,494,6);
  band(masonry,197,480,9);
});
function column(x) {
  place(x,0,()=>{
    path('#876a50','M-5 202H18L25 353H-6Z');
    path(light,'M-8 205H8L10.8 350H-10.8Z');
    path(sand,'M2 205H8L10.8 350H4Z');
    path(marble,'M-5 205H3L4 350H-7Z');
    line('#e7cba3',0.9,'M-5 209L-7 349M-1 209L-1.5 349M3 209L4 349');
    box(shade,-9,205,18,5);
    box(marble,-11,202,22,5);
    box(light,-14,197,28,4);
    box(sand,-12,201,24,2);
    for(const k of [-1,1]) {
      oval(marble,10*k,204,5.4);
      line(masonry,1,'M'+k*5+' 204q0 -4 5 -4c6 0 6 8 0 8s-2 -7 0 -4');
    }
    box(sand,-11,348,22,3); box(light,-12,350,24,3);
    box(shade,-12,353,24,2); box(marble,-14,355,28,3);
  });
}
layer('portico',()=>{
  band('#967659',199,467,160);
  band('#735842',199,466,34);
  band('#c19e77',272,466,87);
  band(masonry,266,464,8);
  sides(()=>{
    box(sand,492,202,30,156);
    box(marble,496,206,21,150);
    box(light,489,198,37,6);
    repeat(3,i=>{
      const x=564+i*46.5;
      box('#4d483d',x-8,230,16,31);
      box('#53564b',x-9,290,18,57);
      box('#82755a',x-9,310,18,2);
    });
  });
  band(dark,236,75,119);
  band(sand,244,70,112);
  band('#413f35',262,53,94);
  band(teal,273,48,81);
  band('#354e47',276,42,65);
  band('#262f2b',273,2,82);
  band(marble,241,82,5);
  band(shade,246,75,4);
  repeat(10,i=>column(540.75+i*46.5));
});


layer('low-steps',()=>{
  box(marble,0,388,1500,70);
  band(marble,358,562,32);
  repeat(7,i=>{
    band(sand,358+i*4.2,535+i*8,2.4);
    band(light,358+i*4.2,535+i*8,0.9);
  });
  sides(()=>{
    box(sand,0,383,452,16);
    box(marble,0,386,443,10);
    box(light,0,381,447,3);
    box(marble,92,378,29,21);
    box(shade,115,378,6,21);
    box(light,90,375,33,4);
    path(shade,'M453 339 540 358 540 362 457 391H432Z');
    path(sand,'M465 341 530 360 465 390Z');
    path(light,'M449 334 473 334 540 356 525 359Z');
    box(marble,429,336,38,56);
    box(sand,464,336,7,55);
    box(shade,429,336,42,5);
    box(light,425,333,49,4);
    box(light,425,390,50,4);
  });
  repeat(10,i=>{
    const y=388+i*5.3+i*i*0.125;
    box(i%3===0?'#deb98d':'#e6c69b',0,y,1500,3.5+i*0.15);
    box(light,0,y,1500,1.5);
  });
  box(marble,0,452,1500,48);
  // The two nested brick squares in perspective across the foot of the steps.
  box(brick,0,458,1500,42);
  path(marble,'M0 469H1500V500H0Z');
  sides(()=>{
    path(brick,'M443 458H505L396 500H306Z');
    path(brick,'M0 478H306L240 500H144L192 488H0Z');
    path(brick,'M593 476H753V489H632L599 500H529Z');
  });
});
layer('lamps',()=>sides(()=>place(449,333,()=>{
  box(teal,-14,-4,28,4);
  path(bronze,'M-11 -4V-8L-8 -12V-24L-12 -28V-31H12V-28L8 -24V-12L11 -8V-4Z');
  box(patina,-7,-23,4,12); box(teal,-11,-10,22,2);
  path(teal,'M-15 -46H15L6 -35V-30H-6V-35Z');
  box(bronze,-17,-49,34,5);
  box(patina,-15,-50,30,2);
  for (const x of [-10,10,0]) {
    const y=x===0?-61:-54;
    oval(patina,x,y,6.3); oval(light,x,y,5.5);
  }
  box(bronze,-6,-56,12,4);
  oval(patina,0,-40,3);
})));
layer('alma-mater',()=>place(750,0,()=>{
  // Base and chair
  path(shade,'M21 387 48 410H20Z');
  box(light,-36,410,72,5); box(marble,-30,387,60,23);
  box(sand,-30,388,60,4); box(light,-34,384,68,5);
  inscriptionAtBase();
  function inscriptionAtBase() {
    const label='ALMA MATER';
    [...label].forEach((c,i)=>{if(c!==' ')place(-19+i*4,399,()=>line(masonry,1.4,glyphs[c]),0.4);});
  }
  box(teal,-29,379,58,6); box(bronze,-25,345,50,34);
  for(const x of [-24,24]){
    oval(patina,x,344,3.2);box(teal,x-1.5,346,3,31);
  }
  line(teal,2.4,'M-20 351 -33 307');
  path(bronze,'M-35 308L-36 301 -31 306 -32 310Z');
  path(teal,'M-24 378Q-19 363 -17 353L-10 343 -13 334Q-27 337 -30 318L-26 317L-20 324 -8 320 -4 319 -4 314H4V319L11 322 20 326 29 317 32 320Q25 341 13 334L10 344 18 354 21 378Z');
  path(patina,'M-27 317L-28 312 -24 315 -25 320ZM27 319L28 314 35 311 32 318Z');
  oval(teal,0,310,7,8);oval(patina,0,311,4.4,5.8);
  path(bronze,'M0 306Q6 306 5 312L1 317 2 313 -1 312Z');
  path(patina,'M-21 325L-7 321 2 329 11 322 20 326 12 325 2 340 -8 325 -14 333Z');
  path(bronze,'M-9 330L5 340 10 328 9 344 -9 344Z');
  path(patina,'M-21 375L-14 350 -5 343 11 346 16 355 18 375 11 354 12 377 3 373 2 351 -3 376 -6 350 -15 377Z');
  path(teal,'M-9 378L-5 355 -1 373 2 376 6 350 10 378Z');
  box(sand,-11,343,22,2);
}));


function student(x,y,facing,shirt,skin,hair,reading=false) {
  place(x,y,()=>{
    oval('#c4a17e',7,0,19,1.6);
    if(hair) oval('#422e24',-3,-22,5,7);
    oval(skin,0,-23,4,4.7);
    path('#3a2a21','M-5 -21Q-6 -29 0 -28 4 -28 4 -24L0 -25 -3 -20Z');
    box(skin,-2,-21,4,5);
    path(shirt,'M-7 -2Q-9 -20 -2 -19 4 -19 4 -9L9 -6 4 -1Z');
    path(teal,reading?'M-7 -5Q-6 -2 9 -7L19 -2 23 -1H-4Z':'M-7 -6L1 -5 11 -13Q14 -14 15 -10L21 -1H17L12 -8 7 0H-5Z');
    path('#435856','M-5 -4L10 -5 24 -1 24 0H0Z');
    line(skin,2.7,'M-3 -14 1 -8 12 -11');
    if(reading) path(light,'M7 -12H17L20 -19H21L18 -10H6Z');
    box(light,20,-2,6,2);
  },facing,Math.abs(facing));
}
if(cfg.students) layer('students',()=>{
  const linen='#f8e2bd', rust='#b24b2d', peach='#e2a271', tan='#ac6741';
  student(351,408,1.03,bronze,peach,false,true);
  student(391,408,-0.9,rust,tan,true);
  student(561,377,0.83,rust,peach,false);
  student(590,377,-0.77,bronze,peach,true);
  student(641,400,-0.94,teal,tan,false,true);
  student(658,400,0.87,linen,peach,true);
  student(491,430,1.08,rust,peach,true);
  student(537,430,-1.04,patina,tan,false,true);
  student(859,425,1.08,linen,tan,true,true);
  student(908,425,-1.02,bronze,peach,false);
  student(923,382,0.88,teal,peach,false);
  student(955,382,-0.82,brick,tan,true);
  student(1114,402,-0.96,patina,tan,false,true);
  student(1234,428,-1.04,rust,peach,true);
});
add('</svg>');
const target = ext => fileURLToPath(new URL('columbia.'+ext,import.meta.url));
writeFileSync(target('svg'),rows.join('\n')+'\n');
if (process.argv.includes('--png')) {
  execFileSync('magick',['-background',sky,'-density','288',target('svg'),
    '-resize',cfg.width+'x','-alpha','off','-depth','8','-strip','PNG24:'+target('png')]);
}
