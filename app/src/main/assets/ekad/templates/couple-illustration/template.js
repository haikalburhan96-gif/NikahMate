/* Couple Illustration: a hand-painted Malay bride in hijab and groom in Baju Melayu and
   songkok on a watercolour wash. The couple can show their own photo in the painted frame instead. */
(function (E) {
  const f1 = E.f1;
  const flower = (s, k) => `<g transform="scale(${s})"><g class="ci-fl">${E.ring(6, `<path d="M0 0C-6-2-8-9-4-12C-1-14 1-14 4-12C8-9 6-2 0 0Z" class="ci-f${k}"/>`, 0)}<circle r="2.4" class="ci-fc"/></g></g>`;
  const leaf = (l, w) => `<path d="${E.leaf(l, w, w * .3)}" class="ci-lf"/>`;
  function bouquet() {
    let o = ''; [[-10, 4, 140], [10, 6, 40], [-4, 14, 200], [6, 16, -20], [0, 20, 180]].forEach(([x, y, a]) => { o += `<g transform="translate(${x} ${y}) rotate(${a})">${leaf(16, 5)}</g>`; });
    [[0, 0, 1, 1], [-9, 4, .8, 2], [9, 3, .8, 3], [-3, -7, .7, 2], [5, -6, .7, 1]].forEach(([x, y, s, k]) => { o += `<g transform="translate(${x} ${y})">${flower(s, k)}</g>`; });
    return o;
  }
  function couple(u) {
    return `<g class="ci-pair" filter="url(#${u}paint)">
      <g class="ci-bride" transform="translate(112 330)">
        <path d="M-6-232C-44-196-64-84-78 0H-24C-26-80-20-170-6-212Z" class="ci-veil"/>
        <path d="M-26-170C-34-120-46-50-56 0H44C36-50 26-120 20-170Z" fill="url(#${u}dress)"/>
        <path d="M-56 0H44L42-10H-54Z" class="ci-band"/><path d="M-53-14H41" class="ci-bandl"/>
        <path d="M-28-172C-34-130-38-96-42-74H34C30-96 26-130 22-172C10-178-16-178-28-172Z" class="ci-top"/>
        <path d="M-42-74H34L33-80H-41Z" class="ci-band"/>
        <path d="M-28-170C-40-150-40-124-22-108L-12-114C-26-128-26-146-18-160Z" class="ci-sleeve"/>
        <path d="M22-170C34-152 40-132 52-124L46-116C30-124 22-140 14-158Z" class="ci-sleeve"/>
        <path d="M-24-198C-24-228 18-228 18-198L28-166C12-154-22-154-34-166Z" class="ci-hijab"/>
        <path d="M-24-198C-24-228 18-228 18-198" class="ci-lace"/>
        <ellipse cx="-3" cy="-196" rx="11" ry="13.5" class="ci-skin"/><ellipse cx="-3" cy="-196" rx="11" ry="13.5" class="ci-lace"/>
        <path d="M-15-214C-8-222 2-222 9-214" class="ci-crown"/>
        <g transform="translate(-14 -112)">${bouquet()}</g>
      </g>
      <g class="ci-groom" transform="translate(186 330)">
        <path d="M-16-70V0H-3L0-40 3 0H16V-70Z" class="ci-pants"/><path d="M-18 0H-2M2 0H18" class="ci-shoe"/>
        <path d="M-26-178C-31-140-31-100-28-62H28C31-100 31-140 26-178C14-186-14-186-26-178Z" class="ci-baju"/>
        <path d="M-26-176C-40-150-42-120-46-100L-38-96C-34-116-30-140-22-160Z" class="ci-baju2"/>
        <path d="M26-176C36-150 38-124 38-100L30-98C30-120 26-140 20-160Z" class="ci-baju2"/>
        <path d="M-28-112H28L31-48H-31Z" class="ci-samp"/><path d="M-28-112H28M-30-60H30" class="ci-sline"/>${[-20, -8, 4, 16].map(x => `<path d="M${x} -100l5 8-5 8-5-8z" class="ci-sline"/>`).join('')}
        <path d="M0-180V-150" class="ci-coll"/>${[-172, -164, -156].map(y => `<circle cx="0" cy="${y}" r="1.4" class="ci-btn"/>`).join('')}
        <rect x="-5" y="-190" width="10" height="10" class="ci-skin"/><ellipse cx="0" cy="-200" rx="12.5" ry="15" class="ci-skin"/>
        <path d="M-13.6-204V-218C-13.6-224 13.6-224 13.6-218V-204Z" class="ci-songkok"/><path d="M-13.6-207H13.6" class="ci-sk2"/>
      </g>
    </g>`;
  }
  function ground(seed) {
    const r = E.rng(seed); let o = '';
    for (let i = 0; i < 14; i++) { const x = 40 + i * 17 + r() * 8; o += `<g transform="translate(${f1(x)} ${f1(334 + r() * 8)}) rotate(${f1(r() * 60 - 30)})">${leaf(14 + r() * 10, 5)}</g>`; }
    for (let i = 0; i < 9; i++) { const x = 46 + i * 26 + r() * 10; o += `<g transform="translate(${f1(x)} ${f1(330 + r() * 10)})">${flower(.6 + r() * .5, 1 + (i % 3))}</g>`; }
    return `<g class="ci-ground">${o}</g>`;
  }
  E.register({
    id: 'couple-illustration', name: ['Couple Illustration', 'Ilustrasi Pasangan'], collection: 'D', cats: ['romantic', 'malay'],
    desc: ['A hand-painted Malay bride in hijab and groom in Baju Melayu and songkok. Show your own photo in the frame if you like.', 'Lukisan pengantin berhijab dan pengantin lelaki berbaju Melayu dan bersongkok. Boleh guna gambar anda sendiri.'],
    anim: ['The watercolour spreads, the couple is painted in, names are handwritten', 'Cat air merebak, pasangan dilukis, nama ditulis tangan'],
    themeColor: '#fbf4ec', pageBg: '#efe3d6', open: 'lift', openDur: 1200,
    palettes: [
      { id: 'peach', name: ['Peach & sage', 'Pic & sage'], sw: ['#fcf6ef', '#f0c3a8', '#9bb39a'], vars: { '--bg': '#fcf6ef', '--ink': '#4d3a35', '--soft': '#7f6b63', '--accent': '#c58a6a', '--line': 'rgba(197,138,106,.38)', '--wash': 'rgba(242,196,170,.7)', '--wash2': 'rgba(170,196,168,.55)', '--d1': '#fff8f1', '--d2': '#f3dcca', '--top': '#fffaf5', '--band': '#c9a15b', '--hijab': '#fffdf9', '--baju': '#e9efe4', '--baju2': '#dbe5d6', '--samp': '#c9a15b', '--f1': '#fff', '--f2': '#f3c2b4', '--f3': '#e8a08c', '--lf': '#9bb39a', '--btn-bg': '#c58a6a' } },
      { id: 'dusty', name: ['Dusty rose & navy', 'Mawar pudar & biru'], sw: ['#faf4f3', '#e4b7b8', '#2f3e5e'], vars: { '--bg': '#faf4f3', '--ink': '#3a3448', '--soft': '#6e6575', '--accent': '#b87f86', '--line': 'rgba(184,127,134,.38)', '--wash': 'rgba(232,186,190,.7)', '--wash2': 'rgba(176,188,214,.55)', '--d1': '#fff7f6', '--d2': '#f0d3d4', '--top': '#fffafa', '--band': '#c3a064', '--hijab': '#fffcfb', '--baju': '#34446a', '--baju2': '#2b3a5c', '--samp': '#c3a064', '--f1': '#fff', '--f2': '#efc2c5', '--f3': '#d38f97', '--lf': '#9fb0a5', '--btn-bg': '#2f3e5e' } },
      { id: 'sage', name: ['Sage & gold', 'Sage & emas'], sw: ['#f7f6ef', '#b9c9ad', '#b99a5e'], vars: { '--bg': '#f7f6ef', '--ink': '#3a4334', '--soft': '#6a7262', '--accent': '#a88b52', '--line': 'rgba(168,139,82,.38)', '--wash': 'rgba(190,208,176,.7)', '--wash2': 'rgba(236,214,174,.55)', '--d1': '#fdfcf6', '--d2': '#e6e9d6', '--top': '#fffef9', '--band': '#b99a5e', '--hijab': '#fffffa', '--baju': '#7f9a7a', '--baju2': '#6e8a69', '--samp': '#b99a5e', '--f1': '#fff', '--f2': '#f2e3c2', '--f3': '#dcc08a', '--lf': '#8fa786', '--btn-bg': '#6e8a69' } }
    ],
    fonts: [
      { id: 'satisfy', name: 'Satisfy · Playfair', script: E.FONT.satisfy, display: E.FONT.playfair, body: E.FONT.playfair, scale: .9 },
      { id: 'sacramento', name: 'Sacramento · Lora', script: E.FONT.sacramento, display: E.FONT.lora, body: E.FONT.lora, scale: 1.06 },
      { id: 'vibes', name: 'Great Vibes · Cormorant', script: E.FONT.greatvibes, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: 1 }
    ],
    decor: [{ id: 'photo', name: ['Use our photo in place of the illustration', 'Guna gambar kami menggantikan ilustrasi'], on: true }, { id: 'flowers', name: ['Painted flowers', 'Bunga lukisan'], on: true }],
    cover(c) {
      return `<div class="ab ci-paper"></div><div class="ci-cv"><svg class="ci-stroke" viewBox="0 0 300 90" preserveAspectRatio="none"><path d="M6 52C40 20 110 14 160 18S270 22 294 40C280 70 200 80 150 78S30 82 6 52Z"/></svg><p class="ci-cv-k">${c.L('King and queen for a day', 'Raja Sehari')}</p><p class="ci-cv-n">${c.e.b} &amp; ${c.e.g}</p><p class="ci-cv-d">${c.date ? c.esc(c.date.full) : ''}</p></div>`;
    },
    hero(c) {
      const u = c.uid, d = c.date, usePhoto = c.d.photo && c.decor('photo');
      const art = usePhoto
        ? `<div class="ci-frame"><svg class="ab ci-ring" viewBox="0 0 300 340"><path d="M150 14C222 10 286 70 284 170S226 330 150 328 14 270 16 170 78 18 150 14Z" class="ci-rl"/><path d="M150 24C214 22 276 78 274 170S220 318 150 318 26 262 26 170 86 26 150 24Z" class="ci-rl thin"/></svg><img src="${c.esc(c.d.photo)}" alt="${c.esc(c.names.pair)}"></div>`
        : `<svg class="ci-art" viewBox="0 0 300 350"><defs><filter id="${u}paint" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>
            <linearGradient id="${u}dress" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ci-d1"/><stop offset="1" class="ci-d2"/></linearGradient></defs>${couple(u)}${ground(4)}</svg>`;
      return `<div class="ab ci-paper"></div>
        <div class="ab ci-wash"><i class="a"></i><i class="b"></i><i class="c"></i></div>
        <div class="ci-in">
          <p class="ci-k">${c.e.title}</p>
          <div class="ci-stage">${art}</div>
          <h1 class="ci-names"><span class="ci-n" data-fit>${c.e.b} <i>&amp;</i> ${c.e.g}</span></h1>
          <svg class="ci-under" viewBox="0 0 220 16"><path d="M4 10C50 2 120 2 216 8"/></svg>
          <p class="ci-date">${d ? `${c.esc(d.wd)} · ${c.esc(d.d)} ${c.esc(d.m)} ${c.esc(d.y)}` : c.esc(c.s.placeDate)}</p>
          ${(c.time || c.d.venue) ? `<p class="ci-time">${[c.e.time, c.e.venue].filter(Boolean).join(' · ')}</p>` : ''}
        </div>`;
    },
    body(c) {
      const div = `<svg class="ci-div" data-r viewBox="-50 -14 100 28" aria-hidden="true"><path d="M-46 4C-20-4 20-4 46 4" class="ci-dl"/>${flower(.8, 2)}<g transform="translate(-14 2) rotate(-60)">${leaf(12, 4)}</g><g transform="translate(14 2) rotate(60)">${leaf(12, 4)}</g></svg>`;
      const usePhoto = c.d.photo && c.decor('photo');
      return c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${usePhoto ? '' : c.b.photo('ci-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.ci-paper', fx: 'fade', at: 0, d: 700 },
      { s: '.ci-wash i', k: [{ opacity: 0, transform: 'scale(.2)', filter: 'blur(40px)' }, { opacity: 1, transform: 'none', filter: 'blur(28px)' }], at: 100, d: 2000, st: 250, e: 'out' },
      { s: '.ci-k', fx: 'fade', at: 600, d: 900 },
      { s: '.ci-bride,.ci-groom', fx: 'wipeUp', at: 900, d: 1800, st: 350, e: 'io' },
      { s: '.ci-frame', fx: 'iris', r: '75%', at: 900, d: 1800, e: 'io' },
      { s: '.ci-ring .ci-rl', fx: 'draw', at: 1200, d: 1800 },
      { s: '.ci-ground .ci-lf', fx: 'grow', o: 'b', at: 1800, d: 700, st: 35 },
      { s: '.ci-ground .ci-fl,.ci-bride .ci-fl', fx: 'bloom', at: 2100, d: 900, st: 70, e: 'back' },
      { s: '.ci-n', fx: 'wipe', at: 2800, d: 1800, e: 'io' },
      { s: '.ci-under path', fx: 'draw', at: 4200, d: 800 },
      { s: '.ci-date,.ci-time', fx: 'rise', at: 4300, d: 900, st: 160 }
    ],
    reveal: { fx: 'rise', d: 900 }
  });
})(window.NMEkad);
