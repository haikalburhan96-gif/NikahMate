/* Romantic Garden: draped garlands of roses and peonies, a cream medallion,
   petals drifting down. Flowers pop into bloom one after another. */
(function (E) {
  const f1 = E.f1;
  function rose(u, s, k) {
    const o = 'M0 0C-13-3-19-17-12-25C-6-31 6-31 12-25C19-17 13-3 0 0Z', m = 'M0 0C-9-2-13-12-8-18C-4-22 4-22 8-18C13-12 9-2 0 0Z';
    return `<g transform="scale(${s})"><g class="rg-fl"><circle r="23" class="rg-r${k}c" opacity=".35"/>${E.ring(5, `<path d="${o}" class="rg-r${k}a" transform="translate(0 4)"/>`, 10)}${E.ring(5, `<path d="${m}" class="rg-r${k}b" transform="translate(0 3)"/>`, 46)}<ellipse cy="-2" rx="7" ry="6" class="rg-r${k}b"/><path d="M-6-1C-5-8 5-8 6-1M-3.5 1C-3-4 3-4 3.5 1" class="rg-sw"/></g></g>`;
  }
  function peony(u, s, k) {
    const w = 'M0 0C-16-4-21-18-15-27C-11-32-6-28-3-31C0-34 4-31 6-29C11-32 19-26 15-14C13-7 7-2 0 0Z';
    return `<g transform="scale(${s})"><g class="rg-fl">${E.ring(7, `<path d="${w}" class="rg-p${k}a"/>`, 0)}${E.ring(6, `<path d="${w}" class="rg-p${k}b" transform="scale(.68)"/>`, 25)}${E.ring(5, `<path d="${w}" class="rg-p${k}c" transform="scale(.42)"/>`, 10)}<circle r="4" class="rg-pc"/></g></g>`;
  }
  const blossom = s => `<g transform="scale(${s})"><g class="rg-bl">${E.ring(5, '<ellipse cy="-5" rx="3.6" ry="5" class="rg-wh"/>', 0)}<circle r="2" class="rg-pc"/></g></g>`;
  const leaf = (l, w, cls) => `<path d="${E.leaf(l, w, w * .2)}" class="${cls || 'rg-lf'}"/>`;
  /* Flowers along a swag curve y = a + b*sin(pi*x/W) */
  function garland(u, top, seed) {
    const r = E.rng(seed); let back = '', front = '';
    const pts = top ? [[-10, 40], [40, 92], [100, 126], [160, 140], [230, 136], [292, 118], [350, 86], [400, 36]] : [[-10, 712], [50, 690], [112, 676], [175, 672], [238, 676], [300, 690], [360, 706], [402, 716]];
    pts.forEach(([x, y], i) => {
      for (let j = 0; j < 3; j++) back += `<g transform="translate(${f1(x + r() * 30 - 15)} ${f1(y + r() * 14 - 7)}) rotate(${f1(r() * 360)})"><g class="rg-leaf" data-o="b">${leaf(30 + r() * 14, 10 + r() * 3, j % 2 ? 'rg-lf' : 'rg-lf2')}</g></g>`;
    });
    pts.forEach(([x, y], i) => {
      const big = i % 2 === 0, k = (i % 3) + 1;
      front += `<g transform="translate(${x} ${y}) rotate(${f1(r() * 60 - 30)})">${big ? peony(u, .95 + r() * .25, k) : rose(u, .85 + r() * .25, k)}</g>`;
      const bx = x + 26 + r() * 10, by = y + (top ? 14 : -16);
      front += `<g transform="translate(${f1(bx)} ${f1(by)})">${blossom(.9 + r() * .5)}</g>`;
      if (i % 2) front += `<g transform="translate(${f1(x - 24)} ${f1(by + (top ? 10 : -6))})">${blossom(.7)}</g>`;
    });
    let dots = ''; for (let i = 0; i < 26; i++) { const p = pts[Math.floor(r() * pts.length)]; dots += `<circle cx="${f1(p[0] + r() * 60 - 30)}" cy="${f1(p[1] + (r() * 40 - 20) + (top ? 14 : -14))}" r="${f1(1.2 + r() * 1.6)}" class="rg-dot"/>`; }
    return `<g class="rg-gl ${top ? 't' : 'b'}"><g class="rg-back">${back}</g><g class="rg-dots">${dots}</g>${front}</g>`;
  }
  function defs(u) { return `<defs><filter id="${u}sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#8a5560" flood-opacity=".18"/></filter></defs>`; }
  const petals = n => E.particles(n, 'rg-pt', 21);
  E.register({
    id: 'romantic-garden', name: ['Romantic Garden', 'Taman Romantik'], collection: 'A', cats: ['botanical', 'romantic'],
    desc: ['Garlands of roses and peonies in pastel pink, cream and soft green, with drifting petals.', 'Kalungan mawar dan peoni merah jambu pastel, krim dan hijau lembut, dengan kelopak berterbangan.'],
    anim: ['Garlands drape in, flowers pop into bloom, petals drift', 'Kalungan bunga turun, bunga berkembang, kelopak berterbangan'],
    themeColor: '#fbeeee', pageBg: '#f1e2e2', open: 'iris', openDur: 1400, playAt: 300,
    palettes: [
      { id: 'blush', name: ['Blush garden', 'Taman merah jambu'], sw: ['#fdf5f2', '#eaa9b4', '#a8c1a0'], vars: { '--bg': '#fdf5f2', '--ink': '#6b3c48', '--soft': '#87686c', '--accent': '#c47e8c', '--line': 'rgba(196,126,140,.35)', '--a1': '#f4c3cb', '--a2': '#e39aa8', '--a3': '#fbe1e3', '--b1': '#f8d3d8', '--b2': '#fdebeb', '--lf': '#a9c3a0', '--lf2': '#87a582', '--med': 'rgba(255,251,247,.92)', '--btn-bg': '#c47e8c', '--dot': '#fff' } },
      { id: 'peach', name: ['Peach garden', 'Taman pic'], sw: ['#fdf6ef', '#f2b394', '#a9bf9b'], vars: { '--bg': '#fdf6ef', '--ink': '#6c4033', '--soft': '#8a6c60', '--accent': '#cf8a68', '--line': 'rgba(207,138,104,.35)', '--a1': '#f8c9ae', '--a2': '#ee9f7c', '--a3': '#fde6d6', '--b1': '#f9d7c6', '--b2': '#fff0e6', '--lf': '#a9bf9b', '--lf2': '#88a07b', '--med': 'rgba(255,251,246,.92)', '--btn-bg': '#cf8a68', '--dot': '#fff' } },
      { id: 'cream', name: ['Cream roses', 'Mawar krim'], sw: ['#faf7f0', '#ead9bf', '#9fb39c'], vars: { '--bg': '#faf7f0', '--ink': '#4f4a3c', '--soft': '#7a7262', '--accent': '#b49564', '--line': 'rgba(180,149,100,.35)', '--a1': '#f1e3cb', '--a2': '#dcc29b', '--a3': '#fbf3e6', '--b1': '#f3e7d6', '--b2': '#fffaf2', '--lf': '#a5b9a0', '--lf2': '#7f977c', '--med': 'rgba(255,253,249,.93)', '--btn-bg': '#9a8156', '--dot': '#fff' } }
    ],
    fonts: [
      { id: 'vibes', name: 'Great Vibes · Playfair', script: E.FONT.greatvibes, display: E.FONT.playfair, body: E.FONT.playfair, scale: .94 },
      { id: 'parisienne', name: 'Parisienne · Playfair', script: E.FONT.parisienne, display: E.FONT.playfair, body: E.FONT.playfair, scale: .94 },
      { id: 'allura', name: 'Allura · Cormorant', script: E.FONT.allura, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: 1.04 }
    ],
    decor: [{ id: 'garland', name: ['Flower garlands', 'Kalungan bunga'], on: true }, { id: 'petals', name: ['Drifting petals', 'Kelopak berterbangan'], on: true }],
    cover(c) {
      const u = c.uid + 'c', r = E.rng(5); let ring = '';
      for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, x = 150 + Math.cos(a) * 112, y = 150 + Math.sin(a) * 112; ring += `<g transform="translate(${f1(x + Math.cos(a + 1) * 10)} ${f1(y + Math.sin(a + 1) * 10)}) rotate(${f1(a * 57 + 90)})">${leaf(26, 9, i % 2 ? 'rg-lf' : 'rg-lf2')}</g>`; }
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + .2, x = 150 + Math.cos(a) * 112, y = 150 + Math.sin(a) * 112; ring += `<g transform="translate(${f1(x)} ${f1(y)})">${i % 3 ? rose(u, .62 + r() * .15, (i % 3) + 1) : peony(u, .66, 1)}</g>`; }
      return `<div class="ab rg-bg"></div><div class="rg-cv"><svg class="rg-wreath" viewBox="0 0 300 300">${defs(u)}<g filter="url(#${u}sh)">${ring}</g></svg><div class="rg-cv-in"><p class="rg-kick">${c.e.title}</p><p class="rg-cv-n">${c.e.b}<i>&amp;</i>${c.e.g}</p><p class="rg-cv-d">${c.date ? c.esc(c.date.dot) : ''}</p></div></div><div class="ab rg-petals">${petals(8)}</div>`;
    },
    hero(c) {
      const u = c.uid, d = c.date;
      return `<div class="ab rg-bg"></div>
        <svg class="ab rg-art" viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice">${defs(u)}<g filter="url(#${u}sh)">${garland(u, true, 4)}${garland(u, false, 9)}</g></svg>
        <div class="rg-med">
          <p class="rg-kick">${c.e.title}</p>
          <h1 class="rg-names"><span class="rg-n rg-n1" data-fit>${c.e.b}</span><span class="rg-amp">&amp;</span><span class="rg-n rg-n2" data-fit>${c.e.g}</span></h1>
          <div class="rg-date">${d ? `<span class="rg-dc">${c.esc(d.wd)}</span><span class="rg-dn">${c.esc(d.d)}</span><span class="rg-dc">${c.esc(d.m)}<br>${c.esc(d.y)}</span>` : `<span class="rg-dc">${c.esc(c.s.placeDate)}</span>`}</div>
          ${c.time ? `<p class="rg-time">${c.e.time}</p>` : ''}${c.d.venue ? `<p class="rg-venue">${c.e.venue}</p>` : ''}
        </div>
        <div class="ab rg-petals">${petals(12)}</div>`;
    },
    body(c) {
      const div = `<svg class="rg-div" data-r viewBox="0 0 120 30" aria-hidden="true"><path d="M6 16H44M76 16H114" class="rg-ln"/><g transform="translate(60 15)">${rose(c.uid + 'd', .42, 1)}</g><g transform="translate(44 16) rotate(-100)">${leaf(14, 5)}</g><g transform="translate(76 16) rotate(100)">${leaf(14, 5)}</g></svg>`;
      return `<div class="ab rg-petals rg-bp">${petals(6)}</div>` + c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('rg-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.rg-bg', fx: 'fade', at: 0, d: 700 },
      { s: '.rg-gl.t .rg-back', fx: 'drop', y: 40, at: 100, d: 1300, e: 'out' },
      { s: '.rg-gl.b .rg-back', fx: 'rise', y: 40, at: 200, d: 1300, e: 'out' },
      { s: '.rg-dots circle', fx: 'pop', at: 900, d: 500, st: 25 },
      { s: '.rg-gl .rg-fl', fx: 'bloom', rot: -70, at: 500, d: 1100, st: 110, e: 'back' },
      { s: '.rg-gl .rg-bl', fx: 'pop', at: 1100, d: 600, st: 60, e: 'back' },
      { s: '.rg-med', fx: 'zoom', from: .85, at: 900, d: 1300, e: 'out' },
      { s: '.rg-kick', fx: 'rise', at: 1500, d: 900 },
      { s: '.rg-n1', fx: 'blur', at: 1800, d: 1300 },
      { s: '.rg-amp', fx: 'zoom', from: .3, at: 2400, d: 900, e: 'back' },
      { s: '.rg-n2', fx: 'blur', at: 2600, d: 1300 },
      { s: '.rg-date>span', fx: 'rise', at: 3200, d: 800, st: 140 },
      { s: '.rg-time,.rg-venue', fx: 'fade', at: 3700, d: 900, st: 150 }
    ],
    reveal: { fx: 'zoom', from: .96, d: 1000 }
  });
})(window.NMEkad);
