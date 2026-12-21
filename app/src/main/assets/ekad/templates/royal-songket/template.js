/* Royal Songket: emerald cloth woven with gold songket motifs, pucuk rebung borders,
   a Malay ornamental arch. Gold lights up thread by thread. */
(function (E) {
  const f1 = E.f1;
  function gold(u) {
    return `<linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="rs-g1"/><stop offset=".35" class="rs-g2"/><stop offset=".55" class="rs-g3"/><stop offset=".75" class="rs-g2"/><stop offset="1" class="rs-g1"/></linearGradient>`;
  }
  /* Woven field: diamond lattice with bunga tabur (scattered flowers). */
  function field(u) {
    const flower = `<g transform="translate(20 20)">${E.ring(4, '<path d="M0 0C-3-3-3-7 0-9C3-7 3-3 0 0Z"/>', 45)}<circle r="1.3"/></g>`;
    return `<pattern id="${u}p" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 20L20 0 40 20 20 40Z" fill="none" stroke="url(#${u}g)" stroke-width=".6"/><g fill="url(#${u}g)">${flower}</g><g fill="url(#${u}g)" transform="translate(-20 -20)">${flower}</g><g fill="url(#${u}g)" transform="translate(20 20)">${flower}</g></pattern>`;
  }
  /* Pucuk rebung band: tall triangles with chevrons. */
  function band(u, w, flip) {
    let tri = '';
    for (let x = 0; x < w; x += 30) {
      tri += `<g transform="translate(${x} 0)"><path d="M0 64L15 8 30 64Z" class="rs-tri"/><path d="M6 64L15 30 24 64M10 64L15 44 20 64" class="rs-chev"/><path d="M15 8V0" class="rs-chev"/><circle cx="15" cy="3" r="2" class="rs-dotg"/></g>`;
    }
    return `<svg class="ab rs-band ${flip ? 'b' : 't'}" viewBox="0 0 ${w} 84" preserveAspectRatio="xMidYMid slice"><defs>${gold(u)}</defs><g class="rs-bandin"><rect y="66" width="${w}" height="2" class="rs-gfill"/><rect y="72" width="${w}" height="1" class="rs-gfill"/><path d="${Array.from({ length: Math.ceil(w / 12) }, (_, i) => `M${i * 12} 78l6-4 6 4-6 4z`).join('')}" class="rs-gfill" opacity=".8"/>${tri}</g></svg>`;
  }
  const scroll = 'M0 0C8-18 30-22 40-10C48 0 40 12 30 8C23 5 26-4 32-2M0 0C-6 12-2 26 12 30';
  function frame(u) {
    const outer = 'M24 452V190C24 128 64 92 112 82C126 50 150 30 150 30C150 30 174 50 188 82C236 92 276 128 276 190V452Z';
    const inner = 'M36 452V194C36 140 72 108 118 98C130 70 150 52 150 52C150 52 170 70 182 98C228 108 264 140 264 194V452Z';
    return `<svg class="ab rs-frame" viewBox="0 0 300 470"><defs>${gold(u)}</defs>
      <path d="${outer}" class="rs-panel"/>
      <path d="${outer}" class="rs-ln"/><path d="${inner}" class="rs-ln thin"/>
      <g class="rs-orn"><g transform="translate(112 84) rotate(200) scale(.8)"><path d="${scroll}" class="rs-ln"/></g><g transform="translate(188 84) scale(-.8 .8) rotate(200)"><path d="${scroll}" class="rs-ln"/></g>
      <g transform="translate(36 200) rotate(-90) scale(.7)"><path d="${scroll}" class="rs-ln"/></g><g transform="translate(264 200) scale(-1 1) rotate(-90) scale(.7)"><path d="${scroll}" class="rs-ln"/></g></g>
      <g class="rs-fin" transform="translate(150 26)"><g class="rs-finin">${E.ring(8, '<path d="M0 0C-3-5-2-11 0-14C2-11 3-5 0 0Z" class="rs-gfill"/>', 0)}<circle r="3.2" class="rs-emer"/></g></g>
      <g class="rs-dia" transform="translate(150 452)"><path d="M0-10L10 0 0 10-10 0Z" class="rs-gfill"/><path d="M-60 0H-14M14 0H60" class="rs-ln"/></g></svg>`;
  }
  E.register({
    id: 'royal-songket', name: ['Royal Songket', 'Songket Diraja'], collection: 'B', cats: ['malay', 'luxury'],
    desc: ['Deep emerald woven with gold songket motifs, pucuk rebung borders and a Malay ornamental arch.', 'Zamrud pekat bertenun motif songket emas, sempadan pucuk rebung dan gerbang ukiran Melayu.'],
    anim: ['Songket threads reveal from the centre and gold ornaments light up', 'Benang songket terserlah dari tengah dan ukiran emas bercahaya'],
    themeColor: '#0f3a2d', pageBg: '#0a271e', open: 'doors', openDur: 1500, playAt: 700,
    palettes: [
      { id: 'emerald', name: ['Emerald & gold', 'Zamrud & emas'], sw: ['#0f3a2d', '#d8b46a', '#f5ecd7'], vars: { '--bg': '#0f3a2d', '--bg2': '#155141', '--ink': '#f5ecd7', '--soft': '#d6cbb0', '--accent': '#e0bf78', '--line': 'rgba(224,191,120,.45)', '--g1': '#a87b33', '--g2': '#e7c77f', '--g3': '#fbeab4', '--btn-bg': '#d8b46a', '--btn-fg': '#0f3a2d' } },
      { id: 'maroon', name: ['Royal maroon', 'Merah diraja'], sw: ['#4d1221', '#d8b46a', '#f7ead6'], vars: { '--bg': '#4d1221', '--bg2': '#661a2d', '--ink': '#f7ead6', '--soft': '#e0c9bd', '--accent': '#e2bf78', '--line': 'rgba(226,191,120,.45)', '--g1': '#a57632', '--g2': '#e6c47c', '--g3': '#fbe8b4', '--btn-bg': '#e2bf78', '--btn-fg': '#4d1221' } },
      { id: 'navy', name: ['Royal navy', 'Biru diraja'], sw: ['#14223f', '#d6b56f', '#f2ead9'], vars: { '--bg': '#14223f', '--bg2': '#1d3159', '--ink': '#f2ead9', '--soft': '#cfd2da', '--accent': '#dcbc77', '--line': 'rgba(220,188,119,.45)', '--g1': '#a07a38', '--g2': '#e3c582', '--g3': '#f8e9bb', '--btn-bg': '#dcbc77', '--btn-fg': '#14223f' } }
    ],
    fonts: [
      { id: 'cinzel', name: 'Cinzel · Pinyon · Cormorant', script: E.FONT.pinyon, display: E.FONT.cinzel, body: E.FONT.cormorant, scale: 1 },
      { id: 'vibes', name: 'Great Vibes · Cormorant', script: E.FONT.greatvibes, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: 1.04 },
      { id: 'marcellus', name: 'Marcellus · Parisienne', script: E.FONT.parisienne, display: E.FONT.marcellus, body: E.FONT.cormorant, scale: 1 }
    ],
    decor: [{ id: 'pattern', name: ['Songket weave', 'Tenunan songket'], on: true }, { id: 'bands', name: ['Pucuk rebung borders', 'Sempadan pucuk rebung'], on: true }, { id: 'shimmer', name: ['Gold shimmer', 'Kilauan emas'], on: true }],
    cover(c) {
      const u = c.uid + 'c';
      const door = side => `<div class="rs-door" data-part="${side}"><svg class="ab rs-pat" preserveAspectRatio="xMidYMid slice" viewBox="0 0 240 760"><defs>${gold(u + side)}${field(u + side)}</defs><rect width="240" height="760" fill="url(#${u + side}p)"/></svg><i class="rs-edge"></i></div>`;
      return door('l') + door('r') + `<div class="rs-seal" data-fade><svg viewBox="-60 -60 120 120"><defs>${gold(u)}</defs><circle r="54" class="rs-sealbg"/><circle r="54" class="rs-ln"/><circle r="48" class="rs-ln thin"/>${E.ring(12, '<path d="M0-40C-3-45-2-50 0-53C2-50 3-45 0-40Z" class="rs-gfill"/>', 0)}</svg><span>${c.esc(c.names.i1)}<i>&amp;</i>${c.esc(c.names.i2)}</span></div><p class="rs-cv-t" data-fade>${c.e.title}</p>`;
    },
    hero(c) {
      const u = c.uid, d = c.date;
      return `<div class="ab rs-bg"></div>
        <svg class="ab rs-field" preserveAspectRatio="xMidYMid slice" viewBox="0 0 390 760"><defs>${gold(u)}${field(u)}<radialGradient id="${u}fade"><stop offset=".3" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="${u}m"><rect width="390" height="760" fill="url(#${u}fade)"/></mask></defs><rect width="390" height="760" fill="url(#${u}p)" mask="url(#${u}m)"/></svg>
        ${band(u + 't', 420, false)}${band(u + 'b', 420, true)}
        ${frame(u)}
        <div class="ab rs-sweep"></div>
        <div class="rs-text">
          ${c.d.bismillah ? `<p class="rs-bism" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>` : ''}
          <p class="rs-kick">${c.e.title}</p>
          <h1 class="rs-names"><span class="rs-n rs-n1" data-fit>${c.e.b}</span><span class="rs-amp">&amp;</span><span class="rs-n rs-n2" data-fit>${c.e.g}</span></h1>
          <svg class="rs-rule" viewBox="0 0 140 12"><defs>${gold(u + 'r')}</defs><path d="M0 6H56M84 6H140" stroke="url(#${u}rg)"/><path d="M70 0L76 6 70 12 64 6Z" fill="url(#${u}rg)"/></svg>
          <p class="rs-date">${d ? `<span>${c.esc(d.wd)}</span>${c.esc(d.d)} ${c.esc(d.m)} ${c.esc(d.y)}` : c.esc(c.s.placeDate)}</p>
          ${c.time ? `<p class="rs-time">${c.e.time}</p>` : ''}${c.d.venue ? `<p class="rs-venue">${c.e.venue}</p>` : ''}
        </div>`;
    },
    body(c) {
      const div = `<svg class="rs-div" data-r viewBox="0 0 160 20" aria-hidden="true"><path d="M0 10H60M100 10H160"/><path d="M80 2L88 10 80 18 72 10Z" class="f"/><path d="M66 10L70 6 74 10 70 14ZM86 10L90 6 94 10 90 14Z" class="f"/></svg>`;
      return c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('rs-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.rs-bg', fx: 'fade', at: 0, d: 600 },
      { s: '.rs-field', fx: 'wipeC', at: 100, d: 2200, e: 'io' },
      { s: '.rs-band', fx: 'wipeC', at: 300, d: 1600, e: 'io' },
      { s: '.rs-panel', fx: 'fade', at: 500, d: 1200 },
      { s: '.rs-frame .rs-ln', fx: 'draw', at: 600, d: 2000, e: 'io' },
      { s: '.rs-fin', fx: 'spin', rot: -180, at: 1700, d: 1400, e: 'out' },
      { s: '.rs-dia', fx: 'zoom', from: .2, at: 1900, d: 900 },
      { s: '.rs-bism', fx: 'blur', at: 1500, d: 1000 },
      { s: '.rs-kick', fx: 'track', from: '.9em', at: 1700, d: 1400 },
      { s: '.rs-n1', fx: 'blur', b: 10, at: 2200, d: 1500 },
      { s: '.rs-amp', fx: 'zoom', from: .4, at: 2900, d: 800 },
      { s: '.rs-n2', fx: 'blur', b: 10, at: 3100, d: 1500 },
      { s: '.rs-rule', fx: 'growX', at: 3800, d: 900 },
      { s: '.rs-date,.rs-time,.rs-venue', fx: 'rise', at: 4000, d: 900, st: 150 }
    ],
    reveal: { fx: 'blur', b: 6, d: 1100 }
  });
})(window.NMEkad);
