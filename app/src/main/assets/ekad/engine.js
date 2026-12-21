/* NikahMate animated e-Kad engine.
   One engine renders every template, in three places:
   - the gallery thumbnails inside the app (mode "thumb", still, no cover),
   - the full-screen preview inside the app (an iframe of kad/index.html),
   - the invitation guests open from the shared link (kad/index.html).
   Wedding details live in one shared data object, so a couple can switch templates
   without typing anything again. A template only decides how that data looks and moves.

   Adding a design: create ekad/templates/<id>/template.js + template.css, call
   NMEkad.register({...}) from the js file, and add the id to TEMPLATE_IDS below. */
(function () {
  'use strict';
  const TEMPLATE_IDS = ['kampung-senja', 'classic-arch', 'botanical-watercolor', 'romantic-garden', 'vintage-botanical', 'royal-songket',
    'traditional-heritage', 'elegant-pelamin', 'minimalist-luxury', 'modern-arch', 'dark-royal',
    'pastel-dream', 'couple-illustration', 'kampung-nostalgia'];
  const CATEGORIES = [
    ['all', 'All designs', 'Semua reka bentuk'], ['botanical', 'Botanical', 'Botanikal'],
    ['malay', 'Traditional Malay', 'Tradisional Melayu'], ['luxury', 'Modern Luxury', 'Mewah Moden'],
    ['romantic', 'Romantic', 'Romantik'], ['minimalist', 'Minimalist', 'Minimalis']];
  /* Font stacks. Files are declared in engine.css. */
  const FONT = {
    parisienne: "'EK Parisienne', 'EK Great Vibes', cursive", pinyon: "'EK Pinyon Script', 'EK Great Vibes', cursive",
    greatvibes: "'EK Great Vibes', cursive", allura: "'EK Allura', 'EK Great Vibes', cursive", sacramento: "'EK Sacramento', cursive",
    satisfy: "'EK Satisfy', cursive", cormorant: "'EK Cormorant', Georgia, serif", cinzel: "'EK Cinzel', 'EK Cormorant', serif",
    marcellus: "'EK Marcellus', Georgia, serif", italiana: "'EK Italiana', 'EK Cormorant', serif", jost: "'EK Jost', 'Helvetica Neue', Arial, sans-serif",
    bodoni: "'EK Bodoni Moda', 'Didot', Georgia, serif", playfair: "'EK Playfair Display', Georgia, serif", lora: "'EK Lora', Georgia, serif",
    fell: "'EK IM Fell English', 'EK Libre Baskerville', Georgia, serif", baskerville: "'EK Libre Baskerville', Georgia, serif"
  };
  const MUSIC = [
    ['none', 'No music', 'Tiada muzik'], ['harp', 'Gentle harp', 'Petikan kecapi'], ['musicbox', 'Music box', 'Kotak muzik'],
    ['piano', 'Calm piano', 'Piano tenang'], ['ambient', 'Evening breeze', 'Bayu senja']];

  const E = window.NMEkad = {
    TEMPLATE_IDS, CATEGORIES, FONT, MUSIC, templates: [], byId: {}, version: 1,
    base: (function () { const s = document.currentScript; return s && s.src ? s.src.replace(/engine\.js(\?.*)?$/, '') : 'ekad/'; })()
  };

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nl2br = s => esc(s).replace(/\n/g, '<br>');
  E.esc = esc;
  /* Seeded random so art is the same every time it is drawn. */
  E.rng = function (seed) { let a = seed >>> 0 || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const f1 = n => Math.round(n * 10) / 10;
  E.f1 = f1;
  /* Leaf outline from base (0,0) pointing up, length l, width w. */
  E.leaf = function (l, w, bend) { bend = bend || 0; return `M0 0 C${f1(-w + bend)} ${f1(-l * .3)} ${f1(-w * .6 + bend)} ${f1(-l * .8)} ${f1(bend)} ${f1(-l)} C${f1(w * .6 + bend)} ${f1(-l * .8)} ${f1(w + bend)} ${f1(-l * .3)} 0 0Z`; };
  /* Petal from centre pointing up. */
  E.petal = function (l, w, tip) { tip = tip == null ? .15 : tip; return `M0 0 C${f1(-w)} ${f1(-l * .35)} ${f1(-w * tip * 4)} ${f1(-l)} 0 ${f1(-l)} C${f1(w * tip * 4)} ${f1(-l)} ${f1(w)} ${f1(-l * .35)} 0 0Z`; };
  /* n copies of markup rotated around the origin. */
  E.ring = function (n, html, off) { let o = ''; for (let i = 0; i < n; i++) o += `<g transform="rotate(${f1((off || 0) + i * 360 / n)})">${html}</g>`; return o; };
  /* Gentle curve through points [[x,y],...] (Catmull-Rom to Bezier). */
  E.curve = function (p) { if (p.length < 2) return ''; let d = `M${f1(p[0][0])} ${f1(p[0][1])}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], q = p[i + 2] || c; d += ` C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (q[0] - b[0]) / 6)} ${f1(c[1] - (q[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; } return d; };
  /* Floating particles as spans with randomised CSS variables. */
  E.particles = function (n, cls, seed, extra) { const r = E.rng(seed || 7); let o = ''; for (let i = 0; i < n; i++) { o += `<i class="${cls}" style="--x:${f1(r() * 100)}%;--y:${f1(r() * 100)}%;--d:${f1(r() * 8)}s;--t:${f1(9 + r() * 9)}s;--s:${f1(.6 + r() * .8)};--r:${Math.round(r() * 360)}deg;--dx:${Math.round(r() * 80 - 40)}px${extra ? ';' + extra(r, i) : ''}"></i>`; } return o; };

  /* ---------- labels ---------- */
  const STR = {
    ms: {
      open: 'Buka Jemputan', dear: 'Kepada', guest: 'Tetamu yang dihormati', and: '&', invite: 'Jemputan Walimatul Urus',
      date: 'Tarikh', time: 'Masa', venue: 'Tempat', programme: 'Aturcara Majlis', map: 'Google Maps', waze: 'Waze',
      location: 'Lokasi', rsvp: 'RSVP', contact: 'Hubungi', share: 'Kongsi', music: 'Muzik', replay: 'Ulang',
      calendar: 'Simpan dalam kalendar', countdown: 'Menghitung hari', days: 'Hari', hours: 'Jam', mins: 'Minit', secs: 'Saat',
      today: 'Hari ini hari bahagia kami', hosts: 'Daripada', with: 'Bersama', call: 'Panggil', whatsapp: 'WhatsApp',
      rsvpTitle: 'Pengesahan kehadiran', rsvpName: 'Nama anda', rsvpGoing: 'Insya-Allah hadir', rsvpNot: 'Maaf, tidak dapat hadir',
      rsvpPax: 'Bilangan orang', rsvpWish: 'Ucapan dan doa (pilihan)', rsvpSend: 'Hantar melalui WhatsApp', close: 'Tutup',
      shareTitle: 'Kongsi jemputan', copy: 'Salin pautan', copied: 'Pautan disalin', shareWa: 'Kongsi di WhatsApp', more: 'Lain-lain',
      bride: 'Pengantin Perempuan', groom: 'Pengantin Lelaki', placeB: 'Pengantin', placeG: 'Pasangan', placeDate: 'Tarikh majlis',
      prayerT: 'Doa', notFound: 'Jemputan ini tidak dapat dibuka. Minta pengirim menghantar pautan sekali lagi.',
      musicOn: 'Muzik dimainkan', musicOff: 'Muzik dihentikan', untilNikah: 'lagi', ended: 'Terima kasih atas doa restu anda',
      rsvpMsg: (n, go, pax, w, couple) => `Assalamualaikum. Saya ${n || '(nama)'} ${go ? `insya-Allah akan hadir ke majlis ${couple}` + (pax ? ` (${pax} orang)` : '') : `memohon maaf kerana tidak dapat hadir ke majlis ${couple}`}.` + (w ? `\n\n${w}` : ''),
      shareMsg: (couple) => `Jemputan Walimatul Urus ${couple}. Buka kad jemputan:`
    },
    en: {
      open: 'Open invitation', dear: 'Dear', guest: 'Honoured guest', and: '&', invite: 'Wedding invitation',
      date: 'Date', time: 'Time', venue: 'Venue', programme: 'Programme', map: 'Google Maps', waze: 'Waze',
      location: 'Location', rsvp: 'RSVP', contact: 'Contact', share: 'Share', music: 'Music', replay: 'Replay',
      calendar: 'Add to calendar', countdown: 'Counting the days', days: 'Days', hours: 'Hours', mins: 'Mins', secs: 'Secs',
      today: 'Today is our wedding day', hosts: 'Hosted by', with: 'Together with', call: 'Call', whatsapp: 'WhatsApp',
      rsvpTitle: 'Kindly reply', rsvpName: 'Your name', rsvpGoing: 'Joyfully attending', rsvpNot: 'Regretfully unable to attend',
      rsvpPax: 'Number of guests', rsvpWish: 'Wishes and prayers (optional)', rsvpSend: 'Send on WhatsApp', close: 'Close',
      shareTitle: 'Share this invitation', copy: 'Copy link', copied: 'Link copied', shareWa: 'Share on WhatsApp', more: 'More',
      bride: 'Bride', groom: 'Groom', placeB: 'Bride', placeG: 'Groom', placeDate: 'Wedding date',
      prayerT: 'Prayer', notFound: 'This invitation could not be opened. Please ask the sender for the link again.',
      musicOn: 'Music on', musicOff: 'Music off', untilNikah: 'to go', ended: 'Thank you for your prayers and wishes',
      rsvpMsg: (n, go, pax, w, couple) => `Assalamualaikum. This is ${n || '(name)'}. ${go ? `In shaa Allah I will attend the wedding of ${couple}` + (pax ? ` (${pax} ${pax > 1 ? 'people' : 'person'})` : '') : `I am sorry I cannot attend the wedding of ${couple}`}.` + (w ? `\n\n${w}` : ''),
      shareMsg: (couple) => `Wedding invitation of ${couple}. Open the invitation:`
    }
  };
  E.strings = lang => STR[lang === 'en' ? 'en' : 'ms'];
  const DEF = {
    ms: { title: 'Walimatul Urus', greet: 'Assalamualaikum warahmatullahi wabarakatuh',
      intro: "Dengan penuh kesyukuran ke hadrat Ilahi, kami dengan segala hormatnya menjemput Dato' | Datin | Tuan | Puan | Encik | Cik seisi keluarga ke majlis perkahwinan anakanda kami",
      closing: 'Semoga Allah SWT memberkati majlis ini dan menjadikan rumah tangga kedua-dua mempelai sakinah, mawaddah dan rahmah.' },
    en: { title: 'Wedding Celebration', greet: 'Assalamualaikum and warm greetings',
      intro: 'With gratitude to Allah, we warmly invite you and your family to the wedding celebration of our beloved children',
      closing: 'May Allah bless this union and grant the couple a home filled with sakinah, mawaddah and rahmah.' }
  };
  E.defaults = lang => DEF[lang === 'en' ? 'en' : 'ms'];

  /* ---------- shared data model ---------- */
  /* Full field names inside the app, short keys inside the link. */
  const KEYS = { tpl: 't', pal: 'p', font: 'f', decor: 'x', lang: 'l', bismillah: 'bm', title: 'ti', greet: 'gr', bride: 'b', groom: 'g',
    bshort: 'bs', gshort: 'gs', gfirst: 'gf', hosts: 'h', intro: 'i', closing: 'c', date: 'dt', day: 'dy', start: 'st', end: 'en', venue: 'vn',
    address: 'ad', maps: 'mp', programme: 'pr', contacts: 'ct', rsvp: 'rs', music: 'mu', photo: 'ph' };
  E.normalize = function (d) {
    d = Object.assign({}, d || {});
    const lang = d.lang === 'en' ? 'en' : 'ms', D = DEF[lang];
    const out = { tpl: E.byId[d.tpl] ? d.tpl : (d.tpl || TEMPLATE_IDS[0]), pal: d.pal || '', font: d.font || '', decor: Object.assign({}, d.decor || {}), lang,
      bismillah: d.bismillah !== false, music: d.music || 'none', photo: d.photo || '', gfirst: !!d.gfirst };
    ['title', 'greet', 'bride', 'groom', 'bshort', 'gshort', 'hosts', 'intro', 'closing', 'date', 'day', 'start', 'end', 'venue', 'address', 'maps', 'rsvp']
      .forEach(k => { out[k] = typeof d[k] === 'string' ? d[k].trim() : ''; });
    out.title = out.title || D.title; out.greet = out.greet || D.greet; out.intro = out.intro || D.intro; out.closing = out.closing || D.closing;
    out.programme = (d.programme || []).filter(p => p && (p.time || p.text)).slice(0, 12).map(p => ({ time: String(p.time || ''), text: String(p.text || '') }));
    out.contacts = (d.contacts || []).filter(c => c && (c.name || c.phone)).slice(0, 4).map(c => ({ name: String(c.name || ''), phone: String(c.phone || '') }));
    return out;
  };
  E.encode = function (d) {
    const n = E.normalize(d), D = DEF[n.lang], o = { v: 1 };
    Object.keys(KEYS).forEach(k => {
      let v = n[k];
      if (k === 'programme') { if (v.length) o.pr = v.map(p => [p.time, p.text]); return; }
      if (k === 'contacts') { if (v.length) o.ct = v.map(c => [c.name, c.phone]); return; }
      if (k === 'decor') { if (Object.keys(v).length) o.x = v; return; }
      if (k === 'bismillah') { if (!v) o.bm = 0; return; }
      if (k === 'gfirst') { if (v) o.gf = 1; return; }
      if (k === 'lang') { if (v === 'en') o.l = 'en'; return; }
      if (['title', 'greet', 'intro', 'closing'].includes(k) && v === D[k]) return;
      if (k === 'music' && v === 'none') return;
      if (v) o[KEYS[k]] = v;
    });
    return '1' + LZString.compressToEncodedURIComponent(JSON.stringify(o));
  };
  E.decode = function (s) {
    s = String(s || '').replace(/^#/, '');
    if (s[0] !== '1') return null;
    let o; try { o = JSON.parse(LZString.decompressFromEncodedURIComponent(s.slice(1)) || 'null'); } catch (e) { o = null; }
    if (!o || typeof o !== 'object') return null;
    const d = {};
    Object.keys(KEYS).forEach(k => { if (o[KEYS[k]] !== undefined) d[k] = o[KEYS[k]]; });
    d.programme = (o.pr || []).map(a => ({ time: a[0] || '', text: a[1] || '' }));
    d.contacts = (o.ct || []).map(a => ({ name: a[0] || '', phone: a[1] || '' }));
    d.bismillah = o.bm !== 0; d.gfirst = o.gf === 1; d.lang = o.l === 'en' ? 'en' : 'ms';
    return E.normalize(d);
  };
  E.slug = function (d) {
    const n = E.normalize(d), a = E.shortName(n.bshort || n.bride), b = E.shortName(n.gshort || n.groom);
    const p = (n.gfirst ? [b, a] : [a, b]).filter(Boolean).map(x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).filter(Boolean);
    return p.join('-dan-').slice(0, 48) || 'jemputan';
  };
  /* Link guests open. base is the web address of the folder that holds kad/. */
  E.link = (d, base) => (base || '') + 'kad/?' + E.slug(d) + '#' + E.encode(d);

  E.shortName = function (full) {
    full = String(full || '').trim(); if (!full) return '';
    const cut = full.split(/\s+(?:bin|binti|bt\.?|bte\.?|b\.|a\/l|a\/p|s\/o|d\/o)\s+/i)[0].trim();
    return cut || full;
  };
  E.dateParts = function (iso, lang, dayOverride) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const p = iso.split('-').map(Number), dt = new Date(p[0], p[1] - 1, p[2]), loc = lang === 'en' ? 'en-GB' : 'ms-MY';
    let wd = '', m = '', ms = '';
    try { wd = dt.toLocaleDateString(loc, { weekday: 'long' }); m = dt.toLocaleDateString(loc, { month: 'long' }); ms = dt.toLocaleDateString(loc, { month: 'short' }); } catch (e) { }
    const MSM = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
    const MSD = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
    if (lang !== 'en') { m = MSM[p[1] - 1]; ms = m.slice(0, 3); wd = MSD[dt.getDay()]; }
    if (dayOverride) wd = dayOverride;
    const roman = (n => { const r = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; r.forEach(([v, k]) => { while (n >= v) { s += k; n -= v; } }); return s; })(p[0]);
    const dd = String(p[2]), mm = String(p[1]).padStart(2, '0');
    return { iso, wd, d: dd, dd: dd.padStart(2, '0'), m, ms, mm, y: String(p[0]), yy: String(p[0]).slice(2), roman, full: `${wd}, ${dd} ${m} ${p[0]}`, dot: `${dd.padStart(2, '0')} · ${mm} · ${p[0]}`, jsDate: dt };
  };
  E.time = function (t, lang) {
    if (!t || !/^\d{1,2}:\d{2}/.test(t)) return '';
    let [h, m] = t.split(':').map(Number); const mm = String(m).padStart(2, '0'), hh = h % 12 || 12;
    if (lang === 'en') return `${hh}:${mm} ${h < 12 ? 'AM' : 'PM'}`;
    return `${hh}:${mm} ${h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam'}`;
  };
  E.phone = p => { let d = String(p || '').replace(/\D/g, ''); if (!d) return ''; if (d.startsWith('0')) d = '6' + d; return d; };
  E.mapUrls = function (d) {
    const q = encodeURIComponent([d.venue, (d.address || '').replace(/\n/g, ', ')].filter(Boolean).join(', '));
    return { maps: (d.maps || '').trim() || (q ? 'https://www.google.com/maps/search/?api=1&query=' + q : ''), waze: q ? 'https://waze.com/ul?q=' + q + '&navigate=yes' : '' };
  };
  E.calendarUrl = function (d) {
    if (!d.date) return '';
    const day = d.date.replace(/-/g, ''), t = s => s ? s.replace(':', '') + '00' : '';
    let dates = d.start ? `${day}T${t(d.start)}/${day}T${t(d.end || d.start)}` : `${day}/${day}`;
    if (!d.start) { const x = new Date(d.date + 'T00:00:00'); x.setDate(x.getDate() + 1); dates = `${day}/${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, '0')}${String(x.getDate()).padStart(2, '0')}`; }
    const n = coupleNames(d);
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(d.title + ': ' + n.join(' & ')) + '&dates=' + dates +
      '&ctz=Asia/Kuala_Lumpur&location=' + encodeURIComponent([d.venue, d.address].filter(Boolean).join(', ').replace(/\n/g, ', '));
  };
  function coupleNames(d) { const S = STR[d.lang], b = E.shortName(d.bshort || d.bride) || S.placeB, g = E.shortName(d.gshort || d.groom) || S.placeG; return d.gfirst ? [g, b] : [b, g]; }

  /* ---------- template registry ---------- */
  E.register = function (t) {
    t.palettes = t.palettes || [{ id: 'default', name: ['Original', 'Asal'], vars: {} }];
    t.fonts = t.fonts || [{ id: 'default', name: 'Original', script: FONT.greatvibes, display: FONT.cormorant, body: FONT.cormorant }];
    t.decor = t.decor || [];
    if (!E.byId[t.id]) E.templates.push(t);
    E.byId[t.id] = t;
    E.templates.sort((a, b) => TEMPLATE_IDS.indexOf(a.id) - TEMPLATE_IDS.indexOf(b.id));
    (E._wait[t.id] || []).forEach(f => f(t)); delete E._wait[t.id];
  };
  E._wait = {};
  const loading = {};
  E.load = function (id) {
    if (E.byId[id]) return Promise.resolve(E.byId[id]);
    if (!TEMPLATE_IDS.includes(id)) id = TEMPLATE_IDS[0];
    if (E.byId[id]) return Promise.resolve(E.byId[id]);
    if (loading[id]) return loading[id];
    return loading[id] = new Promise((res, rej) => {
      (E._wait[id] = E._wait[id] || []).push(res);
      const v = '?v=' + E.version;
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = E.base + 'templates/' + id + '/template.css' + v; document.head.appendChild(css);
      const s = document.createElement('script'); s.src = E.base + 'templates/' + id + '/template.js' + v; s.onerror = () => { delete loading[id]; rej(new Error('Template failed to load: ' + id)); };
      document.head.appendChild(s);
    });
  };
  E.loadAll = () => Promise.all(TEMPLATE_IDS.map(id => E.load(id).catch(() => null)));

  /* ---------- content blocks (styled by each template's CSS) ---------- */
  function blocks(c) {
    const d = c.d, S = c.s;
    const b = {
      bismillah: () => d.bismillah ? `<p class="ekb-bism" lang="ar" dir="rtl" data-r>بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>` : '',
      salam: () => `<p class="ekb-salam" data-r>${esc(d.greet)}</p>`,
      intro: () => `<p class="ekb-intro" data-r>${nl2br(d.intro)}</p>`,
      hosts: () => d.hosts ? `<div class="ekb-hosts" data-r>${d.hosts.split(/\n|\s+&\s+/).filter(Boolean).map(h => `<span>${esc(h.trim())}</span>`).join('')}</div>` : '',
      couple: (amp) => {
        const bf = d.bride || c.names.b, gf = d.groom || c.names.g, a = [`<span class="ekb-full">${esc(bf)}</span>`, `<span class="ekb-full">${esc(gf)}</span>`];
        if (d.gfirst) a.reverse();
        return `<div class="ekb-couple" data-r>${a[0]}<span class="ekb-amp">${amp || '&amp;'}</span>${a[1]}</div>`;
      },
      when: () => {
        const dp = c.date;
        return `<div class="ekb-when" data-r>${dp ? `<span class="ekb-wd">${esc(dp.wd)}</span><span class="ekb-dmy"><b>${esc(dp.d)}</b> <span>${esc(dp.m)} ${esc(dp.y)}</span></span>` : `<span class="ekb-wd">${esc(S.placeDate)}</span>`}${c.time ? `<span class="ekb-time">${esc(c.time)}</span>` : ''}</div>`;
      },
      where: () => (d.venue || d.address) ? `<div class="ekb-where" data-r>${d.venue ? `<b class="ekb-venue">${esc(d.venue)}</b>` : ''}${d.address ? `<span class="ekb-addr">${nl2br(d.address)}</span>` : ''}
        <div class="ekb-btns">${c.maps.maps ? `<a class="ekb-btn" href="${esc(c.maps.maps)}" target="_blank" rel="noopener">${ICON.map}<span>${S.map}</span></a>` : ''}${c.maps.waze ? `<a class="ekb-btn" href="${esc(c.maps.waze)}" target="_blank" rel="noopener">${ICON.car}<span>${S.waze}</span></a>` : ''}</div></div>` : '',
      programme: () => d.programme.length ? `<div class="ekb-prog" data-r><h3 class="ekb-h">${S.programme}</h3><ol>${d.programme.map(p => `<li><time>${esc(E.time(p.time, d.lang))}</time><span>${esc(p.text)}</span></li>`).join('')}</ol></div>` : '',
      countdown: () => c.date ? `<div class="ekb-cd" data-r data-cd="${esc(d.date + 'T' + (d.start || '00:00') + ':00')}"><h3 class="ekb-h">${S.countdown}</h3><div class="ekb-cd-row">${[['d', S.days], ['h', S.hours], ['m', S.mins], ['s', S.secs]].map(([k, l]) => `<span><b data-cd-${k}>–</b><small>${l}</small></span>`).join('')}</div></div>` : '',
      prayer: () => `<p class="ekb-doa" data-r>${nl2br(d.closing)}</p>`,
      contacts: () => d.contacts.length ? `<div class="ekb-contacts" data-r><h3 class="ekb-h">${S.contact}</h3>${d.contacts.map(x => { const ph = E.phone(x.phone); return `<div class="ekb-ct"><span><b>${esc(x.name)}</b>${x.phone ? `<small>${esc(x.phone)}</small>` : ''}</span>${ph ? `<a class="ekb-mini" href="tel:+${ph}" aria-label="${S.call} ${esc(x.name)}">${ICON.phone}</a><a class="ekb-mini" href="https://wa.me/${ph}" target="_blank" rel="noopener" aria-label="WhatsApp ${esc(x.name)}">${ICON.wa}</a>` : ''}</div>`; }).join('')}</div>` : '',
      actions: () => `<div class="ekb-actions" data-r>${c.rsvpPhone ? `<button type="button" class="ekb-btn solid" data-ek="rsvp">${ICON.mail}<span>${S.rsvp}</span></button>` : ''}${c.cal ? `<a class="ekb-btn" href="${esc(c.cal)}" target="_blank" rel="noopener">${ICON.cal}<span>${S.calendar}</span></a>` : ''}</div>`,
      photo: (cls) => d.photo ? `<figure class="ekb-photo ${cls || ''}" data-r><img src="${esc(d.photo)}" alt="${esc(c.names.b + ' & ' + c.names.g)}"></figure>` : '',
      sign: () => `<p class="ekb-sign" data-r>${esc(c.names.pair)}</p>`
    };
    /* The usual running order; a template can use it or compose its own. */
    b.standard = (div) => {
      div = div || '';
      return [b.bismillah() + b.salam() + b.intro() + b.hosts(), b.couple(), b.when() + b.where(), b.programme(), b.countdown(), b.prayer() + b.contacts() + b.actions()]
        .filter(x => x.replace(/\s/g, '')).map(x => `<section class="ekb-sec">${x}</section>`).join(div);
    };
    return b;
  }

  /* ---------- icons ---------- */
  const ic = p => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const ICON = E.ICON = {
    map: ic('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
    car: ic('<path d="M4 15.5V12l2-4.5h12l2 4.5v3.5"/><path d="M3.5 15.5h17v2.5h-17z"/><circle cx="7.5" cy="18.5" r="1.4"/><circle cx="16.5" cy="18.5" r="1.4"/>'),
    phone: ic('<path d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1z"/>'),
    wa: ic('<path d="M4 20l1.2-4A8 8 0 1 1 8 18.9z"/><path d="M9.2 8.6c.3 2.6 2.4 4.9 5.1 5.4l1-1.2-1.6-1-1 .6a4.2 4.2 0 0 1-2-2l.6-1-1-1.6z"/>'),
    mail: ic('<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M4 7l8 6 8-6"/>'),
    cal: ic('<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'),
    share: ic('<circle cx="17.5" cy="6" r="2.4"/><circle cx="6.5" cy="12" r="2.4"/><circle cx="17.5" cy="18" r="2.4"/><path d="M8.6 10.9l6.8-3.8M8.6 13.1l6.8 3.8"/>'),
    music: ic('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
    mute: ic('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/><path d="M3 3l18 18"/>'),
    replay: ic('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4h4"/>'),
    users: ic('<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M15.5 5.8a3 3 0 0 1 0 5.4M17 14a5.5 5.5 0 0 1 3.5 5"/>'),
    close: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
    link: ic('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>')
  };

  /* ---------- rendering ---------- */
  function context(t, d, opts) {
    const S = STR[d.lang], pal = t.palettes.find(p => p.id === d.pal) || t.palettes[0], font = t.fonts.find(f => f.id === d.font) || t.fonts[0];
    const nm = coupleNames(d), hasNames = !!(d.bride || d.groom || d.bshort || d.gshort);
    const c = {
      t, d, s: S, L: (en, ms) => d.lang === 'en' ? en : ms, esc, nl2br, pal, font, mode: opts.mode,
      date: E.dateParts(d.date, d.lang, d.day), time: [E.time(d.start, d.lang), E.time(d.end, d.lang)].filter(Boolean).join(' – '),
      names: { b: nm[0], g: nm[1], pair: nm.join(' & '), i1: (nm[0] || ' ')[0].toUpperCase(), i2: (nm[1] || ' ')[0].toUpperCase(), real: hasNames },
      maps: E.mapUrls(d), cal: E.calendarUrl(d), rsvpPhone: E.phone(d.rsvp || (d.contacts[0] || {}).phone),
      decor: id => { const def = (t.decor.find(x => x.id === id) || {}).on; return d.decor[id] === undefined ? def !== false : !!d.decor[id]; },
      uid: 'k' + Math.random().toString(36).slice(2, 7)
    };
    c.b = blocks(c);
    /* Escaped, ready-to-print bits templates use often. */
    c.e = { b: esc(nm[0]), g: esc(nm[1]), title: esc(d.title), date: c.date ? esc(c.date.full) : esc(S.placeDate), time: esc(c.time), venue: esc(d.venue) };
    return c;
  }
  function cssVars(c) {
    const v = Object.assign({}, c.pal.vars || {});
    v['--f-script'] = c.font.script; v['--f-display'] = c.font.display || c.font.body; v['--f-body'] = c.font.body;
    if (c.font.scale) v['--f-scale'] = c.font.scale;
    return Object.keys(v).map(k => `${k}:${v[k]}`).join(';');
  }

  /* opts.mode: 'invite' (cover + page + dock), 'thumb' (still hero only). */
  E.mount = function (root, data, opts) {
    opts = opts || {};
    const d = E.normalize(data), t = E.byId[d.tpl];
    if (!t) throw new Error('Template not loaded: ' + d.tpl);
    const c = context(t, d, opts), mode = opts.mode || 'invite', S = c.s;
    const rm = !!(opts.reduced || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
    const decorCls = t.decor.map(x => c.decor(x.id) ? '' : ' no-' + x.id).join('');
    const params = new URLSearchParams(location.search);
    const to = (opts.guest != null ? opts.guest : params.get('to') || '').slice(0, 60);
    let html = `<div class="ekv ekt-${t.id} ekv-${mode}${rm ? ' rm' : ''}${decorCls}${d.photo ? ' has-photo' : ''}" data-pal="${c.pal.id}" data-font="${c.font.id}" lang="${d.lang}" style="${esc(cssVars(c))}">`;
    html += `<div class="ekv-col">`;
    if (mode === 'invite') {
      html += `<section class="ekv-cover" aria-label="${esc(S.invite)}">${t.cover(c)}<div class="ekv-cover-foot">${to ? `<p class="ekv-to"><small>${S.dear}</small><b>${esc(to)}</b></p>` : ''}<button type="button" class="ekv-open" data-ek="open">${ICON.mail}<span>${S.open}</span></button></div></section>`;
    }
    html += `<div class="ekv-page"><section class="ekv-hero">${t.hero(c)}</section>`;
    if (mode === 'invite') html += `<div class="ekv-body">${t.body ? t.body(c) : c.b.standard()}</div><footer class="ekv-foot"><small>${esc(c.d.title)} · ${esc(c.names.pair)}</small></footer>`;
    html += `</div>`;
    if (mode === 'invite') html += dock(c) + `<div class="ekv-sheet" hidden><div class="ekv-sheet-in" role="dialog" aria-modal="true"></div></div><div class="ekv-toast" aria-live="polite"></div>`;
    html += `</div></div>`;
    root.innerHTML = html;
    const el = root.firstElementChild;
    E.fit(el); setTimeout(() => E.fit(el), 400);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => E.fit(el));
    const ctl = new Controller(el, c, t, { mode, rm, opts });
    if (mode === 'invite') ctl.wire();
    return ctl;
  };
  function dock(c) {
    const S = c.s, b = (k, icon, label, extra) => `<button type="button" class="ekv-dk" data-ek="${k}" ${extra || ''}>${icon}<span>${label}</span></button>`;
    return `<nav class="ekv-dock" aria-label="${esc(S.invite)}">` +
      (c.d.music !== 'none' ? b('music', ICON.music, S.music, 'aria-pressed="false"') : '') +
      ((c.d.venue || c.d.address || c.d.maps) ? b('map', ICON.map, S.location) : '') +
      (c.rsvpPhone ? b('rsvp', ICON.mail, S.rsvp) : '') +
      (c.d.contacts.length ? b('contact', ICON.users, S.contact) : '') +
      b('share', ICON.share, S.share) + b('replay', ICON.replay, S.replay) + `</nav>`;
  }

  /* Long names: shrink [data-fit] text until it sits on one line (down to 58%), then let it wrap between words. */
  E.fit = function (el) {
    el.querySelectorAll('[data-fit]').forEach(n => {
      if (n.dataset.split) return;
      n.style.fontSize = ''; n.style.whiteSpace = 'nowrap';
      const box = n.parentElement, cs = getComputedStyle(box), avail = Math.min(Number(n.dataset.fit) || 1e9, box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
      let fs = parseFloat(getComputedStyle(n).fontSize); const min = fs * .58;
      if (!avail || avail < 0) return;
      let guard = 30; while (n.scrollWidth > avail && fs > min && guard--) { fs *= .95; n.style.fontSize = fs + 'px'; }
      if (n.scrollWidth > avail) n.style.whiteSpace = 'normal';
    });
  };

  /* ---------- animation ---------- */
  const EASE = { soft: 'cubic-bezier(.22,.61,.36,1)', out: 'cubic-bezier(.16,1,.3,1)', io: 'cubic-bezier(.65,0,.35,1)', back: 'cubic-bezier(.34,1.45,.64,1)', lin: 'linear' };
  const canClip = !!(window.CSS && CSS.supports && (CSS.supports('clip-path', 'inset(0 0 0 0)') || CSS.supports('-webkit-clip-path', 'inset(0 0 0 0)')));
  function clipKF(a, b) { return [{ clipPath: a, webkitClipPath: a }, { clipPath: b, webkitClipPath: b }]; }
  const FX = {
    fade: () => [{ opacity: 0 }, { opacity: 1 }],
    rise: o => [{ opacity: 0, transform: `translateY(${o.y || 18}px)` }, { opacity: 1, transform: 'none' }],
    drop: o => [{ opacity: 0, transform: `translateY(-${o.y || 18}px)` }, { opacity: 1, transform: 'none' }],
    left: o => [{ opacity: 0, transform: `translateX(-${o.x || 24}px)` }, { opacity: 1, transform: 'none' }],
    right: o => [{ opacity: 0, transform: `translateX(${o.x || 24}px)` }, { opacity: 1, transform: 'none' }],
    zoom: o => [{ opacity: 0, transform: `scale(${o.from || .92})` }, { opacity: 1, transform: 'none' }],
    zoomOut: o => [{ opacity: 0, transform: `scale(${o.from || 1.12})` }, { opacity: 1, transform: 'none' }],
    bloom: o => [{ opacity: 0, transform: `scale(0) rotate(${o.rot == null ? -40 : o.rot}deg)` }, { opacity: 1, offset: .35 }, { opacity: 1, transform: 'none' }],
    pop: () => [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'none' }],
    grow: () => [{ opacity: 0, transform: 'scaleY(0)' }, { opacity: 1, offset: .2 }, { opacity: 1, transform: 'none' }],
    growX: () => [{ opacity: 0, transform: 'scaleX(0)' }, { opacity: 1, offset: .2 }, { opacity: 1, transform: 'none' }],
    spin: o => [{ opacity: 0, transform: `rotate(${o.rot || -90}deg) scale(.6)` }, { opacity: 1, transform: 'none' }],
    blur: o => [{ opacity: 0, filter: `blur(${o.b || 8}px)` }, { opacity: 1, filter: 'blur(0)' }],
    track: o => [{ opacity: 0, letterSpacing: o.from || '.6em', filter: 'blur(4px)' }, { opacity: 1, filter: 'blur(0)' }],
    wipe: () => canClip ? clipKF('inset(0 100% 0 0)', 'inset(0 0% 0 0)') : FX.fade(),
    wipeL: () => canClip ? clipKF('inset(0 0 0 100%)', 'inset(0 0 0 0%)') : FX.fade(),
    wipeUp: () => canClip ? clipKF('inset(100% 0 0 0)', 'inset(0% 0 0 0)') : FX.fade(),
    wipeDown: () => canClip ? clipKF('inset(0 0 100% 0)', 'inset(0 0 0% 0)') : FX.fade(),
    wipeC: () => canClip ? clipKF('inset(0 50% 0 50%)', 'inset(0 0% 0 0%)') : FX.fade(),
    iris: o => canClip ? clipKF(`circle(0% at ${o.c || '50% 50%'})`, `circle(${o.r || '75%'} at ${o.c || '50% 50%'})`) : FX.fade(),
    glow: () => [{ opacity: 0 }, { opacity: 1, offset: .5 }, { opacity: .75 }]
  };
  function geomOf(n) { if (n.getTotalLength && !(n instanceof SVGGElement)) return [n]; return [...n.querySelectorAll('path,line,polyline,polygon,circle,ellipse,rect')]; }
  function splitLetters(n) {
    if (n.dataset.split) return [...n.querySelectorAll('.ekl')];
    const txt = n.textContent; n.dataset.split = '1'; n.setAttribute('aria-label', txt);
    n.innerHTML = txt.split(/(\s+)/).map(w => /^\s+$/.test(w) ? ' ' : `<span class="ekw" aria-hidden="true">${[...w].map(ch => `<span class="ekl">${esc(ch)}</span>`).join('')}</span>`).join('');
    return [...n.querySelectorAll('.ekl')];
  }
  const SVGNS = 'http://www.w3.org/2000/svg', ORIGIN = { b: 'bottom center', t: 'top center', l: 'left center', r: 'right center', c: 'center', bl: 'left bottom', br: 'right bottom' };
  /* CSS transforms replace an SVG transform="" attribute, so animate a plain wrapper instead. */
  function animTarget(n, o) {
    const key = o.o || (n.dataset && n.dataset.o), isSvg = n instanceof SVGElement && !(n instanceof SVGSVGElement);
    const org = key ? (ORIGIN[key] || key) : (isSvg ? 'center' : '');
    if (n instanceof SVGElement && !(n instanceof SVGSVGElement)) {
      if (n.hasAttribute('transform')) {
        if (!n._ekIn) {
          const g = document.createElementNS(SVGNS, 'g');
          if (n instanceof SVGGElement) { while (n.firstChild) g.appendChild(n.firstChild); n.appendChild(g); }
          else { n.parentNode.insertBefore(g, n); g.appendChild(n); }
          n._ekIn = g;
        }
        n = n._ekIn;
      }
      n.style.transformBox = 'fill-box';
    }
    if (org) n.style.transformOrigin = org;
    return n;
  }
  function run(scope, step, base, list) {
    const nodes = typeof step.s === 'string' ? [...scope.querySelectorAll(step.s)] : [];
    const o = step, dur = o.d || 900, ease = EASE[o.e] || o.e || EASE.soft;
    nodes.forEach((n, i) => {
      const delay = base + (o.at || 0) + i * (o.st || 0);
      if (o.fx === 'draw') {
        geomOf(n).forEach((g, j) => {
          let L = 0; try { L = g.getTotalLength(); } catch (e) { }
          if (!L || !isFinite(L)) return;
          L = Math.ceil(L) + 1;
          g.style.strokeDasharray = L + ' ' + L;
          const hasFill = (getComputedStyle(g).fill || 'none') !== 'none' && !o.keepFill;
          const kf = hasFill ? [{ strokeDashoffset: L, fillOpacity: 0 }, { strokeDashoffset: 0, fillOpacity: 0, offset: .7 }, { strokeDashoffset: 0, fillOpacity: 1 }] : [{ strokeDashoffset: L }, { strokeDashoffset: 0 }];
          list.push(g.animate(kf, { duration: dur, delay: delay + j * (o.gst || 0), easing: ease, fill: 'both' }));
        });
        if (n.style) list.push(n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay, fill: 'both' }));
        return;
      }
      if (o.fx === 'letters') {
        const ls = splitLetters(n), lst = o.lst || 45;
        ls.forEach((l, j) => list.push(l.animate(o.k || [{ opacity: 0, transform: 'translateY(.35em)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: dur, delay: delay + j * lst, easing: ease, fill: 'both' })));
        return;
      }
      const kf = o.k || (FX[o.fx] || FX.fade)(o);
      n = animTarget(n, o);
      list.push(n.animate(kf, { duration: dur, delay, easing: ease, fill: 'both', iterations: o.it || 1 }));
    });
  }

  /* ---------- controller ---------- */
  function Controller(el, c, t, st) {
    this.el = el; this.c = c; this.t = t; this.mode = st.mode; this.rm = st.rm; this.opts = st.opts; this.anims = []; this.timers = [];
    this.root = el; this.music = null;
    if (st.mode === 'thumb') { el.classList.add('is-done'); return; }
  }
  const P = Controller.prototype;
  P.$ = function (s) { return this.el.querySelector(s); };
  P.clear = function () { this.anims.forEach(a => { try { a.cancel(); } catch (e) { } }); this.anims = []; this.timers.forEach(clearTimeout); this.timers = []; this.el.classList.remove('is-live', 'is-done', 'is-playing'); };
  P.later = function (ms, f) { this.timers.push(setTimeout(f, ms)); };
  /* Play the opening of the hero section. */
  P.play = function () {
    this.clear();
    const hero = this.$('.ekv-hero'), steps = this.t.intro || [];
    if (this.rm || !hero.animate) { this.el.classList.add('is-done'); this.revealAll(true); return; }
    this.el.classList.add('is-playing');
    steps.forEach(s => run(hero, s, 0, this.anims));
    const end = steps.reduce((m, s) => Math.max(m, (s.at || 0) + (s.d || 900) + (s.st || 0) * Math.max(0, hero.querySelectorAll(s.s).length - 1) + (s.fx === 'letters' ? 1200 : 0)), 0);
    this.later(Math.min(end, 1200), () => this.el.classList.add('is-live'));
    this.later(end + 50, () => { this.el.classList.remove('is-playing'); this.el.classList.add('is-done'); });
    this.watchReveals();
  };
  P.revealAll = function () { this.el.querySelectorAll('.ekv-body [data-r]').forEach(n => { n.style.opacity = ''; }); this.el.classList.add('is-live'); };
  P.watchReveals = function () {
    const nodes = [...this.el.querySelectorAll('.ekv-body [data-r]')];
    if (this.io) this.io.disconnect();
    if (this.rm || !('IntersectionObserver' in window)) { nodes.forEach(n => n.style.opacity = ''); return; }
    const fx = this.t.reveal || { fx: 'rise', d: 900 };
    nodes.forEach(n => { n.style.opacity = '0'; });
    this.io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; const n = en.target; this.io.unobserve(n);
      const kf = (FX[fx.fx] || FX.rise)(fx), a = n.animate(kf, { duration: fx.d || 900, easing: EASE.soft, fill: 'backwards' });
      n.style.opacity = '';
      a.onfinish = () => { };
    }), { threshold: .15, root: this.opts.scrollRoot || null });
    nodes.forEach(n => this.io.observe(n));
  };
  /* Cover → page. */
  P.open = function () {
    const cover = this.$('.ekv-cover'); if (!cover || this.el.classList.contains('is-open')) return;
    this.startMusic();
    const fx = this.rm ? 'fade' : (this.t.open || 'fade'), dur = this.rm ? 250 : (this.t.openDur || 1300), page = this.$('.ekv-page');
    const done = () => { cover.hidden = true; this.el.classList.remove('is-opening'); };
    this.el.classList.add('is-open', 'is-opening');
    (this.opts.scrollRoot || window).scrollTo(0, 0);
    const A = (n, kf, o) => n && n.animate ? n.animate(kf, Object.assign({ duration: dur, easing: EASE.io, fill: 'forwards' }, o || {})) : null;
    let main;
    switch (fx) {
      case 'lift': main = A(cover, [{ transform: 'none' }, { transform: 'translateY(-104%)' }]); break;
      case 'slide': main = A(cover, [{ transform: 'none' }, { transform: 'translateX(-104%)' }]); break;
      case 'zoom': main = A(cover, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(1.5)' }]); break;
      case 'iris':
        if (canClip && page.animate) { page.style.zIndex = 6; main = A(page, clipKF('circle(0% at 50% 55%)', 'circle(150% at 50% 55%)'), { fill: 'none' }); if (main) main.onfinish = () => { page.style.zIndex = ''; done(); }; }
        else main = A(cover, [{ opacity: 1 }, { opacity: 0 }]);
        break;
      case 'doors': case 'curtain': case 'split': {
        const parts = cover.querySelectorAll('[data-part]');
        cover.querySelectorAll('.ekv-cover-foot,[data-fade]').forEach(n => A(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }));
        parts.forEach(p => {
          const k = p.dataset.part, tr = { l: 'translateX(-102%)', r: 'translateX(102%)', t: 'translateY(-102%)', b: 'translateY(102%)' }[k] || 'translateY(-102%)';
          const kf = fx === 'curtain' ? [{ transform: 'none' }, { transform: tr + ' scaleX(.5)' }] : [{ transform: 'none' }, { transform: tr }];
          main = A(p, kf, { delay: 250 });
        });
        if (!parts.length) main = A(cover, [{ opacity: 1 }, { opacity: 0 }]);
        cover.style.background = 'transparent';
        break; }
      case 'envelope': {
        const flap = cover.querySelector('[data-part="flap"]');
        cover.querySelectorAll('.ekv-cover-foot,[data-fade]').forEach(n => A(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 350 }));
        if (flap) A(flap, [{ transform: 'rotateX(0)' }, { transform: 'rotateX(180deg)' }], { duration: 700 });
        main = A(cover, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(100%)', opacity: .9 }], { delay: 650, duration: 900 });
        break; }
      case 'page': main = A(cover, [{ transform: 'perspective(1400px) rotateY(0)', opacity: 1 }, { transform: 'perspective(1400px) rotateY(-100deg)', opacity: .6 }], { easing: EASE.soft }); cover.style.transformOrigin = 'left center'; break;
      default: main = A(cover, [{ opacity: 1 }, { opacity: 0 }]);
    }
    const startAt = this.rm ? 0 : (this.t.playAt != null ? this.t.playAt : Math.round(dur * .55));
    this.later(startAt, () => this.play());
    if (main && !main.onfinish) main.onfinish = done; else if (!main) done();
  };
  P.replay = function (fromCover) {
    const sc = this.opts.scrollRoot || window; sc.scrollTo(0, 0);
    const cover = this.$('.ekv-cover');
    if (fromCover && cover) {
      this.clear(); this.stopMusic(true);
      cover.getAnimations && cover.getAnimations({ subtree: true }).forEach(a => a.cancel());
      cover.hidden = false; cover.style.background = ''; this.el.classList.remove('is-open'); const pg = this.$('.ekv-page'); pg.getAnimations && pg.getAnimations().forEach(a => a.cancel());
      return;
    }
    this.play();
  };
  P.wire = function () {
    const el = this.el;
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-ek]'); if (!b) return;
      const k = b.dataset.ek;
      if (k === 'open') this.open();
      else if (k === 'replay') this.replay(false);
      else if (k === 'music') this.toggleMusic();
      else if (k === 'sheet-close') this.sheet(null);
      else if (k === 'rsvp-send') this.sendRsvp();
      else if (k === 'copy') this.copyLink();
      else if (k === 'native-share') { try { navigator.share({ title: document.title, text: this.c.s.shareMsg(this.c.names.pair), url: this.shareUrl() }).catch(() => { }); } catch (err) { } }
      else this.sheet(k);
    });
    el.querySelector('.ekv-sheet').addEventListener('click', e => { if (e.target.classList.contains('ekv-sheet')) this.sheet(null); });
    if (!this.rm && !el.querySelector('.ekv-cover')) this.play();
    this.tick();
    document.addEventListener('visibilitychange', () => { if (!this.music) return; if (document.hidden) this.music.pause(); else if (this.musicOn) this.music.resume(); });
  };
  P.shareUrl = function () { return this.opts.shareUrl || location.href.replace(/[?&]preview=1/, '').replace(/[?&]to=[^&#]*/, ''); };
  P.toast = function (msg) { const t = this.$('.ekv-toast'); if (!t) return; t.textContent = msg; t.classList.add('on'); clearTimeout(this._tt); this._tt = setTimeout(() => t.classList.remove('on'), 2200); };
  P.copyLink = function () {
    const u = this.shareUrl(), ok = () => this.toast(this.c.s.copied);
    try { navigator.clipboard.writeText(u).then(ok, () => { fallbackCopy(u); ok(); }); } catch (e) { fallbackCopy(u); ok(); }
  };
  function fallbackCopy(s) { const ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) { } ta.remove(); }
  P.sheet = function (k) {
    const sh = this.$('.ekv-sheet'), inn = sh.firstElementChild, c = this.c, S = c.s, d = c.d;
    if (!k) { sh.classList.remove('on'); setTimeout(() => { if (!sh.classList.contains('on')) sh.hidden = true; }, 300); return; }
    let h = '';
    const head = (title) => `<div class="ekv-sh-head"><h3>${title}</h3><button type="button" class="ekv-x" data-ek="sheet-close" aria-label="${S.close}">${ICON.close}</button></div>`;
    if (k === 'map') h = head(S.location) + `${d.venue ? `<p class="ekv-sh-big">${esc(d.venue)}</p>` : ''}${d.address ? `<p class="ekv-sh-p">${nl2br(d.address)}</p>` : ''}<div class="ekv-sh-btns">${c.maps.maps ? `<a class="ekv-sh-btn" href="${esc(c.maps.maps)}" target="_blank" rel="noopener">${ICON.map}${S.map}</a>` : ''}${c.maps.waze ? `<a class="ekv-sh-btn" href="${esc(c.maps.waze)}" target="_blank" rel="noopener">${ICON.car}${S.waze}</a>` : ''}</div>`;
    else if (k === 'contact') h = head(S.contact) + d.contacts.map(x => { const ph = E.phone(x.phone); return `<div class="ekv-sh-ct"><span><b>${esc(x.name)}</b><small>${esc(x.phone)}</small></span>${ph ? `<a class="ekv-sh-ic" href="tel:+${ph}" aria-label="${S.call}">${ICON.phone}</a><a class="ekv-sh-ic" href="https://wa.me/${ph}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a>` : ''}</div>`; }).join('');
    else if (k === 'rsvp') h = head(S.rsvpTitle) + `<label class="ekv-f"><span>${S.rsvpName}</span><input id="ekRsName" maxlength="60" autocomplete="name"></label>
      <div class="ekv-seg" role="radiogroup"><label><input type="radio" name="ekRsGo" value="1" checked><span>${S.rsvpGoing}</span></label><label><input type="radio" name="ekRsGo" value="0"><span>${S.rsvpNot}</span></label></div>
      <label class="ekv-f ekv-pax"><span>${S.rsvpPax}</span><select id="ekRsPax">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option>${n}</option>`).join('')}</select></label>
      <label class="ekv-f"><span>${S.rsvpWish}</span><textarea id="ekRsWish" rows="3" maxlength="400"></textarea></label>
      <button type="button" class="ekv-sh-btn solid" data-ek="rsvp-send">${ICON.wa}${S.rsvpSend}</button>`;
    else if (k === 'share') h = head(S.shareTitle) + `<div class="ekv-sh-btns col"><a class="ekv-sh-btn solid" href="https://wa.me/?text=${encodeURIComponent(S.shareMsg(c.names.pair) + '\n' + this.shareUrl())}" target="_blank" rel="noopener">${ICON.wa}${S.shareWa}</a><button type="button" class="ekv-sh-btn" data-ek="copy">${ICON.link}${S.copy}</button>${navigator.share ? `<button type="button" class="ekv-sh-btn" data-ek="native-share">${ICON.share}${S.more}</button>` : ''}</div>`;
    else return;
    inn.innerHTML = h; sh.hidden = false; requestAnimationFrame(() => sh.classList.add('on'));
    if (k === 'rsvp') { inn.querySelectorAll('[name=ekRsGo]').forEach(r => r.addEventListener('change', () => inn.querySelector('.ekv-pax').style.display = inn.querySelector('[name=ekRsGo]:checked').value === '1' ? '' : 'none')); }
  };
  P.sendRsvp = function () {
    const inn = this.$('.ekv-sheet-in'), c = this.c, go = inn.querySelector('[name=ekRsGo]:checked').value === '1';
    const msg = c.s.rsvpMsg(inn.querySelector('#ekRsName').value.trim(), go, go ? Number(inn.querySelector('#ekRsPax').value) : 0, inn.querySelector('#ekRsWish').value.trim(), c.names.pair);
    const a = document.createElement('a'); a.href = 'https://wa.me/' + c.rsvpPhone + '?text=' + encodeURIComponent(msg); a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
  };
  P.tick = function () {
    const box = this.$('[data-cd]'); if (!box) return;
    const target = new Date(box.dataset.cd).getTime(), set = (k, v) => { const n = box.querySelector('[data-cd-' + k + ']'); if (n) n.textContent = String(v).padStart(k === 'd' ? 1 : 2, '0'); };
    const upd = () => {
      let ms = target - Date.now();
      if (ms <= 0) { box.classList.add('ended'); box.querySelector('.ekb-cd-row').innerHTML = `<p class="ekb-cd-end">${ms > -86400000 ? this.c.s.today : this.c.s.ended}</p>`; return; }
      const s = Math.floor(ms / 1000); set('d', Math.floor(s / 86400)); set('h', Math.floor(s % 86400 / 3600)); set('m', Math.floor(s % 3600 / 60)); set('s', s % 60);
      this._cd = setTimeout(upd, 1000);
    };
    upd();
  };
  P.startMusic = function () { if (this.c.d.music === 'none' || !E.Music) return; try { if (!this.music) this.music = E.Music.create(this.c.d.music); this.music.play(); this.musicOn = true; this.syncMusicBtn(); } catch (e) { } };
  P.stopMusic = function (silent) { if (this.music) this.music.pause(); this.musicOn = false; this.syncMusicBtn(); if (!silent) this.toast(this.c.s.musicOff); };
  P.toggleMusic = function () { if (this.musicOn) this.stopMusic(); else { this.startMusic(); this.toast(this.c.s.musicOn); } };
  P.syncMusicBtn = function () { const b = this.$('[data-ek="music"]'); if (!b) return; b.setAttribute('aria-pressed', String(!!this.musicOn)); b.querySelector('svg').outerHTML = this.musicOn ? ICON.music : ICON.mute; b.classList.toggle('on', !!this.musicOn); };
  P.destroy = function () { this.clear(); if (this.io) this.io.disconnect(); clearTimeout(this._cd); if (this.music) this.music.stop(); this.el.remove(); };

  /* ---------- background music (made on the phone, no audio files to download) ---------- */
  E.Music = (function () {
    const N = n => 440 * Math.pow(2, (n - 69) / 12);
    function makeReverb(ac, secs) { const len = ac.sampleRate * secs, b = ac.createBuffer(2, len, ac.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); } const cv = ac.createConvolver(); cv.buffer = b; return cv; }
    /* Plucked or struck tone built from a few decaying partials. */
    function tone(ac, out, midi, t, o) {
      const f = N(midi), g = ac.createGain(), parts = o.parts || [[1, 1]], dec = o.dec || 2.2, vol = o.vol || .18;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + (o.att || .008)); g.gain.exponentialRampToValueAtTime(.0005, t + dec);
      g.connect(out);
      parts.forEach(([mul, amp, type]) => { const os = ac.createOscillator(), pg = ac.createGain(); os.type = type || 'sine'; os.frequency.value = f * mul; pg.gain.value = amp; os.connect(pg); pg.connect(g); os.start(t); os.stop(t + dec + .05); });
    }
    function pad(ac, out, midis, t, dur, vol) {
      const g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .35); g.gain.linearRampToValueAtTime(0, t + dur); g.connect(lp); lp.connect(out);
      midis.forEach((m, i) => [-4, 4].forEach(det => { const os = ac.createOscillator(); os.type = 'triangle'; os.frequency.value = N(m); os.detune.value = det + i; os.connect(g); os.start(t); os.stop(t + dur + .05); }));
    }
    const HARP = [[1, 1], [2, .35], [3, .12], [4, .05]], BELL = [[1, 1], [2.76, .28], [5.4, .08]], KEYS = [[1, 1], [2, .45], [3, .2, 'triangle'], [4, .08]];
    /* Each track: beats per minute, beats per bar, chord list (midi notes), and a bar() that schedules notes. */
    const TRACKS = {
      harp: { bpm: 66, beats: 4, chords: [[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]], bar(ac, o, ch, t, b, r) { const seq = [0, 1, 2, 3, 4, 3, 2, 1], notes = [ch[0] - 12, ch[0], ch[1], ch[2], ch[0] + 12]; seq.forEach((s, i) => tone(ac, o, notes[s], t + i * b / 2 + r() * .012, { parts: HARP, dec: 2.6, vol: .11 })); pad(ac, o, [ch[0] - 12, ch[1] - 12], t, b * 4.2, .035); } },
      musicbox: { bpm: 84, beats: 3, chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], bar(ac, o, ch, t, b, r) { const top = [ch[2] + 12, ch[1] + 12, ch[0] + 12, ch[2] + 12, ch[1] + 24]; tone(ac, o, top[Math.floor(r() * 3)], t, { parts: BELL, dec: 2.4, vol: .1 }); tone(ac, o, top[Math.floor(r() * 4) + 1], t + b, { parts: BELL, dec: 2, vol: .07 }); tone(ac, o, top[Math.floor(r() * 3)], t + b * 2, { parts: BELL, dec: 2, vol: .08 }); if (r() > .5) tone(ac, o, top[4], t + b * 2.5, { parts: BELL, dec: 1.6, vol: .05 }); tone(ac, o, ch[0] - 12, t, { parts: HARP, dec: 2.8, vol: .07 }); } },
      piano: { bpm: 60, beats: 4, chords: [[63, 67, 70], [58, 62, 65], [60, 63, 67], [56, 60, 63]], bar(ac, o, ch, t, b, r) { tone(ac, o, ch[0] - 24, t, { parts: KEYS, dec: 4, vol: .1 }); [0, 1, 2, 1].forEach((k, i) => tone(ac, o, ch[k] + (i === 2 ? 12 : 0), t + b * (i + .5) + r() * .02, { parts: KEYS, dec: 3, vol: .075 })); if (r() > .35) tone(ac, o, ch[2] + 12 + (r() > .5 ? 2 : 0), t + b * 2, { parts: KEYS, dec: 3, vol: .06 }); } },
      ambient: { bpm: 50, beats: 4, chords: [[57, 61, 64, 68], [54, 57, 61, 64], [50, 54, 57, 61], [52, 56, 59, 64]], bar(ac, o, ch, t, b, r) { pad(ac, o, ch, t, b * 4.6, .05); const pent = [69, 71, 73, 76, 78, 81]; for (let i = 0; i < 3; i++) if (r() > .3) tone(ac, o, pent[Math.floor(r() * pent.length)], t + b * (i * 1.3 + r()), { parts: BELL, dec: 3.2, vol: .05 }); } }
    };
    function create(id) {
      const tr = TRACKS[id] || TRACKS.harp, AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return { play() { }, pause() { }, resume() { }, stop() { } };
      let ac = null, master, timer = null, next = 0, bar = 0, r = E.rng(11);
      const beat = 60 / tr.bpm;
      function sched() { while (next < ac.currentTime + 1.2) { tr.bar(ac, master, tr.chords[bar % tr.chords.length], next, beat, r); next += beat * tr.beats; bar++; } }
      return {
        play() {
          if (!ac) { ac = new AC(); master = ac.createGain(); master.gain.value = 0; const rv = makeReverb(ac, 2.8), wet = ac.createGain(), comp = ac.createDynamicsCompressor(); wet.gain.value = .55; master.connect(comp); master.connect(rv); rv.connect(wet); wet.connect(comp); comp.connect(ac.destination); next = ac.currentTime + .15; }
          if (ac.state === 'suspended') ac.resume();
          master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(.9, ac.currentTime, .8);
          if (next < ac.currentTime) next = ac.currentTime + .1;
          clearInterval(timer); timer = setInterval(sched, 250); sched();
        },
        pause() { if (!ac) return; clearInterval(timer); timer = null; master.gain.setTargetAtTime(0, ac.currentTime, .25); setTimeout(() => { if (!timer && ac) ac.suspend(); }, 900); },
        resume() { this.play(); },
        stop() { clearInterval(timer); if (ac) { ac.close(); ac = null; } }
      };
    }
    return { create, tracks: Object.keys(TRACKS) };
  })();

  /* ---------- the guest page (kad/index.html) ---------- */
  E.boot = function (root) {
    const fail = (msg) => { root.innerHTML = `<div class="ekv-missing"><p>${esc(msg)}</p><a href="../">NikahMate</a></div>`; };
    const d = E.decode(location.hash);
    if (!d) { fail(STR.ms.notFound + ' / ' + STR.en.notFound); return; }
    E.load(d.tpl).then(() => {
      const ctl = E.mount(root, d, { mode: 'invite', shareUrl: location.href.replace(/[?&]preview=1/, '') });
      E.current = ctl;
      const n = ctl.c.names;
      document.title = `${d.title} · ${n.pair}`;
      document.documentElement.lang = d.lang;
      const tc = E.byId[d.tpl].themeColor; if (tc) { let m = document.querySelector('meta[name=theme-color]'); if (m) m.content = tc; }
      document.body.style.background = E.byId[d.tpl].pageBg || '';
      window.addEventListener('message', ev => { const m = ev.data || {}; if (m.nmEkad === 'replay') ctl.replay(!!m.cover); if (m.nmEkad === 'open') ctl.open(); });
      window.addEventListener('hashchange', () => location.reload());
      if (/[?&]preview=1/.test(location.search)) { document.body.classList.add('ekv-is-preview'); try { parent.postMessage({ nmEkad: 'ready' }, '*'); } catch (e) { } }
    }).catch(() => fail(STR.ms.notFound));
  };
})();
