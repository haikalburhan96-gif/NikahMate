/* Modern Arch: an architectural arch in warm neutrals, pampas at its foot,
   a slow light beam and editorial typography placed like a magazine cover. */
(function (E) {
  const f1 = E.f1;
  function pampas(x, h, lean, seed) {
    const r = E.rng(seed); let fr = '';
    const tip = [x + lean, 700 - h];
    for (let i = 0; i < 26; i++) { const t = .35 + i / 26 * .65, px = x + lean * t * t, py = 700 - h * t, a = (lean > 0 ? 1 : -1) * (20 + r() * 40) * (i % 2 ? 1 : -1); fr += `<path d="M${f1(px)} ${f1(py)}q${f1(Math.sin(a * Math.PI / 180) * 14)} ${f1(-6 - r() * 6)} ${f1(Math.sin(a * Math.PI / 180) * 22)} ${f1(-14 - r() * 6)}" class="ma-fr"/>`; }
    return `<g class="ma-pam" data-o="b"><path d="M${x} 700Q${f1(x + lean * .3)} ${f1(700 - h * .5)} ${f1(tip[0])} ${f1(tip[1])}" class="ma-stalk"/>${fr}</g>`;
  }
  E.register({
    id: 'modern-arch', name: ['Modern Arch', 'Gerbang Moden'], collection: 'C', cats: ['luxury', 'minimalist'],
    desc: ['A large architectural arch in beige, ivory and champagne with editorial typography.', 'Gerbang seni bina besar dalam warna kuning air, gading dan champagne dengan tipografi editorial.'],
    anim: ['The arch rises into place, light falls through it, type arrives line by line', 'Gerbang terbina, cahaya menembusinya, teks muncul baris demi baris'],
    themeColor: '#f4efe8', pageBg: '#e4ddd2', open: 'zoom', openDur: 1300, playAt: 450,
    palettes: [
      { id: 'beige', name: ['Beige & champagne', 'Kuning air & champagne'], sw: ['#f4efe8', '#e3d5c2', '#b99a6b'], vars: { '--bg': '#f4efe8', '--arch': '#e6d9c7', '--arch2': '#d9c8b1', '--ink': '#3d352c', '--soft': '#7c7064', '--accent': '#b39466', '--line': 'rgba(179,148,102,.6)', '--pam': '#c9b18c', '--sun': '#e9cfa3', '--btn-bg': '#3d352c', '--btn-fg': '#f4efe8' } },
      { id: 'sage', name: ['Sage stone', 'Batu sage'], sw: ['#f2f1ea', '#c9d1c0', '#8e9c84'], vars: { '--bg': '#f2f1ea', '--arch': '#d4dbcb', '--arch2': '#c2cbb6', '--ink': '#333a31', '--soft': '#6d7468', '--accent': '#8e9c84', '--line': 'rgba(142,156,132,.7)', '--pam': '#b9b08e', '--sun': '#e7dcc0', '--btn-bg': '#333a31', '--btn-fg': '#f2f1ea' } },
      { id: 'clay', name: ['Clay', 'Tanah liat'], sw: ['#f6eee7', '#e2c3ae', '#b9784f'], vars: { '--bg': '#f6eee7', '--arch': '#e7cbb7', '--arch2': '#dab69d', '--ink': '#45291c', '--soft': '#7f6252', '--accent': '#b9784f', '--line': 'rgba(185,120,79,.55)', '--pam': '#d0ae8c', '--sun': '#f0c9a6', '--btn-bg': '#45291c', '--btn-fg': '#f6eee7' } }
    ],
    fonts: [
      { id: 'bodoni', name: 'Bodoni Moda · Jost', script: E.FONT.bodoni, display: E.FONT.bodoni, body: E.FONT.jost, scale: .9 },
      { id: 'italiana', name: 'Italiana · Jost', script: E.FONT.italiana, display: E.FONT.italiana, body: E.FONT.jost, scale: .95 },
      { id: 'playfair', name: 'Playfair · Jost', script: E.FONT.playfair, display: E.FONT.playfair, body: E.FONT.jost, scale: .9 }
    ],
    decor: [{ id: 'pampas', name: ['Pampas grass', 'Rumput pampas'], on: true }, { id: 'light', name: ['Light beam', 'Pancaran cahaya'], on: true }],
    cover(c) {
      return `<div class="ma-cvarch"><p class="ma-sm">${c.e.title}</p><p class="ma-cv-n"><span>${c.e.b}</span><i>&amp;</i><span>${c.e.g}</span></p><p class="ma-sm">${c.date ? c.esc(c.date.dot) : ''}</p></div>`;
    },
    hero(c) {
      const u = c.uid, d = c.date;
      return `<div class="ab ma-bg"></div>
        <svg class="ab ma-art" viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice"><defs><clipPath id="${u}a"><path d="M48 724V250C48 152 112 84 195 84S342 152 342 250V724Z"/></clipPath>
          <linearGradient id="${u}beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
          <circle cx="318" cy="150" r="54" class="ma-sun"/>
          <path d="M66 740V266C66 168 130 100 213 100S360 168 360 266V740Z" class="ma-shadow"/>
          <path d="M48 724V250C48 152 112 84 195 84S342 152 342 250V724Z" class="ma-arch"/>
          <g clip-path="url(#${u}a)"><g class="ma-beamw"><path d="M-40 60L120 60 420 760 260 760Z" fill="url(#${u}beam)" class="ma-beam"/></g></g>
          <path d="M34 724V250C34 144 104 70 195 70S356 144 356 250V724" class="ma-line"/>
          <path d="M20 724H370" class="ma-line"/>
          ${pampas(70, 230, -30, 2)}${pampas(92, 280, 24, 5)}${pampas(312, 250, 30, 8)}${pampas(332, 200, -24, 11)}
        </svg>
        <div class="ma-in">
          <p class="ma-sm ma-k">${c.e.title}</p>
          <div class="ma-names"><span class="ma-big" aria-hidden="true">&amp;</span><h1><span class="ma-n" data-fit="236">${c.e.b}</span><span class="ma-n ma-n2" data-fit="236">${c.e.g}</span></h1></div>
          ${d ? `<p class="ma-date"><b>${c.esc(d.dd)}</b><span>${c.esc(d.m)}<br>${c.esc(d.y)}</span></p><p class="ma-sm ma-wd">${c.esc(d.wd)}${c.time ? ' · ' + c.e.time : ''}</p>` : `<p class="ma-sm ma-wd">${c.esc(c.s.placeDate)}</p>`}
          ${c.d.venue ? `<p class="ma-venue">${c.e.venue}</p>` : ''}
        </div>
        <p class="ab ma-vert l">${c.e.title}</p><p class="ab ma-vert r">${d ? c.esc(d.dot) : ''}</p>`;
    },
    body(c) { return c.b.standard('<i class="ma-hr" data-r></i>').replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('ma-photo')}<div class="ekb-couple"`); },
    intro: [
      { s: '.ma-bg', fx: 'fade', at: 0, d: 600 },
      { s: '.ma-sun', fx: 'rise', y: 40, at: 200, d: 1800, e: 'out' },
      { s: '.ma-shadow', fx: 'fade', at: 300, d: 1600 },
      { s: '.ma-arch', fx: 'wipeUp', at: 100, d: 1600, e: 'io' },
      { s: '.ma-line', fx: 'draw', at: 700, d: 1900, e: 'io' },
      { s: '.ma-beamw', fx: 'fade', at: 1700, d: 1800 },
      { s: '.ma-pam', fx: 'grow', o: 'b', at: 1200, d: 1400, st: 160 },
      { s: '.ma-k', fx: 'wipe', at: 1500, d: 900 },
      { s: '.ma-big', fx: 'zoomOut', from: 1.25, at: 1700, d: 1600, e: 'out' },
      { s: '.ma-n', fx: 'rise', y: 30, at: 2000, d: 1100, st: 300, e: 'out' },
      { s: '.ma-date', fx: 'rise', at: 2800, d: 900 },
      { s: '.ma-wd,.ma-venue', fx: 'fade', at: 3100, d: 900, st: 160 },
      { s: '.ma-vert', fx: 'fade', at: 3300, d: 1200, st: 200 }
    ],
    reveal: { fx: 'rise', y: 24, d: 1000 }
  });
})(window.NMEkad);
