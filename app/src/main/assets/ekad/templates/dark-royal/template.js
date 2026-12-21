/* Dark Royal: black and deep emerald, a turning gold medallion, Islamic star lattice,
   gold dust rising. Opens like a film: a line of light splits the screen. */
(function (E) {
  const f1 = E.f1;
  function star8(r1, r2, rot) { let d = ''; for (let i = 0; i < 16; i++) { const a = (i * 22.5 + (rot || 0)) * Math.PI / 180, r = i % 2 ? r2 : r1; d += (i ? 'L' : 'M') + f1(Math.cos(a) * r) + ' ' + f1(Math.sin(a) * r); } return d + 'Z'; }
  function medallion(u) {
    return `<g class="dr-med"><circle r="150" class="dr-gl faint"/><circle r="142" class="dr-gl thin"/>
      ${E.ring(16, '<path d="M0-142C-10-128-10-114 0-104C10-114 10-128 0-142Z" class="dr-gl"/>', 0)}
      <circle r="104" class="dr-gl thin"/><path d="${star8(100, 76, 0)}" class="dr-gl"/><path d="${star8(100, 76, 22.5)}" class="dr-gl thin"/>
      ${E.ring(8, '<path d="M0-74C-14-58-14-40 0-30C14-40 14-58 0-74Z" class="dr-gl"/><circle cy="-84" r="2.4" class="dr-gf"/>', 22.5)}
      </g>`;
  }
  const corner = `<path d="M4 120V40Q4 4 40 4H120"/><path d="M12 120V44Q12 12 44 12H120" class="thin"/><path d="M30 30C46 20 66 24 72 40C76 52 66 60 58 54C52 50 56 42 62 44"/><path d="M30 30C20 46 24 66 40 72C52 76 60 66 54 58C50 52 42 56 44 62"/><path d="M22 22L30 30" /><circle cx="22" cy="22" r="3" class="dr-gf"/>`;
  E.register({
    id: 'dark-royal', name: ['Dark Royal', 'Diraja Gelap'], collection: 'C', cats: ['luxury'],
    desc: ['Black and deep emerald with metallic gold, an Islamic star lattice and a turning gold medallion.', 'Hitam dan zamrud pekat dengan emas berkilat, corak bintang Islam dan medalion emas berputar.'],
    anim: ['A cinematic opening: a line of light, the medallion turns into place, gold dust rises', 'Pembukaan sinematik: garisan cahaya, medalion berputar, debu emas naik'],
    themeColor: '#050807', pageBg: '#020303', open: 'split', openDur: 1500, playAt: 300,
    palettes: [
      { id: 'emerald', name: ['Black emerald', 'Zamrud hitam'], sw: ['#06100c', '#0f3d2e', '#d9b56a'], vars: { '--bg': '#050908', '--bg2': '#0d3326', '--ink': '#f3e6c4', '--soft': '#bfb49a', '--accent': '#d9b56a', '--line': 'rgba(217,181,106,.4)', '--g1': '#9c7631', '--g2': '#f4dc9a', '--g3': '#c99c4c', '--btn-bg': '#d9b56a', '--btn-fg': '#050908' } },
      { id: 'onyx', name: ['Onyx', 'Oniks'], sw: ['#070707', '#262321', '#d6b06a'], vars: { '--bg': '#060606', '--bg2': '#25211c', '--ink': '#f2e7cf', '--soft': '#bdb3a0', '--accent': '#d6b06a', '--line': 'rgba(214,176,106,.4)', '--g1': '#987232', '--g2': '#f2d99b', '--g3': '#c69a4d', '--btn-bg': '#d6b06a', '--btn-fg': '#060606' } },
      { id: 'sapphire', name: ['Midnight sapphire', 'Nilam malam'], sw: ['#04070f', '#13254d', '#dcb96f'], vars: { '--bg': '#04070f', '--bg2': '#132650', '--ink': '#efe6cf', '--soft': '#b6b8c4', '--accent': '#dcb96f', '--line': 'rgba(220,185,111,.4)', '--g1': '#9a7633', '--g2': '#f5df9f', '--g3': '#c9a050', '--btn-bg': '#dcb96f', '--btn-fg': '#04070f' } }
    ],
    fonts: [
      { id: 'cinzel', name: 'Cinzel · Cormorant', script: E.FONT.cinzel, display: E.FONT.cinzel, body: E.FONT.cormorant, scale: .86 },
      { id: 'pinyon', name: 'Pinyon Script · Cinzel', script: E.FONT.pinyon, display: E.FONT.cinzel, body: E.FONT.cormorant, scale: 1.1 },
      { id: 'playfair', name: 'Playfair · Cormorant', script: E.FONT.playfair, display: E.FONT.playfair, body: E.FONT.cormorant, scale: .92 }
    ],
    decor: [{ id: 'medallion', name: ['Gold medallion', 'Medalion emas'], on: true }, { id: 'particles', name: ['Gold dust', 'Debu emas'], on: true }, { id: 'lattice', name: ['Star lattice', 'Corak bintang'], on: true }],
    cover(c) {
      const half = k => `<div class="dr-half" data-part="${k}"><i></i></div>`;
      return half('t') + half('b') + `<div class="dr-cv" data-fade><svg viewBox="-60 -60 120 120"><path d="${star8(56, 42, 0)}" class="dr-gl"/><path d="${star8(56, 42, 22.5)}" class="dr-gl thin"/><circle r="34" class="dr-gl"/></svg><span>${c.esc(c.names.i1)}<i>·</i>${c.esc(c.names.i2)}</span></div><p class="dr-cv-t" data-fade>${c.e.title}</p>`;
    },
    hero(c) {
      const u = c.uid, d = c.date;
      return `<div class="ab dr-bg"></div><div class="ab dr-lat"></div>
        <svg class="ab dr-art" viewBox="-195 -380 390 760" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="dr-s1"/><stop offset=".45" class="dr-s2"/><stop offset="1" class="dr-s3"/></linearGradient></defs>
          <g style="--gold:url(#${u}g)"><g transform="translate(0 -40)"><g class="dr-medw">${medallion(u)}</g></g></g></svg>
        ${['tl', 'tr', 'bl', 'br'].map(k => `<svg class="ab dr-corner ${k}" viewBox="0 0 124 124">${corner}</svg>`).join('')}
        <i class="ab dr-streak"></i>
        <div class="ab dr-dust">${E.particles(22, 'dr-p', 33)}</div>
        <div class="dr-in">
          ${c.d.bismillah ? `<p class="dr-bism" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>` : ''}
          <p class="dr-k">${c.e.title}</p>
          <h1 class="dr-names"><span class="dr-n" data-fit>${c.e.b}</span><span class="dr-amp">&amp;</span><span class="dr-n" data-fit>${c.e.g}</span></h1>
          <i class="dr-hr"></i>
          <p class="dr-date">${d ? `${c.esc(d.wd)} <b>${c.esc(d.d)}</b> ${c.esc(d.m)} ${c.esc(d.y)}` : c.esc(c.s.placeDate)}</p>
          ${c.time ? `<p class="dr-time">${c.e.time}</p>` : ''}${c.d.venue ? `<p class="dr-venue">${c.e.venue}</p>` : ''}
        </div>`;
    },
    body(c) {
      const div = `<svg class="dr-div" data-r viewBox="-80 -12 160 24" aria-hidden="true"><path d="M-78 0H-18M18 0H78" class="dr-gl thin"/><path d="${star8(10, 6, 0)}" class="dr-gf"/></svg>`;
      return `<div class="ab dr-lat"></div>` + c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('dr-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.dr-streak', k: [{ opacity: 0, transform: 'scaleX(0)' }, { opacity: 1, transform: 'scaleX(1)', offset: .45 }, { opacity: 0, transform: 'scaleX(1) scaleY(30)' }], at: 0, d: 1500, e: 'io' },
      { s: '.dr-bg', fx: 'fade', at: 500, d: 1500 },
      { s: '.dr-lat', fx: 'iris', r: '80%', at: 700, d: 2400, e: 'io' },
      { s: '.dr-medw', k: [{ opacity: 0, transform: 'rotate(-120deg) scale(.6)' }, { opacity: 1, transform: 'none' }], at: 800, d: 2600, e: 'out' },
      { s: '.dr-corner', fx: 'draw', at: 1300, d: 1600, st: 100 },
      { s: '.dr-bism', fx: 'blur', at: 1600, d: 1200 },
      { s: '.dr-k', fx: 'track', from: '1.2em', at: 1800, d: 1600 },
      { s: '.dr-n', fx: 'track', from: '.5em', at: 2300, d: 1600, st: 500 },
      { s: '.dr-amp', fx: 'zoom', from: .2, at: 2700, d: 900 },
      { s: '.dr-hr', fx: 'growX', at: 3400, d: 1000 },
      { s: '.dr-date,.dr-time,.dr-venue', fx: 'fade', at: 3700, d: 1100, st: 200 }
    ],
    reveal: { fx: 'blur', b: 6, d: 1200 }
  });
})(window.NMEkad);
