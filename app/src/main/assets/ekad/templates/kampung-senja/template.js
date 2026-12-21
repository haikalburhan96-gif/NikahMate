/* Kampung Senja: kal's painted design. A watercolour kampung at sunset (wooden
   house, coconut palms, the couple walking home) under a carved gold arch. The
   painting is one image (scene.jpg); every word on it is live text. The sun and
   the house lamp glow, petals drift down and warm light motes float up. */
(function (E) {
  /* The painting is drawn in an SVG with the image's own size, so the glows sit
     on the sun and the lamp at any screen size ("slice" crops the sides). */
  const W = 941, H = 1672;
  const art = (u) => `<div class="ab kp-art"><svg class="kp-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><radialGradient id="${u}g"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd27a" stop-opacity=".5"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient></defs>
      <image href="${E.base}templates/kampung-senja/scene.jpg" width="${W}" height="${H}"/>
      <g class="kp-glows"><circle class="kp-sun" cx="236" cy="1082" r="120" fill="url(#${u}g)"/><circle class="kp-lamp" cx="677" cy="1158" r="34" fill="url(#${u}g)"/><circle class="kp-lamp l2" cx="440" cy="1196" r="26" fill="url(#${u}g)"/></g>
    </svg></div>`;
  const fx = (seed) => `<div class="ab kp-fx" aria-hidden="true">${E.particles(7, 'kp-petal', seed)}${E.particles(10, 'kp-mote', seed + 11)}</div>`;
  E.register({
    id: 'kampung-senja', name: ['Kampung Senja', 'Kampung Senja'], collection: 'D', cats: ['malay', 'romantic'],
    desc: ['A painted kampung at sunset under a carved gold arch: wooden house, coconut palms and the couple walking home.', 'Lukisan kampung waktu senja di bawah gerbang ukiran emas: rumah kayu, pohon kelapa dan pasangan pulang ke rumah.'],
    anim: ['The painting comes into focus, the sun and lamps glow, the words rise one by one and petals drift down', 'Lukisan menjadi jelas, matahari dan pelita bercahaya, kata-kata naik satu demi satu dan kelopak bunga berguguran'],
    themeColor: '#f3dcb3', pageBg: '#e9d6b8', open: 'lift', openDur: 1100, playAt: 350,
    palettes: [
      { id: 'padi', name: ['Padi green', 'Hijau padi'], sw: ['#f4e4c5', '#34451e', '#986b27'], vars: { '--bg': '#f6e9cf', '--bg2': '#ecd6ac', '--ink': '#3e3528', '--soft': '#6f5f43', '--title': '#34451e', '--names': '#435025', '--accent': '#986b27', '--line': '#a77a37', '--card': 'rgba(255,242,213,.66)', '--glow': '#fff4d9', '--btn-bg': '#4f5f2c', '--btn-fg': '#fff' } },
      { id: 'teak', name: ['Teak brown', 'Perang jati'], sw: ['#f4e4c5', '#5b3720', '#b07a3a'], vars: { '--bg': '#f6e9cf', '--bg2': '#ecd6ac', '--ink': '#3f2c1f', '--soft': '#755a40', '--title': '#5b3720', '--names': '#6a3f22', '--accent': '#b07a3a', '--line': '#b0824a', '--card': 'rgba(255,240,214,.68)', '--glow': '#fff2dc', '--btn-bg': '#6a3f22', '--btn-fg': '#fff' } },
      { id: 'rose', name: ['Sunset rose', 'Mawar senja'], sw: ['#f6e3d3', '#8d3b4a', '#c0794f'], vars: { '--bg': '#f8ebdd', '--bg2': '#efd5c2', '--ink': '#44302c', '--soft': '#7a5a52', '--title': '#8d3b4a', '--names': '#8d3b4a', '--accent': '#c0794f', '--line': '#c48a68', '--card': 'rgba(255,241,230,.68)', '--glow': '#fff2e6', '--btn-bg': '#8d3b4a', '--btn-fg': '#fff' } }
    ],
    fonts: [
      { id: 'greatvibes', name: 'Great Vibes · Playfair', script: E.FONT.greatvibes, display: E.FONT.playfair, body: E.FONT.cormorant, scale: 1 },
      { id: 'parisienne', name: 'Parisienne · Cormorant', script: E.FONT.parisienne, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: .9 },
      { id: 'sacramento', name: 'Sacramento · Lora', script: E.FONT.sacramento, display: E.FONT.lora, body: E.FONT.lora, scale: 1.05 }
    ],
    decor: [{ id: 'motion', name: ['Glowing sun and lamps', 'Matahari dan pelita bercahaya'], on: true }, { id: 'petals', name: ['Falling petals', 'Kelopak berguguran'], on: true }, { id: 'card', name: ['Details panel', 'Panel butiran'], on: true }],
    cover(c) {
      return `${art(c.uid + 'c')}<div class="ab kp-veil"></div>${fx(5)}
        <div class="kp-cv"><p class="kp-k">${c.L('WITH GRATITUDE', 'DENGAN PENUH KESYUKURAN')}</p><p class="kp-title">${c.e.title}</p>
        <p class="kp-names"><span>${c.e.b}</span><i>&amp;</i><span>${c.e.g}</span></p><p class="kp-k">${c.date ? c.esc(c.date.dot) : ''}</p></div>`;
    },
    hero(c) {
      const d = c.date, L = c.L, dd = c.d;
      const cell = (k, v, cls) => v ? `<div class="${cls || ''}"><small>${k}</small><strong>${v}</strong></div>` : '';
      return `${art(c.uid)}${fx(9)}
        <div class="kp-in">
          ${dd.bismillah ? `<p class="kp-bism" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>` : ''}
          <h2 class="kp-title">${c.e.title}</h2>
          <div class="kp-div" aria-hidden="true">❧</div>
          <p class="kp-msg">${c.nl2br(dd.intro)}</p>
          <h1 class="kp-names"><span data-fit>${c.e.b}</span><i>&amp;</i><span data-fit>${c.e.g}</span></h1>
          <div class="kp-det">
            ${d ? cell(L('DAY', 'HARI'), c.esc(d.wd)) + cell(L('DATE', 'TARIKH'), `${c.esc(d.d)} ${c.esc(d.m)} ${c.esc(d.y)}`) : cell(L('DATE', 'TARIKH'), c.esc(c.s.placeDate), 'w')}
            ${cell(L('TIME', 'MASA'), c.e.time, 'w')}
            ${(dd.venue || dd.address) ? `<div class="w"><small>${L('PLACE', 'TEMPAT')}</small>${dd.venue ? `<strong>${c.e.venue}</strong>` : ''}${dd.address ? `<span>${c.nl2br(dd.address)}</span>` : ''}</div>` : ''}
          </div>
          ${c.maps.maps ? `<a class="kp-map" href="${c.esc(c.maps.maps)}" target="_blank" rel="noopener">⌖ ${L('See location', 'Lihat lokasi')}</a>` : ''}
        </div>`;
    },
    body(c) {
      const b = c.b, x = [b.salam() + b.hosts(), b.photo('kp-photo'), b.programme(), b.countdown(), b.prayer() + b.contacts() + b.actions(), b.sign()];
      return x.filter(s => s.replace(/\s/g, '')).map(s => `<section class="ekb-sec">${s}</section>`).join('<div class="kp-div" data-r aria-hidden="true">❧</div>');
    },
    intro: [
      { s: '.kp-svg', k: [{ opacity: 0, transform: 'scale(1.08)', filter: 'blur(6px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], at: 0, d: 2200, e: 'out' },
      { s: '.kp-glows', fx: 'fade', at: 1400, d: 1600 },
      { s: '.kp-in>*', k: [{ opacity: 0, transform: 'translateY(10px)', filter: 'blur(2px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], at: 700, d: 900, st: 170 },
      { s: '.kp-fx', fx: 'fade', at: 1800, d: 1500 }
    ],
    reveal: { fx: 'rise', d: 900 }
  });
})(window.NMEkad);
