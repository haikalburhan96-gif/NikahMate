/* Kampung Nostalgia: a watercolour sunset over a kampung. Wooden house on stilts,
   coconut palms, padi fields and hibiscus; clouds drift and the palms sway. */
(function (E) {
  const f1 = E.f1;
  function palm(x, y, h, lean, seed, scale) {
    const r = E.rng(seed), tx = x + lean, ty = y - h;
    let fronds = '';
    for (let i = 0; i < 9; i++) {
      const a = -170 + i * 20 + r() * 10, rad = a * Math.PI / 180, L = 44 + r() * 14, ex = Math.cos(rad) * L, ey = Math.sin(rad) * L * .7 + 14 + Math.abs(Math.cos(rad)) * 16;
      const mx = ex * .5, my = Math.sin(rad) * L * .55 - 6;
      let leaflets = ''; for (let k = 1; k < 8; k++) { const t = k / 8, px = 2 * (1 - t) * t * mx + t * t * ex, py = 2 * (1 - t) * t * my + t * t * ey; leaflets += `<path d="M${f1(px)} ${f1(py)}l${f1(-3 - 6 * (1 - t))} ${f1(7 + 6 * (1 - t))}M${f1(px)} ${f1(py)}l${f1(3 + 6 * (1 - t))} ${f1(7 + 6 * (1 - t))}"/>`; }
      fronds += `<path d="M0 0Q${f1(mx)} ${f1(my)} ${f1(ex)} ${f1(ey)}" class="kn-rib"/><g class="kn-leaflet">${leaflets}</g>`;
    }
    return `<g class="kn-palm" data-o="b"><path d="M${x - 5 * scale} ${y}Q${f1(x + lean * .2)} ${f1(y - h * .5)} ${f1(tx - 2)} ${f1(ty)}L${f1(tx + 2)} ${f1(ty)}Q${f1(x + lean * .2 + 6 * scale)} ${f1(y - h * .5)} ${x + 5 * scale} ${y}Z" class="kn-trunk"/>
      <g transform="translate(${f1(tx)} ${f1(ty)}) scale(${scale})"><g class="kn-crown">${fronds}<circle cx="-3" cy="4" r="3.4" class="kn-nut"/><circle cx="3" cy="5" r="3.4" class="kn-nut"/></g></g></g>`;
  }
  function house() {
    let st = ''; for (let x = 82; x <= 186; x += 13) st += `<rect x="${x}" y="356" width="3.6" height="30" class="kn-wd2"/>`;
    return `<g class="kn-house">${st}
      <rect x="76" y="352" width="118" height="5" class="kn-wd2"/>
      <rect x="82" y="322" width="106" height="31" class="kn-wd"/>
      ${[92, 118, 160].map(x => `<rect x="${x}" y="329" width="14" height="16" class="kn-win"/>`).join('')}<rect x="139" y="327" width="13" height="26" class="kn-door"/>
      <path d="M64 326L135 286 206 326Z" class="kn-roof"/><path d="M135 286L124 276M135 286L146 276" class="kn-cross"/>
      <path d="M118 322L135 300 152 322Z" class="kn-gable"/>
      <path d="M140 386L146 356M152 386L148 356" class="kn-stair"/></g>`;
  }
  function hibiscus(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><g class="kn-hib">${E.ring(5, '<path d="M0 0C-9-4-12-15-6-21C-2-24 3-23 6-20C12-14 9-4 0 0Z" class="kn-hibp"/>', 0)}<path d="M0 0L7-15" class="kn-stam"/><circle cx="7" cy="-15" r="1.6" class="kn-stamd"/></g></g>`; }
  function bush(x, y, seed, flip) {
    const r = E.rng(seed); let lf = '', fl = '';
    for (let i = 0; i < 16; i++) { const a = r() * Math.PI, d = 10 + r() * 34; lf += `<g transform="translate(${f1(x + Math.cos(a) * d * (flip ? -1 : 1))} ${f1(y - Math.sin(a) * d * .7)}) rotate(${f1(r() * 360)})"><path d="${E.leaf(16 + r() * 6, 6)}" class="kn-bl"/></g>`; }
    for (let i = 0; i < 4; i++) { const a = .3 + r() * 2.5, d = 12 + r() * 24; fl += hibiscus(f1(x + Math.cos(a) * d * (flip ? -1 : 1)), f1(y - Math.sin(a) * d * .7 - 4), .7 + r() * .35); }
    return `<g class="kn-bush"><g class="kn-sway2">${lf}${fl}</g></g>`;
  }
  function scene(u) {
    const cloud = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="kn-cloud c${k}"><ellipse cx="0" cy="0" rx="46" ry="13"/><ellipse cx="-16" cy="-8" rx="20" ry="13"/><ellipse cx="12" cy="-12" rx="24" ry="16"/><ellipse cx="34" cy="-3" rx="16" ry="10"/></g></g>`;
    return `<svg class="ab kn-scene" viewBox="0 0 390 470" preserveAspectRatio="xMidYMax slice"><defs>
        <linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="kn-s1"/><stop offset=".45" class="kn-s2"/><stop offset=".75" class="kn-s3"/><stop offset="1" class="kn-s4"/></linearGradient>
        <radialGradient id="${u}sun"><stop offset="0" stop-color="#fff6d8"/><stop offset=".35" class="kn-sun1"/><stop offset="1" class="kn-sun2" stop-opacity="0"/></radialGradient>
        <filter id="${u}soft"><feGaussianBlur stdDeviation="2.4"/></filter></defs>
      <rect width="390" height="470" fill="url(#${u}sky)" class="kn-sky"/>
      <g class="kn-sunw"><circle cx="262" cy="318" r="130" fill="url(#${u}sun)" class="kn-glow"/><circle cx="262" cy="318" r="34" class="kn-sun"/></g>
      <g filter="url(#${u}soft)" class="kn-clouds">${cloud(80, 110, 1.2, 1)}${cloud(300, 70, .9, 2)}${cloud(220, 190, .8, 1)}${cloud(40, 230, .7, 2)}</g>
      <g class="kn-birds"><path d="M120 150q6-6 12 0q6-6 12 0M160 132q4-4 8 0q4-4 8 0M300 150q5-5 10 0q5-5 10 0"/></g>
      <path d="M0 330C60 300 110 316 170 300S290 290 390 312V470H0Z" class="kn-h1 kn-hill"/>
      <path d="M0 352C80 330 160 344 240 334S340 336 390 346V470H0Z" class="kn-h2 kn-hill"/>
      <g class="kn-padi"><path d="M0 378C120 366 270 366 390 376V470H0Z" class="kn-field"/>${[388, 398, 410, 424, 440].map((y, i) => `<path d="M0 ${y}C130 ${y - 8 + i} 260 ${y - 8 + i} 390 ${y}" class="kn-row"/>`).join('')}</g>
      ${house()}
      ${palm(46, 420, 190, 22, 3, 1.15)}${palm(232, 392, 140, -18, 5, .9)}${palm(338, 430, 210, -26, 9, 1.2)}
      ${bush(30, 456, 4, false)}${bush(360, 462, 8, true)}
      <path d="M0 470V446C30 452 50 440 80 448S130 444 160 452 220 442 250 450 310 446 340 452 380 444 390 448V470Z" class="kn-tear"/></svg>`;
  }
  E.register({
    id: 'kampung-nostalgia', name: ['Kampung Nostalgia', 'Nostalgia Kampung'], collection: 'D', cats: ['malay', 'romantic'],
    desc: ['A watercolour sunset over the kampung: wooden house, coconut palms, padi fields and hibiscus.', 'Senja cat air di kampung: rumah kayu, pohon kelapa, sawah padi dan bunga raya.'],
    anim: ['The sunset scene paints in layer by layer, clouds drift and palms sway', 'Pemandangan senja terlukis lapisan demi lapisan, awan berarak dan kelapa melambai'],
    themeColor: '#f6c79c', pageBg: '#e9d6bd', open: 'page', openDur: 1400,
    palettes: [
      { id: 'sunset', name: ['Golden sunset', 'Senja keemasan'], sw: ['#f7b78f', '#c98aa6', '#5e7a4a'], vars: { '--bg': '#fbf3e6', '--ink': '#4b3026', '--soft': '#7d6253', '--accent': '#c4703f', '--line': 'rgba(196,112,63,.35)', '--s1': '#a993c4', '--s2': '#f0a3a0', '--s3': '#f8c28a', '--s4': '#fde2ae', '--sun': '#fff0c6', '--sun1': '#ffd48a', '--h1': '#b08aa6', '--h2': '#8c6e8e', '--field': '#8e9a4e', '--row': '#c2b35c', '--palm': '#3f4a2e', '--trunk': '#5b4632', '--wood': '#7a4a2c', '--wood2': '#5c361f', '--roof': '#4a2a1a', '--gable': '#a8683c', '--win': '#ffd98a', '--bush': '#4f6b3a', '--hib': '#d6383f', '--btn-bg': '#c4703f' } },
      { id: 'dawn', name: ['Pink dawn', 'Fajar merah jambu'], sw: ['#f6c3c8', '#a7b6d8', '#6f8a5a'], vars: { '--bg': '#fbf5f1', '--ink': '#41314a', '--soft': '#736379', '--accent': '#c0707f', '--line': 'rgba(192,112,127,.35)', '--s1': '#9fb2d8', '--s2': '#d8b4d6', '--s3': '#f6c3c8', '--s4': '#fde5d8', '--sun': '#fff7ee', '--sun1': '#ffd7d0', '--h1': '#9e93b8', '--h2': '#7d7299', '--field': '#7f9a5c', '--row': '#b8c27a', '--palm': '#3d4c37', '--trunk': '#5a4a3c', '--wood': '#7a5038', '--wood2': '#5a3a28', '--roof': '#4b3026', '--gable': '#a8745a', '--win': '#ffe2a8', '--bush': '#4f6b44', '--hib': '#d94a68', '--btn-bg': '#a8607a' } },
      { id: 'dusk', name: ['Purple dusk', 'Senja ungu'], sw: ['#6f5b8f', '#e48a6a', '#3e5236'], vars: { '--bg': '#f7f0e8', '--ink': '#3a2c40', '--soft': '#6c5e70', '--accent': '#b5603f', '--line': 'rgba(181,96,63,.35)', '--s1': '#5b4b7d', '--s2': '#a66a8f', '--s3': '#e48a6a', '--s4': '#f6c08a', '--sun': '#ffe9b8', '--sun1': '#ffb36e', '--h1': '#6e5a7c', '--h2': '#54465f', '--field': '#5d6c3a', '--row': '#9a8f4a', '--palm': '#2a3022', '--trunk': '#3f3127', '--wood': '#5e3a24', '--wood2': '#432817', '--roof': '#2f1c12', '--gable': '#8a5634', '--win': '#ffc86a', '--bush': '#34482b', '--hib': '#c8303a', '--btn-bg': '#b5603f' } }
    ],
    fonts: [
      { id: 'sacramento', name: 'Sacramento · Lora', script: E.FONT.sacramento, display: E.FONT.lora, body: E.FONT.lora, scale: 1.05 },
      { id: 'satisfy', name: 'Satisfy · Playfair', script: E.FONT.satisfy, display: E.FONT.playfair, body: E.FONT.playfair, scale: .9 },
      { id: 'allura', name: 'Allura · Cormorant', script: E.FONT.allura, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: 1.05 }
    ],
    decor: [{ id: 'motion', name: ['Moving clouds and palms', 'Awan dan kelapa bergerak'], on: true }, { id: 'flowers', name: ['Hibiscus bushes', 'Pokok bunga raya'], on: true }],
    cover(c) {
      return `<div class="ab kn-paperbg"></div><div class="kn-post"><div class="kn-stamp"><svg viewBox="0 0 390 470" preserveAspectRatio="xMidYMax slice">${scene(c.uid + 'c').replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg></div>
        <div class="kn-pm"><span>${c.date ? c.esc(c.date.dot) : ''}</span></div>
        <p class="kn-pk">${c.L('From the kampung, with love', 'Dari kampung, dengan kasih')}</p><p class="kn-pn">${c.e.b} &amp; ${c.e.g}</p><i class="kn-pl"></i><i class="kn-pl"></i><p class="kn-pt">${c.e.title}</p></div>`;
    },
    hero(c) {
      const d = c.date;
      return `<div class="ab kn-paperbg"></div><div class="kn-view">${scene(c.uid)}<div class="ab kn-grain"></div></div>
        <div class="kn-in">
          <p class="kn-k">${c.e.title}</p>
          <h1 class="kn-names"><span class="kn-n" data-fit>${c.e.b}</span><span class="kn-amp">&amp;</span><span class="kn-n" data-fit>${c.e.g}</span></h1>
          <p class="kn-date">${d ? `${c.esc(d.wd)}, ${c.esc(d.d)} ${c.esc(d.m)} ${c.esc(d.y)}` : c.esc(c.s.placeDate)}</p>
          ${(c.time || c.d.venue) ? `<p class="kn-time">${[c.e.time, c.e.venue].filter(Boolean).join(' · ')}</p>` : ''}
        </div>`;
    },
    body(c) {
      const div = `<svg class="kn-div" data-r viewBox="-60 -14 120 28" aria-hidden="true"><path d="M-56 4C-30-2-14 6 0 2S30-2 56 4" class="kn-dl"/>${hibiscus(0, 6, .5)}</svg>`;
      return `<div class="ab kn-paperbg"></div>` + c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('kn-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.kn-paperbg', fx: 'fade', at: 0, d: 600 },
      { s: '.kn-view', fx: 'wipeDown', at: 100, d: 1500, e: 'io' },
      { s: '.kn-sunw', fx: 'rise', y: 60, at: 500, d: 2400, e: 'out' },
      { s: '.kn-clouds', fx: 'fade', at: 900, d: 1800 },
      { s: '.kn-hill', fx: 'rise', y: 40, at: 700, d: 1400, st: 220, e: 'out' },
      { s: '.kn-padi', fx: 'rise', y: 30, at: 1100, d: 1200 },
      { s: '.kn-house', fx: 'rise', y: 24, at: 1500, d: 1200 },
      { s: '.kn-win', fx: 'fade', at: 2600, d: 900, st: 160 },
      { s: '.kn-palm', fx: 'grow', at: 1500, d: 1500, st: 260, e: 'out' },
      { s: '.kn-bush', fx: 'rise', at: 2000, d: 900, st: 150 },
      { s: '.kn-hib', fx: 'bloom', at: 2400, d: 900, st: 90, e: 'back' },
      { s: '.kn-birds', fx: 'left', x: 40, at: 2600, d: 2200 },
      { s: '.kn-k', fx: 'fade', at: 2400, d: 900 },
      { s: '.kn-n', fx: 'wipe', at: 2800, d: 1500, st: 700, e: 'io' },
      { s: '.kn-amp', fx: 'fade', at: 3300, d: 800 },
      { s: '.kn-date,.kn-time', fx: 'rise', at: 4300, d: 900, st: 160 }
    ],
    reveal: { fx: 'rise', d: 900 }
  });
})(window.NMEkad);
