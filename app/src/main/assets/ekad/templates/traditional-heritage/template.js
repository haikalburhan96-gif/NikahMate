/* Traditional Malay Heritage: a timber Malay house on stilts in a framed scene,
   batik flowers in the corners, earthy browns, cream and forest green. The house is built piece by piece. */
(function (E) {
  const f1 = E.f1;
  function house() {
    let stilts = '', planks = '', thatch = '';
    for (let x = 66; x <= 230; x += 20.5) stilts += `<rect x="${f1(x)}" y="150" width="5" height="52" rx="1" class="th-w2"/>`;
    for (let x = 70; x < 234; x += 6) planks += `<path d="M${x} 101V146"/>`;
    for (let i = 1; i < 9; i++) { const y = 34 + i * 8.4, dx = (y - 30) * 1.6; thatch += `<path d="M${f1(150 - dx)} ${f1(y)}L${f1(150 + dx)} ${f1(y)}"/>`; }
    const win = x => `<g transform="translate(${x} 0)"><rect x="0" y="110" width="24" height="30" class="th-win"/><path d="M12 110V140M2 116H10M14 116H22M2 122H10M14 122H22M2 128H10M14 128H22M2 134H10M14 134H22" class="th-thin"/><rect x="-1" y="103" width="26" height="5" class="th-w1"/>${[3, 8, 13, 18].map(k => `<circle cx="${k + 1.5}" cy="105.5" r="1" class="th-hole"/>`).join('')}</g>`;
    return `<g class="th-house">
      <g class="th-stilts">${stilts}</g>
      <g class="th-stair"><path d="M126 202L136 150M164 202L154 150" class="th-rail"/>${[160, 170, 180, 190].map(y => `<path d="M${f1(126 + (202 - y) * .19 + 1)} ${y}H${f1(164 - (202 - y) * .19 - 1)}" class="th-rail"/>`).join('')}</g>
      <g class="th-body"><rect x="58" y="146" width="184" height="7" rx="1" class="th-w1"/><rect x="66" y="100" width="168" height="46" class="th-w2"/><g class="th-thin">${planks}</g>${win(80)}${win(196)}<rect x="138" y="104" width="24" height="42" class="th-door"/><path d="M150 104V146" class="th-thin"/>${win(108).replace('translate(108 0)', 'translate(108 0)')}${win(168)}</g>
      <g class="th-roof"><path d="M36 106L150 30 264 106Z" class="th-r"/><g class="th-thatch">${thatch}</g><path d="M112 98L150 52 188 98Z" class="th-gable"/><g class="th-rays">${[-30, -18, -6, 6, 18, 30].map(a => `<path d="M150 98L${f1(150 + Math.sin(a * Math.PI / 180) * 44)} ${f1(98 - Math.cos(a * Math.PI / 180) * 44)}"/>`).join('')}</g><path d="M150 30L132 12M150 30L168 12" class="th-cross"/><path d="M36 106L28 110M264 106L272 110" class="th-cross"/></g>
    </g>`;
  }
  function scene(u) {
    const banana = (x, s, flip) => `<g transform="translate(${x} 202) scale(${flip ? -s : s} ${s})"><g class="th-plant" data-o="b"><path d="M0 0C1-20 0-40 2-56" class="th-trunk"/>${[[-60, 42], [-25, 48], [20, 46], [55, 40], [-90, 34]].map(([a, l]) => `<g transform="translate(2 -54) rotate(${a})"><path d="M0 0C-9-${l * .3} -8-${l * .8} 0-${l}C8-${l * .8} 9-${l * .3} 0 0Z" class="th-bl"/><path d="M0 0V-${l}" class="th-blv"/></g>`).join('')}</g></g>`;
    return `<svg class="th-scene" viewBox="0 0 300 220"><defs><clipPath id="${u}cl"><path d="M0 220V70C0 30 60 0 150 0S300 30 300 70V220Z"/></clipPath><linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="th-s1"/><stop offset="1" class="th-s2"/></linearGradient></defs>
      <g clip-path="url(#${u}cl)"><rect width="300" height="220" fill="url(#${u}sky)"/><circle cx="232" cy="62" r="20" class="th-sun"/>
      <path d="M0 160C40 132 80 140 120 150S200 128 240 140 290 150 300 146V220H0Z" class="th-hill2 th-hills"/>
      <path d="M0 184C50 170 90 176 150 180S250 168 300 176V220H0Z" class="th-hill th-hills"/>
      ${banana(30, .95)}${banana(276, .8, true)}${house()}
      <path d="M0 202H300V220H0Z" class="th-ground"/><path d="M0 202H300" class="th-thin"/></g>
      <path d="M0 220V70C0 30 60 0 150 0S300 30 300 70V220Z" class="th-panel"/></svg>`;
  }
  /* Batik bunga raya with canting dots. */
  function batik(s) {
    const pet = 'M0 0C-12-6-16-24-6-34C-2-38 4-38 7-33C15-22 11-6 0 0Z';
    let dots = ''; for (let i = 0; i < 5; i++) for (let k = 0; k < 6; k++) { const a = (i * 72 + k * 7 - 18) * Math.PI / 180, rr = 40 + (k % 2) * 3; dots += `<circle cx="${f1(Math.sin(a) * rr)}" cy="${f1(-Math.cos(a) * rr)}" r="1.1"/>`; }
    return `<g transform="scale(${s})"><g class="th-batik">${E.ring(5, `<path d="${pet}" class="th-bp"/><path d="M0-4C-2-14-1-24 1-30M-4-12C-7-16-8-20-6-24M4-12C6-16 7-20 6-24" class="th-crack"/>`, 0)}<circle r="6" class="th-bc"/><path d="M0 0L6-22M6-22l3-2M6-22l-2-3" class="th-stamen"/><g class="th-dots">${dots}</g></g></g>`;
  }
  const corner = k => `<svg class="ab th-corner ${k}" viewBox="0 0 150 150"><path d="M8 140V40Q8 8 40 8H140" class="th-cline"/><path d="M16 140V44Q16 16 44 16H140" class="th-cline thin"/>${[30, 50, 70, 90, 110, 130].map(v => `<circle cx="${v}" cy="24" r="1.4" class="th-cdot"/><circle cx="24" cy="${v}" r="1.4" class="th-cdot"/>`).join('')}<g transform="translate(46 46) rotate(20)">${batik(.62)}</g><g transform="translate(92 30) rotate(-30)"><path d="M0 0C-6-8-6-18 0-24C6-18 6-8 0 0Z" class="th-leafb"/></g><g transform="translate(30 92) rotate(-150)"><path d="M0 0C-6-8-6-18 0-24C6-18 6-8 0 0Z" class="th-leafb"/></g></svg>`;
  E.register({
    id: 'traditional-heritage', name: ['Traditional Malay Heritage', 'Warisan Tradisional Melayu'], collection: 'B', cats: ['malay'],
    desc: ['A timber Malay house on stilts, batik bunga raya and earthy browns with forest green.', 'Rumah kayu Melayu bertiang, batik bunga raya dan warna tanah dengan hijau hutan.'],
    anim: ['The kampung house is built piece by piece while batik flowers bloom', 'Rumah kampung dibina sedikit demi sedikit sambil batik berkembang'],
    themeColor: '#f1e6d0', pageBg: '#e2d3b6', open: 'slide', openDur: 1300,
    palettes: [
      { id: 'earth', name: ['Earth & forest', 'Tanah & hutan'], sw: ['#f3ead8', '#7b4a2a', '#2f4a35'], vars: { '--bg': '#f3ead8', '--ink': '#45291a', '--soft': '#72594a', '--accent': '#a8632f', '--line': 'rgba(123,74,42,.35)', '--w1': '#6b3f22', '--w2': '#9a6239', '--roof': '#57351f', '--gable': '#c28a52', '--g1': '#2f4a35', '--g2': '#5e7a55', '--sky1': '#e9dcbc', '--sky2': '#f6eedb', '--sun': '#e6b779', '--bat': '#a8632f', '--bat2': '#e4c08f', '--btn-bg': '#7b4a2a' } },
      { id: 'indigo', name: ['Indigo batik', 'Batik indigo'], sw: ['#f2eee4', '#2f3f68', '#a8632f'], vars: { '--bg': '#f2eee4', '--ink': '#2b2f45', '--soft': '#5d5f70', '--accent': '#2f3f68', '--line': 'rgba(47,63,104,.32)', '--w1': '#5c3a24', '--w2': '#8d5d3a', '--roof': '#4d3220', '--gable': '#c59563', '--g1': '#2f4a3f', '--g2': '#5d7a6a', '--sky1': '#dfe3e6', '--sky2': '#f4f2ea', '--sun': '#e3b47f', '--bat': '#2f3f68', '--bat2': '#c9a36e', '--btn-bg': '#2f3f68' } },
      { id: 'clay', name: ['Terracotta', 'Terakota'], sw: ['#f6ebdf', '#b2582f', '#3d5a40'], vars: { '--bg': '#f6ebdf', '--ink': '#4a2618', '--soft': '#7b5848', '--accent': '#b2582f', '--line': 'rgba(178,88,47,.32)', '--w1': '#6b3a20', '--w2': '#a5643a', '--roof': '#6a3320', '--gable': '#d49a62', '--g1': '#3d5a40', '--g2': '#6f8a62', '--sky1': '#f2d6b8', '--sky2': '#fbf0e2', '--sun': '#eaa16d', '--bat': '#b2582f', '--bat2': '#efc79a', '--btn-bg': '#b2582f' } }
    ],
    fonts: [
      { id: 'marcellus', name: 'Marcellus · Lora', script: E.FONT.marcellus, display: E.FONT.marcellus, body: E.FONT.lora, scale: .94 },
      { id: 'cinzel', name: 'Cinzel · Lora', script: E.FONT.cinzel, display: E.FONT.cinzel, body: E.FONT.lora, scale: .9 },
      { id: 'playfair', name: 'Playfair · Lora', script: E.FONT.playfair, display: E.FONT.playfair, body: E.FONT.lora, scale: .94 }
    ],
    decor: [{ id: 'batik', name: ['Batik corners', 'Bucu batik'], on: true }, { id: 'pattern', name: ['Batik background', 'Latar batik'], on: true }],
    cover(c) {
      return `<div class="ab th-cloth"></div><div class="th-cv"><svg viewBox="-60 -60 120 120" class="th-cv-b">${batik(1)}</svg><p class="th-kick">${c.e.title}</p><p class="th-cv-n">${c.e.b}<i>&amp;</i>${c.e.g}</p><p class="th-cv-d">${c.date ? c.esc(c.date.full) : ''}</p></div>`;
    },
    hero(c) {
      const d = c.date;
      return `<div class="ab th-bg"></div>${['tl', 'tr', 'bl', 'br'].map(corner).join('')}
        <div class="th-in">
          ${scene(c.uid)}
          <p class="th-kick">${c.e.title}</p>
          <h1 class="th-names"><span class="th-n" data-fit>${c.e.b}</span><span class="th-amp">&amp;</span><span class="th-n" data-fit>${c.e.g}</span></h1>
          <div class="th-date">${d ? `<span>${c.esc(d.wd)}</span><b>${c.esc(d.d)}</b><span>${c.esc(d.m)} ${c.esc(d.y)}</span>` : `<span>${c.esc(c.s.placeDate)}</span>`}</div>
          ${c.time ? `<p class="th-time">${c.e.time}</p>` : ''}${c.d.venue ? `<p class="th-venue">${c.e.venue}</p>` : ''}
        </div>`;
    },
    body(c) {
      const div = `<svg class="th-div" data-r viewBox="-90 -14 180 28" aria-hidden="true"><path d="M-86 0H-20M20 0H86" class="th-cline"/>${[-76, -64, -52, -40, 40, 52, 64, 76].map(x => `<circle cx="${x}" cy="5" r="1.2" class="th-cdot"/>`).join('')}${batik(.26)}</svg>`;
      return `<div class="ab th-bg"></div>` + c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('th-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.th-bg', fx: 'fade', at: 0, d: 700 },
      { s: '.th-scene', fx: 'iris', at: 100, d: 1500, r: '90%', c: '50% 100%', e: 'io' },
      { s: '.th-sun', fx: 'rise', y: 30, at: 500, d: 1500 },
      { s: '.th-hills', fx: 'rise', y: 30, at: 500, d: 1200, st: 150 },
      { s: '.th-stilts rect', fx: 'grow', o: 'b', at: 900, d: 500, st: 60 },
      { s: '.th-body', fx: 'rise', y: 14, at: 1400, d: 900 },
      { s: '.th-stair', fx: 'draw', at: 1500, d: 900 },
      { s: '.th-roof', fx: 'drop', y: 40, at: 1900, d: 1000, e: 'out' },
      { s: '.th-rays', fx: 'draw', at: 2500, d: 900 },
      { s: '.th-plant', fx: 'grow', o: 'b', at: 1300, d: 1300, st: 200 },
      { s: '.th-corner .th-cline', fx: 'draw', at: 600, d: 1500 },
      { s: '.th-corner .th-batik', fx: 'bloom', at: 1700, d: 1200, st: 120 },
      { s: '.th-corner .th-cdot', fx: 'pop', at: 1500, d: 300, st: 12 },
      { s: '.th-kick', fx: 'track', at: 2600, d: 1200 },
      { s: '.th-n', fx: 'rise', at: 2900, d: 1000, st: 450 },
      { s: '.th-amp', fx: 'fade', at: 3200, d: 800 },
      { s: '.th-date>*', fx: 'rise', at: 3700, d: 800, st: 120 },
      { s: '.th-time,.th-venue', fx: 'fade', at: 4100, d: 800, st: 150 }
    ],
    reveal: { fx: 'rise', d: 900 }
  });
})(window.NMEkad);
