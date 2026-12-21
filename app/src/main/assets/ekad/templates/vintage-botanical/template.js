/* Vintage Botanical: an antique botanical plate. Olive branches engraved in ink,
   muted gold rules, a specimen label holding the names, aged paper. */
(function (E) {
  const f1 = E.f1;
  function oliveLeaf(l, w, side) {
    let h = '';
    for (let k = 1; k <= 5; k++) { const t = k / 6, y = -l * t, ew = w * Math.sin(Math.PI * t) * .8; h += `<path d="M${f1(side * .5)} ${f1(y)}L${f1(side * ew)} ${f1(y - l * .06)}"/>`; }
    return `<g class="vb-leaf"><path d="M0 0C${f1(-w)} ${f1(-l * .3)} ${f1(-w * .7)} ${f1(-l * .78)} 0 ${f1(-l)}C${f1(w * .7)} ${f1(-l * .78)} ${f1(w)} ${f1(-l * .3)} 0 0Z" class="vb-lfo"/><path d="M0 0V${f1(-l * .92)}" class="vb-mid"/><g class="vb-hatch">${h}</g></g>`;
  }
  /* Branch from (x,y) growing at angle a; returns stem + leaves + fruit. */
  function branch(x0, y0, pts, seed, fruit) {
    const r = E.rng(seed), d = E.curve([[x0, y0]].concat(pts)); let leaves = '', fr = '';
    const all = [[x0, y0]].concat(pts);
    for (let i = 1; i < all.length; i++) {
      const [ax, ay] = all[i - 1], [bx, by] = all[i], a = Math.atan2(by - ay, bx - ax) * 180 / Math.PI;
      for (let j = 0; j < 2; j++) {
        const t = .3 + j * .45, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, l = 34 - i * 2.5 + r() * 6;
        [-1, 1].forEach(sd => { leaves += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a + 90 + sd * (55 + r() * 15))})">${oliveLeaf(l, l * .2, sd)}</g>`; });
      }
      if (fruit && i % 2 === 0) fr += `<g transform="translate(${f1(ax + 6)} ${f1(ay + 10)})"><g class="vb-olive"><path d="M0 -6V0" class="vb-mid"/><ellipse cy="5" rx="4.2" ry="5.6"/><path d="M-1.6 3.4Q-.6 2.4 .6 3" class="vb-shine"/></g></g>`;
    }
    const tip = all[all.length - 1], a = Math.atan2(tip[1] - all[all.length - 2][1], tip[0] - all[all.length - 2][0]) * 180 / Math.PI;
    leaves += `<g transform="translate(${f1(tip[0])} ${f1(tip[1])}) rotate(${f1(a + 90)})">${oliveLeaf(22, 5, 1)}</g>`;
    return `<path d="${d}" class="vb-stem"/>` + leaves + fr;
  }
  function plate() {
    return `<g class="vb-pl">` + branch(195, 330, [[160, 300], [120, 260], [92, 210], [78, 160], [84, 112]], 3, true) +
      branch(195, 330, [[230, 300], [270, 262], [300, 214], [312, 166], [304, 118]], 8, true) +
      branch(195, 330, [[192, 290], [188, 240], [194, 190], [204, 150]], 12, false) +
      `<path d="M182 336C188 330 202 330 208 336M186 342C192 338 198 338 204 342" class="vb-stem"/></g>`;
  }
  const rule = `<path d="M10 6H150M10 10H150" /><rect x="74" y="2" width="12" height="12" transform="rotate(45 80 8)" class="vb-gf"/>`;
  E.register({
    id: 'vintage-botanical', name: ['Vintage Botanical', 'Botanikal Antik'], collection: 'A', cats: ['botanical'],
    desc: ['An antique botanical plate: olive branches engraved in ink, muted gold rules and aged cream paper.', 'Plat botanikal antik: ranting zaitun berukir dakwat, garis emas pudar dan kertas krim lama.'],
    anim: ['The ink engraving draws itself stroke by stroke, then the label is typeset', 'Ukiran dakwat terlukis garis demi garis, kemudian label dicetak'],
    themeColor: '#ece0c4', pageBg: '#d9ccb0', open: 'page', openDur: 1400,
    palettes: [
      { id: 'olive', name: ['Olive ink', 'Dakwat zaitun'], sw: ['#efe5cc', '#6f7446', '#a88c52'], vars: { '--bg': '#efe5cc', '--ink': '#3f3a26', '--soft': '#6b6248', '--accent': '#9c8247', '--line': 'rgba(120,100,55,.4)', '--leaf': '#5f6a3a', '--leaf-f': 'rgba(130,140,80,.18)', '--fruit': '#4b5230', '--paper2': '#e3d4b0', '--btn-bg': '#5f6a3a' } },
      { id: 'sepia', name: ['Sepia ink', 'Dakwat sepia'], sw: ['#f0e4cd', '#7a5434', '#ad8a55'], vars: { '--bg': '#f0e4cd', '--ink': '#4a3322', '--soft': '#755d45', '--accent': '#a5814a', '--line': 'rgba(122,84,52,.38)', '--leaf': '#6e4b2f', '--leaf-f': 'rgba(150,110,70,.16)', '--fruit': '#5b3b24', '--paper2': '#e4d0ad', '--btn-bg': '#7a5434' } },
      { id: 'slate', name: ['Grey sage', 'Sage kelabu'], sw: ['#ecebe2', '#5b6b62', '#9b8a5e'], vars: { '--bg': '#ecebe2', '--ink': '#2f3934', '--soft': '#5a625c', '--accent': '#94845a', '--line': 'rgba(80,95,88,.38)', '--leaf': '#4f6157', '--leaf-f': 'rgba(110,135,120,.16)', '--fruit': '#3d4c44', '--paper2': '#dcdcd0', '--btn-bg': '#4f6157' } }
    ],
    fonts: [
      { id: 'fell', name: 'IM Fell · Baskerville', script: E.FONT.fell, display: E.FONT.fell, body: E.FONT.baskerville, scale: .92 },
      { id: 'pinyon', name: 'Pinyon Script · Baskerville', script: E.FONT.pinyon, display: E.FONT.baskerville, body: E.FONT.baskerville, scale: .9 },
      { id: 'playfair', name: 'Playfair · Lora', script: E.FONT.playfair, display: E.FONT.playfair, body: E.FONT.lora, scale: .92 }
    ],
    decor: [{ id: 'plate', name: ['Olive engraving', 'Ukiran zaitun'], on: true }, { id: 'aged', name: ['Aged paper marks', 'Kesan kertas lama'], on: true }],
    cover(c) {
      return `<div class="ab vb-paper"></div><div class="ab vb-age"></div><div class="vb-cv">
        <p class="vb-sc">${c.L('No.', 'No.')} ${c.date ? c.esc(c.date.roman) : 'I'}</p>
        <svg class="vb-cv-art" viewBox="40 90 310 260">${plate()}</svg>
        <div class="vb-tag"><p class="vb-sc">${c.e.title}</p><p class="vb-cv-n">${c.e.b} &amp; ${c.e.g}</p><p class="vb-sc sm">${c.L('To our honoured guests', 'Kepada tetamu yang dihormati')}</p></div></div>`;
    },
    hero(c) {
      const d = c.date;
      return `<div class="ab vb-paper"></div><div class="ab vb-age"></div>
        <svg class="ab vb-frame" viewBox="0 0 390 760" preserveAspectRatio="none"><rect x="18" y="18" width="354" height="724" vector-effect="non-scaling-stroke"/><rect x="25" y="25" width="340" height="710" class="thin" vector-effect="non-scaling-stroke"/></svg>
        ${['tl', 'tr', 'bl', 'br'].map(k => `<i class="ab vb-sq ${k}"></i>`).join('')}
        <div class="vb-in">
          <p class="vb-sc vb-top">${c.e.title} <span>·</span> ${d ? c.esc(d.roman) : ''}</p>
          <svg class="vb-art" viewBox="40 90 310 260">${plate()}</svg>
          <div class="vb-label">
            <p class="vb-sc sm vb-l1">${c.L('Together with their families', 'Dengan rahmat Ilahi')}</p>
            <h1 class="vb-names"><span class="vb-n" data-fit>${c.e.b}</span><span class="vb-amp">&amp;</span><span class="vb-n" data-fit>${c.e.g}</span></h1>
            <svg class="vb-rule" viewBox="0 0 160 16">${rule}</svg>
            <p class="vb-date">${d ? `${c.esc(d.wd)}, ${c.esc(d.d)} ${c.esc(d.m)} ${c.esc(d.y)}` : c.esc(c.s.placeDate)}</p>
            ${c.time ? `<p class="vb-time">${c.e.time}</p>` : ''}${c.d.venue ? `<p class="vb-venue">${c.e.venue}</p>` : ''}
          </div>
        </div>`;
    },
    body(c) {
      const div = `<svg class="vb-div" data-r viewBox="0 0 160 16" aria-hidden="true">${rule}</svg>`;
      return `<div class="ab vb-paper"></div>` + c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('vb-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.vb-paper', fx: 'fade', at: 0, d: 800 },
      { s: '.vb-frame rect', fx: 'draw', at: 200, d: 2000, e: 'io' },
      { s: '.vb-sq', fx: 'zoom', from: .2, at: 1400, d: 600, st: 100 },
      { s: '.vb-top', fx: 'letters', at: 600, d: 500, lst: 30 },
      { s: '.vb-art .vb-stem', fx: 'draw', at: 700, d: 1600, st: 120 },
      { s: '.vb-art .vb-lfo', fx: 'draw', at: 1100, d: 900, st: 35 },
      { s: '.vb-art .vb-mid', fx: 'draw', at: 1500, d: 600, st: 20 },
      { s: '.vb-art .vb-hatch', fx: 'draw', at: 2000, d: 700, st: 20 },
      { s: '.vb-art .vb-olive', fx: 'zoom', from: .3, at: 2700, d: 700, st: 120 },
      { s: '.vb-label', fx: 'wipeDown', at: 2200, d: 1200, e: 'io' },
      { s: '.vb-l1', fx: 'fade', at: 2900, d: 700 },
      { s: '.vb-n', fx: 'letters', at: 3100, d: 600, lst: 40, st: 700 },
      { s: '.vb-amp', fx: 'fade', at: 3600, d: 700 },
      { s: '.vb-rule', fx: 'draw', at: 4300, d: 800 },
      { s: '.vb-date,.vb-time,.vb-venue', fx: 'fade', at: 4500, d: 900, st: 150 },
      { s: '.vb-age', fx: 'fade', at: 4000, d: 2000 }
    ],
    reveal: { fx: 'fade', d: 1200 }
  });
})(window.NMEkad);
