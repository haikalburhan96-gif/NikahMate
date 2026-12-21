/* Minimalist Luxury: quiet ivory space, a fine gold border that draws from the
   corners, a monogram, spaced capitals and a slow gold shimmer. */
(function (E) {
  const mono = c => `<div class="ml-mono"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48"/><circle cx="50" cy="50" r="44" class="thin"/></svg><span class="ml-gold">${c.esc(c.names.i1)}</span><i></i><span class="ml-gold">${c.esc(c.names.i2)}</span></div>`;
  E.register({
    id: 'minimalist-luxury', name: ['Minimalist Luxury', 'Mewah Minimalis'], collection: 'C', cats: ['luxury', 'minimalist'],
    desc: ['Clean ivory, a fine gold border, a monogram and generous space. Quietly luxurious.', 'Gading bersih, bingkai emas halus, monogram dan ruang lapang. Mewah dengan tenang.'],
    anim: ['Gold lines extend from the corners, text appears slowly, a soft gold shimmer', 'Garis emas memanjang dari bucu, teks muncul perlahan, kilauan emas lembut'],
    themeColor: '#faf8f3', pageBg: '#ebe7de', open: 'fade', openDur: 1100, playAt: 500,
    palettes: [
      { id: 'ivory', name: ['Ivory & gold', 'Gading & emas'], sw: ['#faf8f3', '#c2a06a', '#2e2a24'], vars: { '--bg': '#faf8f3', '--ink': '#2e2a24', '--soft': '#7b746a', '--accent': '#b8945b', '--line': 'rgba(184,148,91,.55)', '--g1': '#a98446', '--g2': '#e9d3a0', '--btn-bg': '#2e2a24', '--btn-fg': '#faf8f3' } },
      { id: 'platinum', name: ['White & platinum', 'Putih & platinum'], sw: ['#ffffff', '#a7aab0', '#26282c'], vars: { '--bg': '#ffffff', '--ink': '#26282c', '--soft': '#7a7d84', '--accent': '#9a9ea6', '--line': 'rgba(150,154,162,.6)', '--g1': '#8b8f97', '--g2': '#e4e6ea', '--btn-bg': '#26282c', '--btn-fg': '#fff' } },
      { id: 'greige', name: ['Greige & black', 'Kelabu kuning & hitam'], sw: ['#ece6dc', '#1d1b18', '#b09468'], vars: { '--bg': '#ece6dc', '--ink': '#1d1b18', '--soft': '#6e675d', '--accent': '#a88b5c', '--line': 'rgba(29,27,24,.35)', '--g1': '#8f7448', '--g2': '#dcc394', '--btn-bg': '#1d1b18', '--btn-fg': '#ece6dc' } }
    ],
    fonts: [
      { id: 'italiana', name: 'Italiana · Jost', script: E.FONT.bodoni, display: E.FONT.italiana, body: E.FONT.jost, scale: .92 },
      { id: 'cormorant', name: 'Cormorant · Jost', script: E.FONT.cormorant, display: E.FONT.cormorant, body: E.FONT.jost, scale: .95 },
      { id: 'bodoni', name: 'Bodoni Moda · Jost', script: E.FONT.bodoni, display: E.FONT.bodoni, body: E.FONT.jost, scale: .86 }
    ],
    decor: [{ id: 'border', name: ['Gold border', 'Bingkai emas'], on: true }, { id: 'monogram', name: ['Monogram', 'Monogram'], on: true }, { id: 'shimmer', name: ['Gold shimmer', 'Kilauan emas'], on: true }],
    cover(c) { return `<div class="ml-cv">${mono(c)}<p class="ml-small">${c.e.title}</p></div>`; },
    hero(c) {
      const d = c.date;
      return `<div class="ab ml-bg"></div>
        <i class="ab ml-b t"></i><i class="ab ml-b b"></i><i class="ab ml-b l"></i><i class="ab ml-b r"></i>
        <div class="ml-in">
          ${mono(c)}
          <p class="ml-small ml-k">${c.e.title}</p>
          <h1 class="ml-names"><span class="ml-n" data-fit>${c.e.b}</span><span class="ml-amp">&amp;</span><span class="ml-n" data-fit>${c.e.g}</span></h1>
          <i class="ml-hr"></i>
          <p class="ml-date">${d ? `<span class="ml-small">${c.esc(d.wd)}</span><b class="ml-gold">${c.esc(d.dot)}</b>` : `<b>${c.esc(c.s.placeDate)}</b>`}</p>
          ${c.time ? `<p class="ml-small ml-t">${c.e.time}</p>` : ''}${c.d.venue ? `<p class="ml-venue">${c.e.venue}</p>` : ''}
        </div>`;
    },
    body(c) { return c.b.standard('<i class="ml-hr" data-r></i>').replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('ml-photo')}<div class="ekb-couple"`); },
    intro: [
      { s: '.ml-b.t,.ml-b.b', fx: 'growX', at: 100, d: 1800, e: 'io' },
      { s: '.ml-b.l,.ml-b.r', fx: 'grow', at: 300, d: 1800, e: 'io' },
      { s: '.ml-mono svg', fx: 'draw', at: 600, d: 1800, e: 'io' },
      { s: '.ml-mono span', fx: 'blur', at: 1400, d: 1300, st: 250 },
      { s: '.ml-mono i', fx: 'fade', at: 1600, d: 800 },
      { s: '.ml-k', fx: 'track', from: '.9em', at: 1900, d: 1600 },
      { s: '.ml-n', fx: 'letters', at: 2400, d: 900, lst: 55, st: 900, k: [{ opacity: 0, filter: 'blur(4px)' }, { opacity: 1, filter: 'blur(0)' }] },
      { s: '.ml-amp', fx: 'fade', at: 3000, d: 1200 },
      { s: '.ml-hr', fx: 'growX', at: 3900, d: 1000 },
      { s: '.ml-date,.ml-t,.ml-venue', fx: 'fade', at: 4200, d: 1300, st: 250 }
    ],
    reveal: { fx: 'fade', d: 1400 }
  });
})(window.NMEkad);
