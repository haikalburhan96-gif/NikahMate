/* Pastel Dream: a soft watercolour sky in dusty pink and lavender, a delicate
   wildflower wreath, drifting petals and sparkles. Opens from a sealed envelope. */
(function (E) {
  const f1 = E.f1;
  const blossom = (s, k) => `<g transform="scale(${s})"><g class="pd-bl">${E.ring(5, `<ellipse cy="-4.6" rx="3.4" ry="4.6" class="pd-c${k}"/>`, 0)}<circle r="1.6" class="pd-ctr"/></g></g>`;
  function lavender(len) {
    let b = ''; for (let i = 0; i < 7; i++) { const y = -len * .45 - i * len * .08; b += `<ellipse cx="${i % 2 ? 2 : -2}" cy="${f1(y)}" rx="2" ry="3.4" transform="rotate(${i % 2 ? 20 : -20} ${i % 2 ? 2 : -2} ${f1(y)})" class="pd-lav"/>`; }
    return `<g class="pd-sprig" data-o="b"><path d="M0 0Q2 ${f1(-len * .5)} 0 ${f1(-len)}" class="pd-stem"/>${b}</g>`;
  }
  function wreath(cx, cy, R, seed) {
    const r = E.rng(seed); let stems = '', items = '';
    stems += `<circle cx="${cx}" cy="${cy}" r="${R}" class="pd-ring"/><circle cx="${cx}" cy="${cy}" r="${R + 6}" class="pd-ring thin"/>`;
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * Math.PI * 2 - Math.PI / 2, onTop = Math.sin(a) < -.75; if (onTop && i % 2) continue;
      const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, deg = a * 180 / Math.PI + 90 + (i % 2 ? 40 : -40);
      if (i % 3 === 0) items += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})">${lavender(26 + r() * 10)}</g>`;
      else if (i % 3 === 1) items += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})"><g class="pd-sprig" data-o="b"><path d="${E.leaf(16 + r() * 6, 5)}" class="pd-lf"/></g></g>`;
      if (i % 2 === 0 && !onTop) items += `<g transform="translate(${f1(x + r() * 10 - 5)} ${f1(y + r() * 10 - 5)})">${blossom(.9 + r() * .6, 1 + (i % 3))}</g>`;
      if (i % 4 === 1) items += `<circle cx="${f1(x + r() * 18 - 9)}" cy="${f1(y + r() * 18 - 9)}" r="${f1(1.3 + r())}" class="pd-dot"/>`;
    }
    return `<g class="pd-wreath">${stems}${items}</g>`;
  }
  const sparkles = n => E.particles(n, 'pd-sp', 44);
  const petals = n => E.particles(n, 'pd-pt', 55);
  E.register({
    id: 'pastel-dream', name: ['Pastel Dream', 'Impian Pastel'], collection: 'D', cats: ['romantic'],
    desc: ['A soft watercolour sky in dusty pink and lavender with a delicate wildflower wreath.', 'Langit cat air lembut merah jambu pudar dan lavender dengan kalungan bunga liar yang halus.'],
    anim: ['Watercolour washes bloom, the wreath grows, petals and sparkles drift', 'Calitan cat air berkembang, kalungan tumbuh, kelopak dan kilauan berterbangan'],
    themeColor: '#f6ecf0', pageBg: '#ebdde6', open: 'envelope', openDur: 1500, playAt: 900,
    palettes: [
      { id: 'dream', name: ['Pink & lavender', 'Merah jambu & lavender'], sw: ['#fbf3f2', '#e3b9c4', '#c2b1db'], vars: { '--bg': '#fbf4f2', '--ink': '#5b4260', '--soft': '#86728a', '--accent': '#b9849a', '--line': 'rgba(185,132,154,.35)', '--w1': 'rgba(234,190,204,.75)', '--w2': 'rgba(200,184,230,.7)', '--w3': 'rgba(253,231,214,.8)', '--c1': '#f2c6d1', '--c2': '#d7c7ee', '--c3': '#fff', '--lav': '#b6a1d9', '--lf': '#b8c8b2', '--env': '#efd8de', '--env2': '#e5c5cf', '--seal': '#b9849a', '--btn-bg': '#a5788f' } },
      { id: 'lilac', name: ['Lilac mist', 'Kabus ungu'], sw: ['#f6f3fb', '#c9b9e6', '#a7c0d6'], vars: { '--bg': '#f7f4fb', '--ink': '#45406a', '--soft': '#77738f', '--accent': '#8d84bf', '--line': 'rgba(141,132,191,.35)', '--w1': 'rgba(206,192,238,.75)', '--w2': 'rgba(186,212,234,.7)', '--w3': 'rgba(246,226,236,.8)', '--c1': '#dccff3', '--c2': '#c3d8ee', '--c3': '#fff', '--lav': '#a493d6', '--lf': '#b5c6bd', '--env': '#e4ddf3', '--env2': '#d6cbee', '--seal': '#8d84bf', '--btn-bg': '#7c73ad' } },
      { id: 'peach', name: ['Peach blush', 'Pic lembut'], sw: ['#fdf5ef', '#f3c1ad', '#e8c6d6'], vars: { '--bg': '#fdf6f0', '--ink': '#6a4447', '--soft': '#8f7270', '--accent': '#d29179', '--line': 'rgba(210,145,121,.35)', '--w1': 'rgba(247,197,177,.75)', '--w2': 'rgba(236,196,216,.7)', '--w3': 'rgba(253,236,208,.8)', '--c1': '#f8cdb9', '--c2': '#f1cfe0', '--c3': '#fff', '--lav': '#d9a7c2', '--lf': '#bccab0', '--env': '#f6ddd0', '--env2': '#efcdbd', '--seal': '#d29179', '--btn-bg': '#c07e68' } }
    ],
    fonts: [
      { id: 'allura', name: 'Allura · Cormorant', script: E.FONT.allura, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: 1.05 },
      { id: 'parisienne', name: 'Parisienne · Lora', script: E.FONT.parisienne, display: E.FONT.lora, body: E.FONT.lora, scale: .94 },
      { id: 'sacramento', name: 'Sacramento · Jost', script: E.FONT.sacramento, display: E.FONT.jost, body: E.FONT.jost, scale: .9 }
    ],
    decor: [{ id: 'wreath', name: ['Flower wreath', 'Kalungan bunga'], on: true }, { id: 'petals', name: ['Petals and sparkles', 'Kelopak dan kilauan'], on: true }],
    cover(c) {
      return `<div class="ab pd-sky"></div><div class="pd-env"><div class="pd-back"></div><div class="pd-card"><p>${c.e.title}</p><b>${c.e.b} &amp; ${c.e.g}</b></div><div class="pd-front"></div><p class="pd-addr">${c.e.b} &amp; ${c.e.g}</p><div class="pd-flap" data-part="flap"></div><div class="pd-seal"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></div></div><p class="pd-cv-to" data-fade>${c.date ? c.esc(c.date.full) : ''}</p>`;
    },
    hero(c) {
      const d = c.date;
      return `<div class="ab pd-sky"></div><div class="ab pd-wash"><i class="w1"></i><i class="w2"></i><i class="w3"></i><i class="w4"></i></div>
        <svg class="ab pd-art" viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice">${wreath(195, 340, 150, 6)}</svg>
        <div class="ab pd-float">${petals(10)}${sparkles(14)}</div>
        <div class="pd-in">
          <p class="pd-k">${c.e.title}</p>
          <h1 class="pd-names"><span class="pd-n" data-fit>${c.e.b}</span><span class="pd-amp">&amp;</span><span class="pd-n" data-fit>${c.e.g}</span></h1>
          <p class="pd-date">${d ? `${c.esc(d.wd)}, ${c.esc(d.d)} ${c.esc(d.m)} ${c.esc(d.y)}` : c.esc(c.s.placeDate)}</p>
          ${c.time ? `<p class="pd-time">${c.e.time}</p>` : ''}
        </div>
        ${c.d.venue ? `<p class="pd-venue">${c.e.venue}</p>` : ''}`;
    },
    body(c) {
      const div = `<svg class="pd-div" data-r viewBox="-40 -14 80 28" aria-hidden="true">${blossom(1, 1)}<g transform="translate(-16 2)">${blossom(.6, 2)}</g><g transform="translate(16 2)">${blossom(.6, 2)}</g><circle cx="-28" cy="0" r="1.3" class="pd-dot"/><circle cx="28" cy="0" r="1.3" class="pd-dot"/></svg>`;
      return `<div class="ab pd-float pd-bf">${sparkles(8)}</div>` + c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('pd-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.pd-sky', fx: 'fade', at: 0, d: 800 },
      { s: '.pd-wash i', fx: 'zoom', from: .4, at: 100, d: 2200, st: 220, e: 'out' },
      { s: '.pd-ring', fx: 'draw', at: 600, d: 2000, e: 'io' },
      { s: '.pd-sprig', fx: 'grow', o: 'b', at: 1000, d: 700, st: 30 },
      { s: '.pd-wreath .pd-bl', fx: 'bloom', at: 1300, d: 900, st: 45, e: 'back' },
      { s: '.pd-wreath .pd-dot', fx: 'pop', at: 1600, d: 400, st: 40 },
      { s: '.pd-k', fx: 'blur', at: 1700, d: 1100 },
      { s: '.pd-n', fx: 'blur', b: 10, at: 2100, d: 1500, st: 600 },
      { s: '.pd-amp', fx: 'fade', at: 2600, d: 900 },
      { s: '.pd-date,.pd-time,.pd-venue', fx: 'rise', at: 3300, d: 1000, st: 180 }
    ],
    reveal: { fx: 'blur', b: 5, d: 1100 }
  });
})(window.NMEkad);
