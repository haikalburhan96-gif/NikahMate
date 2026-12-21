/* Classic Arch: kal's design. One tall card under a fine double arch, small
   flowers down both sides, every detail on the card itself and a quiet couple
   figure at the foot. Its three looks (botanical, songket, kampung) are palettes. */
(function (E) {
  const fl = (cls) => `<svg viewBox="-12 -12 24 24" class="ca-fl ${cls || ''}" aria-hidden="true"><g>${[0, 72, 144, 216, 288].map(r => `<ellipse cx="0" cy="-5.6" rx="4" ry="5.6" transform="rotate(${r})"/>`).join('')}</g><circle r="2.6" class="ca-fc"/></svg>`;
  const side = (k) => `<div class="ab ca-side ${k}">${[0, 1, 2, 3].map(i => fl(i % 2 ? 'alt' : '')).join('')}</div>`;
  const orn = (k) => `<div class="ab ca-orn ${k}" aria-hidden="true"><span>✧</span><svg viewBox="0 0 24 24"><path d="M12 20c-5-3-8-6-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4-3 7-8 10z"/></svg><span>✧</span></div>`;
  const couple = () => `<div class="ca-couple" aria-hidden="true"><i class="ca-sun"></i><div class="ca-g"><i class="ca-head"></i><i class="ca-songkok"></i><i class="ca-body"></i></div><div class="ca-bd"><i class="ca-veil"></i><i class="ca-body"></i></div><i class="ca-house"></i><i class="ca-ground"></i></div>`;
  E.register({
    id: 'classic-arch', name: ['Classic Arch', 'Gerbang Klasik'], collection: 'B', cats: ['malay', 'botanical'],
    desc: ['A tall card under a fine double arch, with every detail on one page and a small couple figure at the foot.', 'Kad tinggi di bawah gerbang berganda yang halus, semua butiran dalam satu halaman dan figura pasangan di kaki kad.'],
    anim: ['The arch draws open from the top, flowers bloom down the sides, text rises line by line', 'Gerbang terlukis dari atas, bunga mekar di tepi, teks naik baris demi baris'],
    themeColor: '#f8f0e3', pageBg: '#efe9df', open: 'lift', openDur: 1000, playAt: 350,
    palettes: [
      { id: 'botanical', name: ['Botanical cream', 'Krim botanikal'], sw: ['#f8f0e3', '#9b6e60', '#64734f'], vars: { '--bg': '#f8f0e3', '--ink': '#51452f', '--soft': '#81765f', '--accent': '#9b6e60', '--gold': '#a78645', '--leaf': '#64734f', '--line': 'rgba(182,155,105,.8)', '--card': 'transparent', '--card-ink': 'var(--ink)', '--btn-bg': '#6d7655', '--btn-fg': '#fff' } },
      { id: 'songket', name: ['Royal songket', 'Songket diraja'], sw: ['#123d2e', '#d7b45d', '#f4e8c9'], vars: { '--bg': '#123d2e', '--ink': '#f4e5bd', '--soft': '#c9b88c', '--accent': '#f1d58a', '--gold': '#d7b45d', '--leaf': '#d2b66c', '--line': 'rgba(215,180,93,.7)', '--card': '#f4e8c9', '--card-ink': '#234332', '--btn-bg': '#d7b45d', '--btn-fg': '#123d2e' } },
      { id: 'kampung', name: ['Kampung sand', 'Pasir kampung'], sw: ['#f2e2c2', '#53643b', '#99713d'], vars: { '--bg': '#f2e2c2', '--ink': '#51452f', '--soft': '#7d6d52', '--accent': '#53643b', '--gold': '#99713d', '--leaf': '#53643b', '--line': 'rgba(153,113,61,.6)', '--card': 'transparent', '--card-ink': 'var(--ink)', '--btn-bg': '#53643b', '--btn-fg': '#fff' } }
    ],
    fonts: [
      { id: 'greatvibes', name: 'Great Vibes · Cormorant', script: E.FONT.greatvibes, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: 1 },
      { id: 'parisienne', name: 'Parisienne · Playfair', script: E.FONT.parisienne, display: E.FONT.playfair, body: E.FONT.cormorant, scale: .9 },
      { id: 'pinyon', name: 'Pinyon Script · Lora', script: E.FONT.pinyon, display: E.FONT.lora, body: E.FONT.lora, scale: .92 }
    ],
    decor: [{ id: 'flowers', name: ['Side flowers', 'Bunga tepi'], on: true }, { id: 'arch', name: ['Arch frame', 'Bingkai gerbang'], on: true }, { id: 'couple', name: ['Couple figure', 'Figura pasangan'], on: true }],
    cover(c) {
      return `<div class="ab ca-grain"></div><div class="ab ca-arch"></div>${orn('t')}
        <div class="ca-cv"><p class="ca-k">${c.L('WITH GRATITUDE', 'DENGAN PENUH KESYUKURAN')}</p><p class="ca-title">${c.e.title}</p>
        <p class="ca-cvn"><span>${c.e.b}</span><i>&amp;</i><span>${c.e.g}</span></p><p class="ca-k">${c.date ? c.esc(c.date.dot) : ''}</p></div>`;
    },
    hero(c) {
      const d = c.date, L = c.L, dd = c.d;
      const cell = (k, v, cls) => v ? `<div class="${cls || ''}"><small>${k}</small><strong>${v}</strong></div>` : '';
      return `<div class="ab ca-grain"></div><div class="ab ca-arch"></div>${orn('t')}${side('l')}${side('r')}
        <div class="ca-in">
          ${dd.bismillah ? `<p class="ca-bism" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>` : ''}
          <p class="ca-k">${L('WITH GRATITUDE', 'DENGAN PENUH KESYUKURAN')}</p>
          <h2 class="ca-title">${c.e.title}</h2>
          <div class="ca-div" aria-hidden="true">❧</div>
          <p class="ca-msg">${c.nl2br(dd.intro)}</p>
          <h1 class="ca-names"><span data-fit>${c.e.b}</span><i>&amp;</i><span data-fit>${c.e.g}</span></h1>
          <div class="ca-det">
            ${d ? cell(L('DAY', 'HARI'), c.esc(d.wd)) + cell(L('DATE', 'TARIKH'), `${c.esc(d.d)} ${c.esc(d.m)} ${c.esc(d.y)}`) : cell(L('DATE', 'TARIKH'), c.esc(c.s.placeDate), 'w')}
            ${cell(L('TIME', 'MASA'), c.e.time, 'w')}
            ${(dd.venue || dd.address) ? `<div class="w"><small>${L('PLACE', 'TEMPAT')}</small>${dd.venue ? `<strong>${c.e.venue}</strong>` : ''}${dd.address ? `<span>${c.nl2br(dd.address)}</span>` : ''}</div>` : ''}
          </div>
          <p class="ca-close">${c.nl2br(dd.closing)}</p>
          ${c.maps.maps ? `<a class="ca-map" href="${c.esc(c.maps.maps)}" target="_blank" rel="noopener">⌖ ${L('See location', 'Lihat lokasi')}</a>` : ''}
          ${couple()}
        </div>`;
    },
    body(c) {
      const b = c.b, x = [b.salam() + b.hosts(), b.photo('ca-photo'), b.programme(), b.countdown(), b.contacts() + b.actions(), b.sign()];
      return x.filter(s => s.replace(/\s/g, '')).map(s => `<section class="ekb-sec">${s}</section>`).join('<div class="ca-div" data-r aria-hidden="true">❧</div>');
    },
    intro: [
      { s: '.ca-arch', fx: 'wipeDown', at: 0, d: 1800, e: 'io' },
      { s: '.ca-orn', fx: 'drop', at: 200, d: 900 },
      { s: '.ca-side .ca-fl', fx: 'bloom', at: 400, d: 1100, st: 120 },
      { s: '.ca-in>*:not(.ca-couple)', fx: 'rise', y: 12, at: 300, d: 800, st: 160 },
      { s: '.ca-couple', fx: 'rise', y: 24, at: 1800, d: 1100 }
    ],
    reveal: { fx: 'rise', d: 900 }
  });
})(window.NMEkad);
