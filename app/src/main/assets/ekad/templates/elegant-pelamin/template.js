/* Elegant Pelamin: an illustrated Malay wedding dais with the bride and groom
   in traditional attire, floral cascades and glowing fairy lights. */
(function (E) {
  const f1 = E.f1;
  const flower = (s, k) => `<g transform="scale(${s})"><g class="pl-fl">${E.ring(5, `<path d="M0 0C-7-2-9-10-4-14C-1-16 1-16 4-14C9-10 7-2 0 0Z" class="pl-f${k}"/>`, 0)}<circle r="3" class="pl-fc"/></g></g>`;
  const leaf = (l, w) => `<path d="${E.leaf(l, w, w * .2)}" class="pl-lf"/>`;
  function cascade(x, y, flip, seed) {
    const r = E.rng(seed); let lv = '', fl = '';
    for (let i = 0; i < 12; i++) { const t = i / 11, px = x + (flip ? -1 : 1) * (Math.sin(t * 2.6) * 18), py = y + t * 230; lv += `<g transform="translate(${f1(px + r() * 16 - 8)} ${f1(py)}) rotate(${f1(r() * 360)})">${leaf(16 + r() * 8, 6)}</g>`; fl += `<g transform="translate(${f1(px + r() * 14 - 7)} ${f1(py + r() * 10)})">${flower(.75 + (1 - t) * .55 + r() * .2, 1 + (i % 3))}</g>`; }
    return `<g class="pl-casc">${lv}${fl}</g>`;
  }
  function stand(x, seed) {
    const r = E.rng(seed); let fl = '';
    for (let i = 0; i < 9; i++) { const a = r() * Math.PI, d = 8 + r() * 22; fl += `<g transform="translate(${f1(x + Math.cos(a) * d)} ${f1(352 - Math.sin(a) * d * .9)})">${flower(.8 + r() * .5, 1 + (i % 3))}</g>`; }
    return `<g class="pl-stand"><path d="M${x - 9} 400L${x - 5} 360H${x + 5}L${x + 9} 400Z" class="pl-gold"/><ellipse cx="${x}" cy="360" rx="16" ry="4" class="pl-gold"/>${[-24, -10, 10, 24].map((dx, i) => `<g transform="translate(${x + dx} 356) rotate(${dx * 2})">${leaf(26, 8)}</g>`).join('')}${fl}</g>`;
  }
  function bride(x) {
    return `<g transform="translate(${x} 394)"><g class="pl-bride">
      <path d="M-11-128C-24-110-26-60-30-18L-6-12Z" class="pl-veil"/>
      <path d="M-17-100C-22-70-30-30-36 0H36C30-30 22-70 17-100C10-106-10-106-17-100Z" class="pl-dress"/>
      <path d="M-36 0H36L35-6H-35Z" class="pl-trim"/><path d="M-6-96V-4M6-96V-4" class="pl-pleat"/>
      <path d="M-17-100C-24-86-22-70-8-62L-2-66C-10-74-12-86-10-98Z" class="pl-dress2"/><path d="M17-100C24-86 22-70 8-62L2-66C10-74 12-86 10-98Z" class="pl-dress2"/>
      <path d="M-15-120C-15-140 15-140 15-120L21-100C11-93-11-93-21-100Z" class="pl-hijab"/>
      <ellipse cx="0" cy="-119" rx="7" ry="8.6" class="pl-skin"/><path d="M-9-127C-4-133 4-133 9-127" class="pl-tiara"/><circle cx="0" cy="-132" r="1.8" class="pl-goldf"/>
      <g transform="translate(0 -62)">${flower(.8, 1)}<g transform="translate(-7 3)">${flower(.55, 2)}</g><g transform="translate(7 3)">${flower(.55, 3)}</g><path d="M-2 6C-4 16-2 24-6 32M2 6C4 18 2 26 6 34" class="pl-ribbon"/></g>
    </g></g>`;
  }
  function groom(x) {
    return `<g transform="translate(${x} 394)"><g class="pl-groom">
      <path d="M-12-40H-1V0H-12ZM1-40H12V0H1Z" class="pl-pants"/><path d="M-14 0H-1M1 0H14" class="pl-shoe"/>
      <path d="M-19-104C-22-90-22-72-21-52H21C22-72 22-90 19-104C12-108-12-108-19-104Z" class="pl-baju"/>
      <path d="M-19-102C-25-88-26-70-24-56L-19-56C-19-70-18-86-15-98Z" class="pl-baju2"/><path d="M19-102C25-88 26-70 24-56L19-56C19-70 18-86 15-98Z" class="pl-baju2"/>
      <path d="M0-104V-82" class="pl-collar"/>${[-98, -92, -86].map(y => `<circle cx="0" cy="${y}" r="1.1" class="pl-goldf"/>`).join('')}
      <path d="M-20-74H20L22-34H-22Z" class="pl-samping"/><path d="M-20-74H20M-22-34H22M-21-54H21" class="pl-sline"/>${[-14, -4, 6, 16].map(dx => `<path d="M${dx} -70l4 6-4 6-4-6z" class="pl-sline"/>`).join('')}
      <rect x="-4" y="-112" width="8" height="8" class="pl-skin"/><ellipse cx="0" cy="-119" rx="8.4" ry="10" class="pl-skin"/>
      <path d="M-9.6-122V-132C-9.6-136 9.6-136 9.6-132V-122Z" class="pl-songkok"/>
    </g></g>`;
  }
  function scene(u) {
    let bulbs = '', wire = '';
    const swag = (x0, x1, y, dip) => { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([x0 + (x1 - x0) * t, y + Math.sin(Math.PI * t) * dip]); } wire += `<path d="${E.curve(pts)}" class="pl-wire"/>`; pts.slice(1, -1).forEach(([x, y2]) => { bulbs += `<g transform="translate(${f1(x)} ${f1(y2 + 4)})"><g class="pl-bulb"><circle r="9" class="pl-halo"/><circle r="2.6" class="pl-light"/></g></g>`; }); };
    swag(-10, 130, 28, 34); swag(130, 260, 30, 28); swag(260, 400, 28, 34);
    return `<svg class="ab pl-scene" viewBox="0 0 390 440" preserveAspectRatio="xMidYMax meet"><defs>
      <linearGradient id="${u}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="pl-g1"/><stop offset=".5" class="pl-g2"/><stop offset="1" class="pl-g1"/></linearGradient>
      <radialGradient id="${u}glow"><stop offset="0" class="pl-gl1"/><stop offset="1" class="pl-gl2"/></radialGradient></defs>
      <ellipse cx="195" cy="250" rx="190" ry="170" fill="url(#${u}glow)" class="pl-aura"/>
      <g class="pl-back"><path d="M60 392V170C60 120 96 96 130 92C140 60 170 44 195 40C220 44 250 60 260 92C294 96 330 120 330 170V392Z" class="pl-panel"/>
      <path d="M60 392V170C60 120 96 96 130 92C140 60 170 44 195 40C220 44 250 60 260 92C294 96 330 120 330 170V392" class="pl-gline"/>
      <path d="M74 392V174C74 130 104 110 136 106C146 78 172 62 195 58C218 62 244 78 254 106C286 110 316 130 316 174V392" class="pl-gline thin"/>
      ${[110, 150, 195, 240, 280].map(x => `<path d="M${x} 130V380" class="pl-gline faint"/>`).join('')}
      <g transform="translate(195 34)"><g class="pl-crown">${E.ring(10, '<path d="M0 0C-3-6-2-13 0-16C2-13 3-6 0 0Z" class="pl-goldf"/>', 0)}<circle r="5" class="pl-goldf"/></g></g></g>
      <g class="pl-throne"><path d="M118 392V292C118 270 140 258 160 262C172 246 218 246 230 262C250 258 272 270 272 292V392Z" class="pl-seat"/><path d="M118 392V292C118 270 140 258 160 262C172 246 218 246 230 262C250 258 272 270 272 292V392" class="pl-gline"/></g>
      ${cascade(70, 96, false, 3)}${cascade(320, 96, true, 7)}
      <g class="pl-dais"><path d="M30 392H360L372 410H18Z" class="pl-step1"/><path d="M18 410H372L384 428H6Z" class="pl-step2"/><path d="M30 392H360M18 410H372" class="pl-gline"/></g>
      ${stand(44, 11)}${stand(346, 13)}
      <g transform="translate(196 396) scale(1.32) translate(-196 -396)"><g class="pl-couple">${bride(174)}${groom(219)}</g></g>
      <g class="pl-lights">${wire}${bulbs}</g></svg>`;
  }
  E.register({
    id: 'elegant-pelamin', name: ['Elegant Pelamin', 'Pelamin Anggun'], collection: 'B', cats: ['malay', 'romantic'],
    desc: ['An illustrated Malay wedding dais with the bride in hijab and the groom in songkok, flowers and fairy lights.', 'Ilustrasi pelamin dengan pengantin berhijab dan pengantin lelaki bersongkok, bunga dan lampu berkelip.'],
    anim: ['Curtains open, fairy lights glow one by one and the flowers bloom', 'Tirai terbuka, lampu menyala satu demi satu dan bunga berkembang'],
    themeColor: '#f6e6e4', pageBg: '#e8d2d0', open: 'curtain', openDur: 1600, playAt: 600,
    palettes: [
      { id: 'rose', name: ['Rose gold', 'Emas mawar'], sw: ['#f7ebe8', '#c98d93', '#c9a464'], vars: { '--bg': '#f7ebe8', '--bg2': '#ecd2d0', '--ink': '#5a3340', '--soft': '#86646c', '--accent': '#b9875a', '--line': 'rgba(185,135,90,.4)', '--g1': '#b9875a', '--g2': '#f1d8a2', '--panel': '#fff7f2', '--seat': '#f6e1dc', '--f1': '#fff', '--f2': '#f3c6cc', '--f3': '#e49aa6', '--lf': '#9db39a', '--curt': '#9c4f62', '--curt2': '#7d3a4d', '--dress': '#fffaf5', '--hijab': '#fbf1ea', '--baju': '#fbf4ea', '--samp': '#c99a58', '--btn-bg': '#a8566b' } },
      { id: 'ivory', name: ['Ivory & gold', 'Gading & emas'], sw: ['#f8f3ea', '#d9c28f', '#8c6a3a'], vars: { '--bg': '#f8f3ea', '--bg2': '#eee3cf', '--ink': '#4a3a28', '--soft': '#776650', '--accent': '#ad8746', '--line': 'rgba(173,135,70,.4)', '--g1': '#ad8746', '--g2': '#f2deaa', '--panel': '#fffcf6', '--seat': '#f5ead6', '--f1': '#fff', '--f2': '#f4e6cd', '--f3': '#e2c89a', '--lf': '#a3b49b', '--curt': '#8a6a3a', '--curt2': '#6c522c', '--dress': '#fffdf8', '--hijab': '#fbf6ec', '--baju': '#f9f3e6', '--samp': '#b88d48', '--btn-bg': '#8c6a3a' } },
      { id: 'plum', name: ['Dusty plum', 'Ungu lembut'], sw: ['#f3ecf2', '#9a7aa0', '#c9a464'], vars: { '--bg': '#f3ecf2', '--bg2': '#e1d3e2', '--ink': '#46304e', '--soft': '#74627a', '--accent': '#b38a5a', '--line': 'rgba(179,138,90,.4)', '--g1': '#b38a5a', '--g2': '#f0d9a6', '--panel': '#fcf8fb', '--seat': '#eadfeb', '--f1': '#fff', '--f2': '#dccbe3', '--f3': '#b79bc4', '--lf': '#a1b2a0', '--curt': '#6f4f7c', '--curt2': '#563b62', '--dress': '#fffbfd', '--hijab': '#f6eff6', '--baju': '#f7f1f7', '--samp': '#b38a5a', '--btn-bg': '#6f4f7c' } }
    ],
    fonts: [
      { id: 'vibes', name: 'Great Vibes · Cormorant', script: E.FONT.greatvibes, display: E.FONT.cormorant, body: E.FONT.cormorant, scale: 1.04 },
      { id: 'pinyon', name: 'Pinyon Script · Cinzel', script: E.FONT.pinyon, display: E.FONT.cinzel, body: E.FONT.cormorant, scale: 1 },
      { id: 'parisienne', name: 'Parisienne · Playfair', script: E.FONT.parisienne, display: E.FONT.playfair, body: E.FONT.playfair, scale: .94 }
    ],
    decor: [{ id: 'lights', name: ['Fairy lights', 'Lampu berkelip'], on: true }, { id: 'flowers', name: ['Flower cascades', 'Juntaian bunga'], on: true }],
    cover(c) {
      const curt = k => `<div class="pl-curt" data-part="${k}"><i class="pl-tie"></i></div>`;
      return `<div class="ab pl-cvbg"></div>${curt('l')}${curt('r')}<div class="pl-cv" data-fade><p class="pl-raja">${c.L('King and queen for a day', 'Raja Sehari')}</p><p class="pl-cv-n">${c.e.b}<i>&amp;</i>${c.e.g}</p><p class="pl-cv-d">${c.date ? c.esc(c.date.full) : ''}</p></div><div class="pl-valance" data-fade></div>`;
    },
    hero(c) {
      const d = c.date;
      return `<div class="ab pl-bg"></div><div class="pl-stage">${scene(c.uid)}</div>
        <div class="pl-text">
          <p class="pl-kick">${c.e.title}</p>
          <h1 class="pl-names"><span class="pl-n" data-fit>${c.e.b}</span><span class="pl-amp">&amp;</span><span class="pl-n" data-fit>${c.e.g}</span></h1>
          <p class="pl-date">${d ? `${c.esc(d.wd)} <i>·</i> ${c.esc(d.d)} ${c.esc(d.m)} ${c.esc(d.y)}` : c.esc(c.s.placeDate)}</p>
          ${c.time ? `<p class="pl-time">${c.e.time}${c.d.venue ? ` <i>·</i> ${c.e.venue}` : ''}</p>` : (c.d.venue ? `<p class="pl-time">${c.e.venue}</p>` : '')}
        </div>`;
    },
    body(c) {
      const div = `<svg class="pl-div" data-r viewBox="-70 -12 140 24" aria-hidden="true"><path d="M-66 0H-16M16 0H66" class="pl-gline"/>${flower(.6, 2)}<g transform="translate(-14 0)">${flower(.4, 1)}</g><g transform="translate(14 0)">${flower(.4, 1)}</g></svg>`;
      return c.b.standard(div).replace('<section class="ekb-sec"><div class="ekb-couple"', `<section class="ekb-sec">${c.b.photo('pl-photo')}<div class="ekb-couple"`);
    },
    intro: [
      { s: '.pl-bg', fx: 'fade', at: 0, d: 800 },
      { s: '.pl-aura', fx: 'zoom', from: .6, at: 100, d: 1800 },
      { s: '.pl-back', fx: 'rise', y: 20, at: 200, d: 1300, e: 'out' },
      { s: '.pl-back .pl-gline', fx: 'draw', at: 300, d: 1800, keepFill: true },
      { s: '.pl-crown', fx: 'spin', at: 1300, d: 1100 },
      { s: '.pl-throne', fx: 'zoom', from: .9, at: 900, d: 1000 },
      { s: '.pl-dais', fx: 'rise', at: 700, d: 900 },
      { s: '.pl-casc .pl-lf', fx: 'zoom', from: .2, at: 1000, d: 700, st: 30 },
      { s: '.pl-casc .pl-fl,.pl-stand .pl-fl', fx: 'bloom', at: 1300, d: 900, st: 55, e: 'back' },
      { s: '.pl-stand', fx: 'rise', at: 900, d: 900, st: 200 },
      { s: '.pl-wire', fx: 'draw', at: 600, d: 1400, st: 200 },
      { s: '.pl-bulb', fx: 'pop', at: 1500, d: 500, st: 70, e: 'back' },
      { s: '.pl-bride', fx: 'blur', b: 6, at: 2200, d: 1400 },
      { s: '.pl-groom', fx: 'blur', b: 6, at: 2500, d: 1400 },
      { s: '.pl-kick', fx: 'track', at: 2800, d: 1200 },
      { s: '.pl-n', fx: 'blur', at: 3100, d: 1200, st: 500 },
      { s: '.pl-amp', fx: 'zoom', from: .4, at: 3400, d: 800 },
      { s: '.pl-date,.pl-time', fx: 'rise', at: 3900, d: 900, st: 160 }
    ],
    reveal: { fx: 'rise', d: 900 }
  });
})(window.NMEkad);
