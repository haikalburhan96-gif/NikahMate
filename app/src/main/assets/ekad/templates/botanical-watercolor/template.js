/* Botanical Watercolor: hand-painted jasmine and sage leaves on ivory canvas,
   a champagne-gold frame that draws itself, names written in calligraphy. */
(function (E) {
  const f1 = E.f1;
  const bez = (p, t) => { const u = 1 - t; return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0], u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]]; };
  const ang = (p, t) => { const a = bez(p, Math.max(0, t - .01)), b = bez(p, Math.min(1, t + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; };

  function jasmine(u, s, rot) {
    const pet = 'M0 0C-6.5-7-9.5-20-4.2-28.5C-1.3-32.8 4.6-31.6 5.6-25.8C6.9-17.6 3.6-6.8 0 0Z';
    return `<g transform="rotate(${rot || 0}) scale(${s})"><g class="bw-flw">` +
      `<g opacity=".55" transform="translate(1.6 2.2)">${E.ring(5, `<path d="${pet}" class="bw-shd"/>`, 0)}</g>` +
      E.ring(5, `<path d="${pet}" fill="url(#${u}pet)" class="bw-pet"/><path d="M0-3C.6-10 1-17 .4-23" class="bw-vein"/>`, 0) +
      `<circle r="3.6" class="bw-eye"/><circle r="1.6" class="bw-eye2"/></g></g>`;
  }
  function bud(u, s, rot) { return `<g transform="rotate(${rot}) scale(${s})"><g class="bw-bud"><path d="M0 0C-1.5-6-4.5-12-3.6-19C-2.9-24 2.9-24 3.6-19C4.5-12 1.5-6 0 0Z" fill="url(#${u}bud)" class="bw-pet"/><path d="M0 2V-4" class="bw-stem" stroke-width="1.2"/></g></g>`; }
  function leaf(u, l, w, k) { return `<path d="${E.leaf(l, w, w * .25)}" fill="url(#${u}lf${k})" class="bw-lf"/><path d="M0 0Q${f1(w * .15)} ${f1(-l * .5)} ${f1(w * .25)} ${f1(-l * .95)}" class="bw-lvein"/>`; }

  /* A painted branch: stem, leaves on both sides, jasmine flowers and buds. */
  function branch(u, p, seed, nLeaves, flowers, scale) {
    const r = E.rng(seed); let stems = '', leaves = '', fl = '';
    const d = `M${f1(p[0][0])} ${f1(p[0][1])}C${p[1].map(f1).join(' ')} ${p[2].map(f1).join(' ')} ${p[3].map(f1).join(' ')}`;
    stems += `<path d="${d}" class="bw-stem"/>`;
    for (let i = 0; i < nLeaves; i++) {
      const t = .12 + i * (.82 / nLeaves) + r() * .03, [x, y] = bez(p, t), a = ang(p, t), side = i % 2 ? 1 : -1;
      const l = (24 + r() * 16) * scale * (1 - t * .35), w = l * (.32 + r() * .08);
      leaves += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a + 90 + side * (48 + r() * 22))})"><g class="bw-leaf" data-o="b">${leaf(u, l, w, (i % 3) + 1)}</g></g>`;
    }
    flowers.forEach(([t, s, kind], i) => {
      const [x, y] = bez(p, t);
      if (kind === 'b') fl += `<g transform="translate(${f1(x)} ${f1(y)})">${bud(u, s * scale, ang(p, t) + 90 + (i % 2 ? 30 : -30))}</g>`;
      else fl += `<g transform="translate(${f1(x)} ${f1(y)})"><g class="bw-fl">${jasmine(u, s * scale * 1.25, r() * 70)}</g></g>`;
    });
    return { stems, leaves, fl };
  }
  function cluster(u, which) {
    const B = which === 'tl'
      ? [branch(u, [[-20, 70], [60, 40], [130, 46], [218, 12]], 3, 9, [[.38, .9], [.62, .72], [.86, .6], [1, .7, 'b']], 1),
        branch(u, [[-10, 30], [20, 110], [10, 170], [44, 250]], 5, 7, [[.45, .8], [.75, .62], [1, .7, 'b']], .95),
        branch(u, [[0, 52], [50, 90], [90, 130], [120, 120]], 9, 5, [[.7, .66], [1, .6, 'b']], .8)]
      : [branch(u, [[262, 210], [200, 238], [120, 232], [30, 270]], 4, 9, [[.35, .92], [.6, .74], [.82, .62], [1, .7, 'b']], 1),
        branch(u, [[262, 250], [240, 170], [252, 110], [222, 30]], 6, 7, [[.42, .82], [.72, .64], [1, .7, 'b']], .95),
        branch(u, [[262, 230], [210, 190], [170, 160], [140, 168]], 8, 5, [[.7, .66], [1, .6, 'b']], .8)];
    return `<g class="bw-sway ${which}">` + B.map(b => b.stems).join('') + B.map(b => b.leaves).join('') + B.map(b => b.fl).join('') + '</g>';
  }
  function defs(u) {
    return `<defs>
      <radialGradient id="${u}pet" cx=".5" cy=".85" r=".9"><stop offset="0" class="bw-s-pc"/><stop offset=".55" class="bw-s-pw"/><stop offset="1" class="bw-s-pe"/></radialGradient>
      <linearGradient id="${u}bud" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="bw-s-pw"/><stop offset="1" class="bw-s-tip"/></linearGradient>
      <linearGradient id="${u}lf1" x1="0" y1="1" x2=".3" y2="0"><stop offset="0" class="bw-s-l2"/><stop offset="1" class="bw-s-l1"/></linearGradient>
      <linearGradient id="${u}lf2" x1="0" y1="1" x2=".2" y2="0"><stop offset="0" class="bw-s-l1"/><stop offset="1" class="bw-s-l3"/></linearGradient>
      <linearGradient id="${u}lf3" x1="0" y1="1" x2=".4" y2="0"><stop offset="0" class="bw-s-l3"/><stop offset=".6" class="bw-s-l1"/><stop offset="1" class="bw-s-l2"/></linearGradient>
      <filter id="${u}wc" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9"/><feGaussianBlur stdDeviation="1.2"/></filter>
      <filter id="${u}soft"><feGaussianBlur stdDeviation="18"/></filter></defs>`;
  }
  const corner = `<path d="M6 70C6 30 30 6 70 6"/><path d="M16 84C14 40 40 14 84 16" class="thin"/><path d="M70 6c10 0 16 6 12 12-3 5-10 3-9-3"/><path d="M6 70c0 10 6 16 12 12 5-3 3-10-3-9"/><path d="M26 26c8 2 14 8 16 16-8-2-14-8-16-16z" class="fillg"/><circle cx="46" cy="46" r="2.2" class="fillg"/>`;
  function frame(u) {
    return `<svg class="ab bw-frame" viewBox="0 0 390 760" preserveAspectRatio="none"><rect x="16" y="16" width="358" height="728" rx="3" vector-effect="non-scaling-stroke"/><rect x="23" y="23" width="344" height="714" rx="2" class="thin" vector-effect="non-scaling-stroke"/></svg>` +
      ['tl', 'tr', 'bl', 'br'].map(k => `<svg class="ab bw-corner ${k}" viewBox="0 0 90 90">${corner}</svg>`).join('');
  }
  const sprig = u => `<svg class="bw-div" viewBox="0 0 180 34" aria-hidden="true"><path d="M8 20C50 20 70 12 90 17C110 12 130 20 172 20" class="bw-stem"/>${[[40, 18, -60], [58, 15, -120], [122, 15, -60], [140, 18, -120]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${leaf(u, 13, 4.5, 1)}</g>`).join('')}<g transform="translate(90 16)">${jasmine(u, .42, 12)}</g></svg>`;

  E.register({
    id: 'botanical-watercolor', name: ['Botanical Watercolor', 'Botanikal Cat Air'], collection: 'A', cats: ['botanical', 'romantic'],
    desc: ['Hand-painted jasmine and sage leaves on ivory canvas with a champagne-gold frame.', 'Bunga melur dan daun sage dilukis cat air di atas kanvas gading, berbingkai emas champagne.'],
    anim: ['Leaves paint themselves, jasmine blooms, names are written in calligraphy', 'Daun terlukis, melur berkembang, nama ditulis seperti kaligrafi'],
    themeColor: '#f7f1e6', pageBg: '#ece6da', open: 'lift', openDur: 1200,
    palettes: [
      { id: 'sage', name: ['Sage & champagne', 'Sage & champagne'], sw: ['#fbf7ef', '#9fb59a', '#c4a467'], vars: { '--bg': '#fbf7ef', '--ink': '#41543f', '--soft': '#6f6a5b', '--accent': '#b39257', '--line': 'rgba(179,146,87,.42)', '--l1': '#a9bfa1', '--l2': '#6f8b6b', '--l3': '#cbd8c2', '--pw': '#fffdf8', '--pe': '#e9eee2', '--pc': '#f6f1d9', '--tip': '#f1d9d4', '--w1': 'rgba(176,200,170,.55)', '--w2': 'rgba(241,215,200,.5)', '--btn-bg': '#6f8b6b' } },
      { id: 'blush', name: ['Blush & sage', 'Merah jambu & sage'], sw: ['#fcf6f2', '#e6b9b4', '#9fb59a'], vars: { '--bg': '#fcf6f2', '--ink': '#5d4a4a', '--soft': '#7b6a66', '--accent': '#b98b6e', '--line': 'rgba(185,139,110,.42)', '--l1': '#adbfa4', '--l2': '#7a9273', '--l3': '#d0dbc8', '--pw': '#fffafa', '--pe': '#f6e1df', '--pc': '#f7e3c9', '--tip': '#eab3b6', '--w1': 'rgba(239,196,196,.55)', '--w2': 'rgba(196,214,188,.45)', '--btn-bg': '#b98b6e' } },
      { id: 'eucalyptus', name: ['Eucalyptus', 'Eukaliptus'], sw: ['#f8f8f3', '#8fa9a3', '#b8a06a'], vars: { '--bg': '#f8f8f3', '--ink': '#38504c', '--soft': '#5f6b66', '--accent': '#ad9561', '--line': 'rgba(173,149,97,.42)', '--l1': '#9fb8b2', '--l2': '#5f7f78', '--l3': '#c7d8d2', '--pw': '#ffffff', '--pe': '#e4ece9', '--pc': '#f1efd5', '--tip': '#e7dccd', '--w1': 'rgba(160,190,184,.5)', '--w2': 'rgba(222,214,190,.45)', '--btn-bg': '#5f7f78' } }
    ],
    fonts: [
      { id: 'parisienne', name: 'Parisienne · Cormorant', script: E.FONT.parisienne, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: 1.05 },
      { id: 'pinyon', name: 'Pinyon Script · Cormorant', script: E.FONT.pinyon, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: 1.05 },
      { id: 'allura', name: 'Allura · Lora', script: E.FONT.allura, display: E.FONT.lora, body: E.FONT.lora, scale: .94 }
    ],
    decor: [{ id: 'flowers', name: ['Jasmine branches', 'Ranting melur'], on: true }, { id: 'frame', name: ['Gold frame', 'Bingkai emas'], on: true }, { id: 'wash', name: ['Watercolour wash', 'Calitan cat air'], on: true }],
    cover(c) {
      const u = c.uid + 'c';
      return `<div class="ab bw-paper"></div><svg class="ab bw-wash" viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice"><g filter="url(#${u}soft)"><ellipse cx="195" cy="360" rx="150" ry="140" class="w1"/><ellipse cx="250" cy="300" rx="90" ry="80" class="w2"/></g>${defs(u)}</svg>
        <div class="bw-cv">
          <p class="bw-kicker">${c.e.title}</p>
          <div class="bw-mono"><svg viewBox="0 0 200 200" class="bw-ring"><circle cx="100" cy="100" r="88"/><circle cx="100" cy="100" r="82" class="thin"/></svg>
            <svg viewBox="0 0 240 120" class="bw-cv-sprig">${branch(u, [[10, 100], [70, 70], [150, 70], [228, 40]], 12, 7, [[.45, .8], [.75, .65], [1, .6, 'b']], .9).stems}${branch(u, [[10, 100], [70, 70], [150, 70], [228, 40]], 12, 7, [[.45, .8], [.75, .65], [1, .6, 'b']], .9).leaves}${branch(u, [[10, 100], [70, 70], [150, 70], [228, 40]], 12, 7, [[.45, .8], [.75, .65], [1, .6, 'b']], .9).fl}</svg>
            <span class="bw-ini">${c.esc(c.names.i1)}<i>&amp;</i>${c.esc(c.names.i2)}</span></div>
          <p class="bw-cv-names">${c.e.b} &amp; ${c.e.g}</p>
          <p class="bw-cv-date">${c.date ? c.esc(c.date.dot) : ''}</p>
        </div>`;
    },
    hero(c) {
      const u = c.uid;
      return `<div class="ab bw-paper"></div>
        <svg class="ab bw-wash" viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice">${defs(u)}<g filter="url(#${u}soft)"><ellipse cx="70" cy="110" rx="120" ry="95" class="w1"/><ellipse cx="160" cy="60" rx="80" ry="50" class="w2"/><ellipse cx="330" cy="660" rx="120" ry="100" class="w1"/><ellipse cx="240" cy="720" rx="90" ry="55" class="w2"/></g></svg>
        ${frame(u)}
        <svg class="ab bw-cl tl" viewBox="0 0 240 280">${cluster(u, 'tl')}</svg>
        <svg class="ab bw-cl br" viewBox="0 0 262 290">${cluster(u, 'br')}</svg>
        <div class="bw-text">
          ${c.d.bismillah ? `<p class="bw-bism" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>` : ''}
          <p class="bw-kicker">${c.e.title}</p>
          <h1 class="bw-names"><span class="bw-n bw-n1" data-fit>${c.e.b}</span><span class="bw-amp">&amp;</span><span class="bw-n bw-n2" data-fit>${c.e.g}</span></h1>
          <svg class="bw-rule" viewBox="0 0 160 14"><path d="M4 7H66M94 7H156"/><path d="M80 1.5L85.5 7 80 12.5 74.5 7Z" class="fillg"/></svg>
          <p class="bw-date">${c.date ? `<span>${c.esc(c.date.wd)}</span><b>${c.esc(c.date.d)} ${c.esc(c.date.m)} ${c.esc(c.date.y)}</b>` : `<b>${c.esc(c.s.placeDate)}</b>`}</p>
          ${c.time ? `<p class="bw-time">${c.e.time}</p>` : ''}
          ${c.d.venue ? `<p class="bw-venue">${c.e.venue}</p>` : ''}
        </div>`;
    },
    body(c) {
      const div = `<div class="bw-divw" data-r>${sprig(c.uid + 'd')}</div>`;
      return `<div class="bw-bodybg"></div>` + c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('bw-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.bw-paper', fx: 'fade', at: 0, d: 900 },
      { s: '.bw-wash', fx: 'zoom', from: .9, at: 150, d: 2200 },
      { s: '.bw-frame rect', fx: 'draw', at: 300, d: 2200, e: 'io' },
      { s: '.bw-corner', fx: 'draw', at: 900, d: 1600, st: 120 },
      { s: '.bw-cl .bw-stem', fx: 'draw', at: 500, d: 1700, st: 90 },
      { s: '.bw-cl .bw-leaf', fx: 'bloom', rot: 0, o: 'b', at: 900, d: 900, st: 45, e: 'out' },
      { s: '.bw-cl .bw-fl', fx: 'bloom', rot: -50, at: 1700, d: 1300, st: 140, e: 'out' },
      { s: '.bw-cl .bw-bud', fx: 'zoom', from: .2, at: 2100, d: 900, st: 120 },
      { s: '.bw-bism', fx: 'fade', at: 1500, d: 1200 },
      { s: '.bw-kicker', fx: 'track', at: 1700, d: 1400 },
      { s: '.bw-n1', fx: 'wipe', at: 2200, d: 1500, e: 'io' },
      { s: '.bw-amp', fx: 'blur', at: 3200, d: 800 },
      { s: '.bw-n2', fx: 'wipe', at: 3400, d: 1500, e: 'io' },
      { s: '.bw-rule path', fx: 'draw', at: 4300, d: 900 },
      { s: '.bw-date,.bw-time,.bw-venue', fx: 'rise', at: 4500, d: 900, st: 160 }
    ],
    reveal: { fx: 'rise', d: 1000 }
  });
})(window.NMEkad);
