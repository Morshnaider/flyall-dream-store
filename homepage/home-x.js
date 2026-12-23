/* Four other home pages (Mor, 23.12.2026), by the address: ?home=map|tiles|wall|world. Each keeps the real header, the folded search she loved, the shelves and Sol of index.html,
   and changes what the page opens with and how one finds a place. Prices are the demo prices of home.js, a person a night. Shown side by side in concepts.html */
{
const X = (/[?&]home=(map|tiles|wall|world)\b/.exec(location.search) || [])[1], H = window.FlyHome;
if (X && H) {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], { PLACES, SAY, HFA, ils } = H;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, POSTER = '../assets/posters/', PERK = '../assets/perks/', FILM = '../POV%20Videos/', HAIFA = 'https://flyall.co.il/air-haifa';
const by = t => PLACES.find(p => p.t === t), hotels = PLACES.filter(p => !p.pack), shows = PLACES.filter(p => p.e !== undefined), num = v => Math.round(v).toLocaleString('en-US');
const ic = d => `<svg class="xi" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, NEXT = ic('<path d="M15 6l-6 6 6 6"/>'), HEART = ic('<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/>'), CLOSE = ic('<path d="M6 6l12 12M18 6 6 18"/>');
const use = id => `<svg class="xi" aria-hidden="true"><use href="#c-${id}"/></svg>`, out = u => window.open(u, '_blank', 'noopener');
const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
document.body.classList.add('x', `x-${X}`);
const top_ = $('.top'), stage = el('div', 'x-stage'), h1 = $('#searchhost h1');
/* a film plays only while it is on the screen */
const see = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on && !still) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .3 });
const films = r => $$('video[data-src]', r).forEach(v => { v.muted = true; see.observe(v); });
const film = (src, poster) => `<video muted loop playsinline preload="none" poster="${poster}" data-src="${src}"></video>`, story = n => film(`sol/story/${n}.mp4`, `sol/story/${n}.jpg`), show_ = n => film(`${FILM}${n}.mp4`, `${POSTER}${n}.jpg`);
const pic = p => `<img src="${p.i}" style="object-position:${p.p || '50% 50%'}" alt="">`;
/* today's deal ends at midnight */
const left = () => { const d = new Date(), e = new Date(d); e.setHours(24, 0, 0, 0); const s = Math.floor((e - d) / 1e3); return [s / 3600, s / 60 % 60, s % 60].map(x => String(Math.floor(x)).padStart(2, '0')).join(':'); };
setInterval(() => $$('.x-ck').forEach(c => { c.textContent = left(); }), 1000);

/* --- one place, opened from the map or the wall: the hotel, the flight and Sol, together --- */
const sheet = document.body.appendChild(el('dialog', 'x-pl')); sheet.setAttribute('aria-labelledby', 'x-pl-h');
const openPlace = p => {
  const hfa = HFA.includes(p.t);
  sheet.innerHTML = `<div class="x-pl-i">${pic(p)}<button type="button" class="x-x" data-a="x" aria-label="סגירה">${CLOSE}</button><h2 id="x-pl-h">${p.t}</h2><p>${SAY[p.t] || p.c}</p></div>
    <div class="x-pl-b"><button type="button" class="x-row main" data-a="hotel">${use('bed')}<span><b>מלון</b><small>מ־${ils(H.night(p))} לאדם ללילה${!H.guest && H.covered(p) ? ', מכוסה בנקודות שלך' : ''}</small></span>${NEXT}</button>
    <button type="button" class="x-row" data-a="fly">${use('fly')}<span><b>טיסה</b><small>בוחרים תאריכים ורואים מחירים</small></span>${NEXT}</button>
    ${hfa ? `<button type="button" class="x-row" data-a="hfa"><img src="photos/airhaifa.webp" alt=""><span><b>אייר חיפה, ישר מחיפה</b><small>${H.guest ? 'למחזיקי כרטיס FlyAll, בנקודות' : 'משלמים בנקודות'}</small></span>${NEXT}</button>` : ''}
    <button type="button" class="x-row" data-a="sol"><img src="sol/smile.jpg" alt=""><span><b>לשאול את סול</b><small>מתי כדאי, ומה עושים שם</small></span>${NEXT}</button></div>`;
  sheet.onclick = e => { const a = e.target === sheet ? 'x' : (e.target.closest('[data-a]') || { dataset: {} }).dataset.a; if (!a) return; sheet.close();
    if (a === 'hotel') H.toStay(p); else if (a === 'fly') H.search('fly', p); else if (a === 'hfa') out(HAIFA); else if (a === 'sol') H.sol(`מה עושים ב${p.t}?`); };
  sheet.showModal();
};
const openShow = p => { location.href = H.toDream(p.e); };

/* ============ 1. the map: how far the money goes ============ */
const HF_AT = [['אתונה', 23.73, 37.98], ['לרנקה', 33.62, 34.9], ['פאפוס', 32.42, 34.77], ['סלוניקי', 22.94, 40.64], ['סופיה', 23.32, 42.7], ['אילת', 34.95, 29.56]], HF = [35, 32.8];
const map = () => {
  top_.prepend(stage);
  stage.innerHTML = `<canvas aria-hidden="true"></canvas><div class="m-pins"></div><div class="m-end"><div class="m-lay" role="group" aria-label="מה להראות על המפה"><button type="button" data-l="money" aria-pressed="true">לפי תקציב</button><button type="button" data-l="hfa" aria-pressed="false"><img src="photos/airhaifa.webp" alt="">אייר חיפה</button><button type="button" data-l="stars" aria-pressed="false"><b dir="ltr">Allstars</b></button><button type="button" data-l="sol" aria-pressed="false"><img class="r" src="sol/smile.jpg" alt="">סול</button></div>
    <div class="m-box"><div class="m-say" aria-live="polite"></div><div class="m-money"><input type="range" min="130" max="720" step="10" value="320" aria-label="עד כמה לאדם ללילה"></div><div class="m-row"></div></div></div>
    <button type="button" class="m-far" aria-pressed="false">${ic('<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/>')}<span>כל העולם</span></button>`;
  const cv = $('canvas', stage), g = cv.getContext('2d'), pins = $('.m-pins', stage), say = $('.m-say', stage), row = $('.m-row', stage), rng = $('input', stage), box = $('.m-end', stage), far = $('.m-far', stage);
  let land = null, W = 0, Hh = 0, cy = 0, layer = 'money', cam = { lon: 22, lat: 41, s: 9 }, aim = null, raf = 0, t0 = 0, hi = 0, lo_ = 0, L = [], sel = null, grab = null, hadDrag = false;
  const merc = a => Math.log(Math.tan(Math.PI / 4 + a * Math.PI / 360)) * 180 / Math.PI, back = m => (Math.atan(Math.exp(m * Math.PI / 180)) * 2 - Math.PI / 2) * 180 / Math.PI;
  const at = (lon, lat) => [(lon - cam.lon) * cam.s + W / 2, cy - (merc(lat) - merc(cam.lat)) * cam.s];
  const wide = () => W > 900, VIEW = () => ({ money: { lon: wide() ? 24 : 19.5, lat: wide() ? 42 : 42.6, s: wide() ? 17 : 11 }, hfa: { lon: 28.8, lat: 36.4, s: wide() ? 30 : 18 }, stars: { lon: wide() ? 8 : 3, lat: 46.5, s: wide() ? 24 : 17 }, sol: { lon: 76, lat: 10, s: wide() ? 9 : 4.3 }, far: { lon: wide() ? 40 : 32, lat: 25, s: wide() ? 5 : 1.75 } });
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = stage.clientWidth; Hh = stage.clientHeight; cv.width = W * d; cv.height = Hh * d; g.setTransform(d, 0, 0, d, 0, 0); const a = $('#widget .search').getBoundingClientRect().bottom - stage.getBoundingClientRect().top, b = Hh - box.offsetHeight; cy = (a + b) / 2 + 6; hi = a + 40; lo_ = b - 26; };
  const cap = () => +rng.value, on = p => layer !== 'money' || H.night(p) <= cap();
  const list = () => layer === 'hfa' ? HF_AT.map(([t, lon, lat]) => ({ t, at: [lon, lat], p: by(t), lab: t })) : layer === 'stars' ? shows.map(p => ({ t: p.t, at: p.at, p, lab: num(p.pack) })) : hotels.filter(p => layer !== 'sol' || /חם/.test(p.w)).map(p => ({ t: p.t, at: p.at, p, lab: ils(H.night(p)) }));
  const hit = i => { if (hadDrag) return; if (layer === 'stars') openShow(i.p); else if (i.p) openPlace(i.p); else out(HAIFA); };
  const build = () => {                                   /* the places of this layer: pins on the map, and the same ones as a row of cards */
    L = list(); if (layer === 'money') L.sort((a, b) => H.night(b.p) - H.night(a.p)); pins.innerHTML = '';
    L.forEach(i => { const b = i.el = el('button', 'm-pin' + (i.p && layer !== 'hfa' ? '' : ' bare'), `${i.p && layer !== 'hfa' ? pic(i.p) : ''}<span>${i.lab}</span>`); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); b.onclick = () => hit(i); pins.append(b); });
    fill(true);
  };
  const fill = fresh => {
    const ok = L.filter(i => !i.p || on(i.p)), cards = layer === 'money' ? [...ok].sort((a, b) => (sel === b) - (sel === a) || H.night(a.p) - H.night(b.p)) : ok;
    say.innerHTML = layer === 'money' ? `<span>עד <b>${ils(cap())}</b> לאדם ללילה</span><em>${ok.length === 1 ? 'יעד אחד' : `${ok.length} יעדים`}</em>` : layer === 'hfa' ? `<span>טסים <b>ישר מחיפה</b>${H.guest ? ', עם כרטיס FlyAll' : ', ומשלמים בנקודות'}</span>` : layer === 'stars' ? '<span><b>הופעה או משחק</b>, בכסף FlyAll / ₪</span>' : '<span><b>סול:</b> אלה המקומות החמים בפברואר</span><button type="button" class="m-ask">לשאול עוד</button>';
    $('.m-money', stage).hidden = layer !== 'money'; const a = $('.m-ask', say); if (a) a.onclick = () => H.sol('איפה חם בפברואר?');
    row.innerHTML = cards.map(i => `<button type="button" data-n="${L.indexOf(i)}">${i.p ? pic(i.p) : '<img class="lg" src="photos/airhaifa.webp" alt="">'}<span><b>${i.t}</b><small>${layer === 'money' || layer === 'sol' ? `מ־${ils(H.night(i.p))} ללילה` : layer === 'stars' ? `מ־${num(i.p.pack)}, ${i.p.d}` : 'מחיפה'}</small></span></button>`).join('') || '<p>כאן עוד אין יעדים. אפשר להזיז קצת למעלה</p>';
    if (fresh) row.scrollLeft = 0; far.hidden = layer !== 'money'; draw();
  };
  row.onclick = e => { const b = e.target.closest('[data-n]'); if (b) { hadDrag = false; hit(L[b.dataset.n]); } };
  /* the card in front is the place the map looks at, once the row has been moved by hand */
  let rowT; row.addEventListener('scroll', () => { clearTimeout(rowT); rowT = setTimeout(() => { if (!row.matches(':hover') && !rowBy) return; rowBy = false; const r = row.getBoundingClientRect(), c = $$('[data-n]', row).find(x => x.getBoundingClientRect().right <= r.right + 30); if (c && row.scrollLeft) { sel = L[c.dataset.n]; fly({ lon: sel.at[0], lat: sel.at[1], s: Math.max(cam.s, VIEW()[layer].s) }); } }, 140); }, { passive: true });
  let rowBy = false; row.addEventListener('pointerdown', () => { rowBy = true; }); row.addEventListener('touchstart', () => { rowBy = true; }, { passive: true });
  const place = () => {                                  /* the photo bubbles that fit; the rest are lights */
    const put = []; const order = [...L].sort((a, b) => (b === sel) - (a === sel) || (b.p && on(b.p) ? 1 : 0) - (a.p && on(a.p) ? 1 : 0));
    order.forEach(i => { const [x, y] = at(...i.at), lit = !i.p || on(i.p), bare = i.el.classList.contains('bare'), w = bare ? 58 : 54, h = bare ? 30 : 66, room = lit && !(layer === 'money' && !wide() && x < 142 && y < hi + 42) && y > hi && y < lo_ && x > 24 && x < W - 24 && !put.some(q => Math.abs(q[0] - x) < w && Math.abs(q[1] - y) < h); if (room) put.push([x, y]);
      i.el.className = `m-pin${bare ? ' bare' : ''}${lit ? room ? ' big' : ' dot' : ' off'}${i === sel ? ' sel' : ''}`; i.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; i.xy = [x, y, lit]; });
  };
  const draw = (now = performance.now()) => {
    if (!land || !W) return; place(); g.clearRect(0, 0, W, Hh); const step = wide() ? 9 : 7, d = step / cam.s, m0 = merc(cam.lat), lit = L.filter(i => i.xy[2]).map(i => i.xy);
    for (let m = Math.ceil((m0 - (Hh - cy) / cam.s) / d) * d; m < m0 + cy / cam.s; m += d) { const la = back(m), yy = Math.min(511, Math.max(0, Math.floor((.5 - la / 180) * 512))), y = cy - (m - m0) * cam.s;
      for (let lo = Math.ceil((cam.lon - W / 2 / cam.s) / d) * d; lo < cam.lon + W / 2 / cam.s; lo += d) { if (land[yy * 1024 + ((Math.floor((lo / 360 + .5) * 1024) % 1024) + 1024) % 1024] < 120) continue; const x = (lo - cam.lon) * cam.s + W / 2; let k = 0; for (const q of lit) { const r = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (r < 4900) k = Math.max(k, 1 - r / 4900); }
        g.fillStyle = k ? `rgba(${Math.round(150 - 20 * k)},${Math.round(160 - 86 * k)},${Math.round(226 + 8 * k)},${(.62 + .38 * k).toFixed(2)})` : 'rgba(146,160,214,.62)'; g.beginPath(); g.arc(x, y, step * (.27 + .1 * k), 0, 7); g.fill(); } }
    if (layer === 'hfa') { const [hx, hy] = at(...HF), k = still ? 1 : Math.min(1, (now - t0 - 350) / 900); if (k > 0) L.forEach(i => { const [x, y] = i.xy, mx = (hx + x) / 2, my = Math.min(hy, y) - Math.abs(hx - x) * .28 - 8, gr = g.createLinearGradient(hx, hy, x, y); gr.addColorStop(0, '#1B5ECE'); gr.addColorStop(1, '#F63DE4'); g.strokeStyle = gr; g.lineWidth = 2.2; g.beginPath(); g.moveTo(hx, hy); for (let t = .04; t <= k; t += .04) g.lineTo((1 - t) ** 2 * hx + 2 * t * (1 - t) * mx + t * t * x, (1 - t) ** 2 * hy + 2 * t * (1 - t) * my + t * t * y); g.stroke(); });
      g.fillStyle = '#1B5ECE'; g.beginPath(); g.arc(hx, hy, 7, 0, 7); g.fill(); g.fillStyle = '#040F21'; g.font = '700 16px Ploni'; g.textAlign = 'left'; g.direction = 'rtl'; g.fillText('חיפה', hx + 44, hy + 6); }
  };
  const fly = to => { aim = { ...to }; const from = { ...cam }, b = performance.now(), T = still ? 1 : 850; cancelAnimationFrame(raf); const f = now => { const k = Math.min(1, (now - b) / T), e = 1 - (1 - k) ** 3; cam = { lon: from.lon + (aim.lon - from.lon) * e, lat: from.lat + (aim.lat - from.lat) * e, s: from.s * (aim.s / from.s) ** e }; draw(now); if (k < 1 || layer === 'hfa' && now - t0 < 1400) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
  const turn = l => { layer = l; sel = null; t0 = performance.now(); $$('[data-l]', stage).forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l)); far.setAttribute('aria-pressed', false); build(); size(); fly(VIEW()[l]); };
  $('.m-lay', stage).onclick = e => { const b = e.target.closest('[data-l]'); if (b) turn(b.dataset.l); };
  const track = () => rng.style.setProperty('--v', `${(cap() - 130) / 5.9}%`); rng.oninput = () => { sel = null; track(); fill(true); };
  far.onclick = () => { const v = far.getAttribute('aria-pressed') !== 'true'; far.setAttribute('aria-pressed', v); sel = null; fly(VIEW()[v ? 'far' : 'money']); };
  /* the map is dragged sideways; up and down stays the page's own scroll on a phone */
  stage.addEventListener('pointerdown', e => { hadDrag = false; if (e.target.closest('.m-end,.m-far')) return; grab = [e.clientX, e.clientY, { ...cam }]; cancelAnimationFrame(raf); });
  addEventListener('pointermove', e => { if (!grab) return; const dx = e.clientX - grab[0], dy = e.pointerType === 'mouse' ? e.clientY - grab[1] : 0; if (Math.hypot(dx, dy) > 6) hadDrag = true; cam = { ...grab[2], lon: Math.max(-120, Math.min(150, grab[2].lon - dx / cam.s)), lat: Math.max(-35, Math.min(62, back(merc(grab[2].lat) + dy / cam.s))) }; draw(); });
  ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { grab = null; }));
  const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const q = c.getContext('2d'); q.drawImage(im, 0, 0); const d = q.getImageData(0, 0, 1024, 512).data; land = new Uint8Array(1024 * 512); for (let i = 0; i < land.length; i++) land[i] = d[i * 4]; size(); draw(); }; im.src = 'photos/land.png';
  addEventListener('resize', () => { size(); fly(VIEW()[layer]); }); track();
  new ResizeObserver(() => { size(); draw(); }).observe(box);
  return () => { h1.innerHTML = 'לאן <b>הכסף מגיע?</b>'; turn('money'); };
};

/* ============ 2. the tiles: one big number, and the whole of FlyAll in tiles (Revolut's home and lifestyle pages) ============ */
const tiles = () => {
  top_.append(stage); const sec = $('#shelves').appendChild(el('section', 'in')); sec.id = 'x-tiles'; let edit = false, gone = new Set();
  const SL = () => [
    { c: ['#1F7FD0', '#0D3F9A'], p: by('אתונה'), k: 'אתונה, רק היום', n: '30%', s: 'הנחה על כל המלונות', b: 'לראות מלונות', a: () => H.toStay(by('אתונה')) },
    { c: ['#8A4BE8', '#3B1F9E'], p: by('סנטוריני'), k: 'סנטוריני, מבצע השבוע', n: ils(H.night(by('סנטוריני'))), s: 'לאדם ללילה, חצי מחיר', b: 'להזמין', a: () => H.toStay(by('סנטוריני')) },
    { c: ['#D93BB4', '#5B1E86'], p: { i: `${POSTER}0_Concert_Crowd_720x1280.jpg`, p: '50% 30%' }, k: 'סלין דיון, פריז', n: '5,700', s: 'כסף FlyAll / ₪, עם טיסה ומלון', b: 'לכל החוויות', a: () => openShow(by('סלין דיון')) },
    { c: ['#0E9C8D', '#0A4F66'], p: by('קראבי'), k: 'תאילנד', n: 'פי 1.5', s: H.guest ? 'שווות הנקודות, עם כרטיס FlyAll' : 'שוות הנקודות שלך', b: 'לראות מלונות', a: () => H.toStay(by('קראבי')) },
  ];
  let S = []; const bg = () => { const r = $('.r-row', stage), w = r.clientWidth, i = Math.round(Math.abs(r.scrollLeft) / w) || 0, s = S[Math.min(i, S.length - 1)]; top_.style.setProperty('--c1', s.c[0]); top_.style.setProperty('--c2', s.c[1]); $$('.r-dots i', stage).forEach((d, j) => d.classList.toggle('on', j === i)); $$('.r-s', stage).forEach((d, j) => d.classList.toggle('on', j === i)); };
  const face = () => {
    S = SL(); stage.innerHTML = `<div class="r-row" tabindex="0" aria-label="המבצעים של היום">${S.map((s, i) => `<article class="r-s"><p>${s.k}</p><strong dir="auto">${s.n}</strong><p>${s.s}</p><button type="button" data-s="${i}">${s.b}</button><span class="r-arch">${pic(s.p)}</span></article>`).join('')}</div><div class="r-dots" aria-hidden="true">${S.map(() => '<i></i>').join('')}</div>
      <div class="r-ways" role="group" aria-label="מה מחפשים"><button type="button" data-q=""><i>${use('bed')}</i>מלונות</button><button type="button" data-q="fly"><i>${use('fly')}</i>טיסות</button><button type="button" data-q="חוויות"><i>${use('pack')}</i>חוויות</button><button type="button" data-q="sol"><i><img src="sol/smile.jpg" alt=""></i>סול</button></div>`;
    $('.r-row', stage).addEventListener('scroll', bg, { passive: true }); bg();
  };
  stage.onclick = e => { const s = e.target.closest('[data-s]'), q = e.target.closest('[data-q]'); if (s) S[s.dataset.s].a(); else if (q) q.dataset.q === 'sol' ? H.sol() : H.search(q.dataset.q); };
  const T = () => [
    H.trip && ['trip', 'wide pic', `${pic(by('פריז'))}<b>עוד 5 ימים לפריז</b><small>הטיסה והמלון מסודרים</small>`, () => { location.href = `my.html?home=${X}${location.hash}`; }],
    H.guest && ['card', 'wide card', '<b>הקפה של הבוקר לוקח אתכם לחופשה</b><small>כל קנייה בכרטיס FlyAll צוברת נקודות</small><img src="photos/flyall-card.webp" alt=""><em>להזמין את הכרטיס</em>', () => H.go('card')],
    !H.guest && ['pts', 'grad', `<small>הנקודות שלך</small><strong>${num(H.points)}</strong><small>${H.points && H.covered(by('סנטוריני')) ? 'מכסות מלון בסנטוריני' : 'שוות כסף בכל הזמנה'}</small>`, () => H.openRank()],
    ['vs', 'duel', '<small>אותו מלון</small><s>Booking ₪1,240</s><strong>₪1,090</strong><small>ב־FlyAll, בהתחייבות</small>', () => H.search('')],
    ['hfa', 'sky', '<img src="photos/airhaifa.webp" alt=""><b>אייר חיפה</b><small>בנקודות, ישר מחיפה</small>', () => out(HAIFA)],
    ['stars', 'pic tall', `${show_('0_Football_Stadium_720x1280')}<b dir="ltr">Allstars</b><small>הופעות ומשחקים</small>`, () => { location.href = H.toDream('../allstars/pov-all-v2.html'); }],
    !H.guest && ['again', 'pic', `${pic(by('רומא'))}<i>ירד ב־₪40</i><b>רומא</b><small>החיפוש האחרון שלך</small>`, () => H.toStay(by('רומא'))],
    ['fash', 'pic', '<img src="photos/fashion-show.jpg" style="object-position:50% 20%" alt=""><b>אופנה</b><small>עם מוטי רייף</small>', () => H.toast('דף האופנה נפתח בעמוד הבית הרגיל')],
    ['sol', 'wide sol', `<img src="sol/smile.jpg" alt=""><b>סול, מה בא לך לשאול?</b><span>${(H.guest ? [] : ['מה אני יכול לקנות בנקודות שלי?']).concat('איפה חם בפברואר?', 'סופ״ש זוגי עד 2,000 ש״ח').slice(0, 2).map(t => `<button type="button" data-ask="${t}">${t}</button>`).join('')}</span>`, () => H.sol()],
    ['add', 'wide add', `<b>לפני שטסים</b><span>${[['photos/addon-esim.jpg', 'eSIM', 90], [`${PERK}premium-lounge.jpg`, 'טרקלין', 180], [`${PERK}vip-transfer.jpg`, 'העברה', 390]].map(([i, t, p]) => `<button type="button" data-add="${t}"><img src="${i}" alt=""><b>${t}</b><small>${ils(p)}</small></button>`).join('')}</span>`, null],
    ['bali', 'pic', `${pic(by('באלי'))}<b>באלי</b><small>מ־${ils(H.night(by('באלי')))} ללילה</small>`, () => openPlace(by('באלי'))],
    ['prague', 'pic', `${pic(by('פראג'))}<b>פראג</b><small>מ־${ils(H.night(by('פראג')))} ללילה</small>`, () => openPlace(by('פראג'))],
  ].filter(Boolean);
  const grid = () => {
    const A = T(); sec.innerHTML = `<div class="b-top"><h2 class="h">הכול <b>במקום אחד</b></h2><button type="button" class="b-ed" aria-pressed="${edit}">${edit ? 'סיימתי' : 'לסדר את האריחים'}</button></div><div class="b-grid${edit ? ' ed' : ''}">${A.filter(t => !gone.has(t[0])).map(([k, c, h, go]) => go && k !== 'sol' ? `<div class="b ${c}" data-b="${k}"><button type="button" class="b-go" data-tile="${k}">${h}</button>${edit ? `<button type="button" class="b-x" data-x="${k}" aria-label="להסתיר את האריח">${CLOSE}</button>` : ''}</div>` : `<div class="b ${c}" data-b="${k}">${h}${edit ? `<button type="button" class="b-x" data-x="${k}" aria-label="להסתיר את האריח">${CLOSE}</button>` : ''}</div>`).join('')}</div>${gone.size ? '<button type="button" class="b-all">להחזיר את כל האריחים</button>' : ''}`; films(sec);
  };
  sec.onclick = e => { const x = e.target.closest('[data-x]'), a = e.target.closest('[data-ask]'), d = e.target.closest('[data-add]'), g = e.target.closest('[data-tile]');
    if (e.target.closest('.b-ed')) { edit = !edit; grid(); $('.b-ed', sec).focus({ preventScroll: true }); } else if (e.target.closest('.b-all')) { gone.clear(); grid(); } else if (x) { gone.add(x.dataset.x); grid(); } else if (edit) return; else if (a) H.sol(a.dataset.ask); else if (d) H.toast(`${d.dataset.add}: באתר האמיתי נפתח דף ההזמנה`); else if (g) T().find(t => t[0] === g.dataset.tile)[3](); };
  return () => { h1.innerHTML = 'הכול <b>במקום אחד</b>'; face(); grid(); };
};

/* ============ 3. the wall: photos first, and everything FlyAll has is one of them ============ */
const wall = () => {
  top_.prepend(stage); const sec = $('#shelves').appendChild(el('section', 'in')); sec.id = 'x-wall'; let tag = '', kept = new Set();
  const D = ['santorini', 'bangkok', 'prague', 'zanzibar', 'rome', 'krabi', 'london', 'athens', 'bali', 'tokyo', 'lisbon', 'phuket'];
  const col = (a, n) => { const L = D.filter((_, i) => i % 3 === a).map(i => `<img src="photos/${i}.jpg" alt="">`).join(''); return `<div class="w-c c${n}">${L}${L}</div>`; }; stage.innerHTML = col(0, 1) + col(1, 2) + col(2, 3); stage.setAttribute('aria-hidden', 'true');
  const pl = (t, h, x = {}) => { const p = by(t); return { k: t, h, w: p.w, i: x.v ? story(x.v) : pic(p), b: t, s: `מ־${ils(H.night(p))} לאדם ללילה`, y: x.y, go: () => openPlace(p), pts: H.covered(p) }; }, sh = (t, h, f) => { const p = by(t); return { k: t, h, w: 'חוויה', i: f ? show_(f) : pic(p), b: t, s: `מ־${num(p.pack)} כסף FlyAll / ₪`, y: 'Allstars', go: () => openShow(p) }; };
  const IT = () => [
    pl('סנטוריני', 300, { v: 'boat' }), { k: 'today', h: 200, w: 'עיר קרוב ים', i: pic(by('אתונה')), b: 'אתונה ב־30% הנחה', s: 'עוד <bdi class="x-ck"></bdi>', y: 'רק היום', go: () => openPlace(by('אתונה')) },
    pl('בנגקוק', 210), sh('סלין דיון', 290, '0_Concert_Crowd_720x1280'), H.trip ? { k: 'trip', h: 170, w: '', i: pic(by('פריז')), b: 'עוד 5 ימים לפריז', s: 'להזמנה שלי', go: () => { location.href = `my.html?home=${X}${location.hash}`; } } : null,
    { k: 'vs', c: 'w-txt', h: 190, w: '', b: 'זול יותר מ־Booking. בהתחייבות.', s: 'לחפש מלון', go: () => H.search('') }, pl('קראבי', 280), { k: 'hfa', c: 'w-hfa', h: 190, w: 'קרוב', i: '<img src="photos/airhaifa.webp" alt="">', b: 'אייר חיפה', s: 'בנקודות, ישר מחיפה', go: () => out(HAIFA) },
    pl('פראג', 230), { k: 'sol', h: 270, w: '', i: story('sunset'), b: 'לא מצאתם? ספרו לי מה בא לכם', s: 'סול, סוכנת ה־AI של FlyAll', go: () => H.sol() }, sh('רולאן גארוס', 210), pl('זנזיבר', 250),
    H.guest ? { k: 'card', c: 'w-card', h: 200, w: '', i: '<img src="photos/flyall-card.webp" alt="">', b: 'כל קנייה צוברת לחופשה', s: 'להזמין את הכרטיס', go: () => H.go('card') } : { k: 'rome', h: 200, w: 'עיר', i: pic(by('רומא')), b: 'רומא', s: 'החיפוש האחרון שלך', y: 'ירד ב־₪40', go: () => openPlace(by('רומא')) },
    pl('כרתים', 260), pl('לונדון', 220), sh('אל קלאסיקו', 280, '0_Football_Soccer_720x1280'), pl('באלי', 210), pl('ליסבון', 250), { k: 'fash', h: 230, w: '', i: '<img src="photos/fashion-show.jpg" style="object-position:50% 20%" alt="">', b: 'אופנה', s: 'עם מוטי רייף', go: () => H.toast('דף האופנה נפתח בעמוד הבית הרגיל') }, pl('טוקיו', 240),
  ].filter(Boolean);
  let I = [], cols = []; const CH = () => [['', 'הכול'], ['ים', 'ים'], ['עיר', 'עיר'], ['קרוב', 'קרוב'], ['חוויה', 'הופעות ומשחקים'], ...(H.guest ? [] : [['pts', 'מכוסה בנקודות']]), ...(kept.size ? [['kept', `שמרתי (${kept.size})`]] : [])];
  const bar = () => { $('.w-bar', sec).innerHTML = CH().map(([k, t]) => `<button type="button" data-t="${k}" aria-pressed="${k === tag}">${t}</button>`).join(''); };
  const lay = () => {
    const n = innerWidth >= 1100 ? 5 : innerWidth >= 700 ? 3 : 2, L = I.filter(x => !tag || (tag === 'kept' ? kept.has(x.k) : tag === 'pts' ? x.pts : x.w.split(' ').includes(tag))), hs = Array(n).fill(0).map((_, i) => i % 2 ? 34 : 0), c = Array(n).fill('');
    L.forEach(x => { const j = hs.indexOf(Math.min(...hs)); hs[j] += x.h + 12; c[j] += `<div class="w-t ${x.c || ''}" style="height:${x.h}px"><button type="button" class="w-go" data-w="${I.indexOf(x)}">${x.i || ''}${x.y ? `<i${x.y === 'Allstars' ? ' class="q" dir="ltr"' : ''}>${x.y}</i>` : ''}<span><b>${x.b}</b><small>${x.s}</small></span></button>${x.pts !== undefined || /חוויה/.test(x.w) ? `<button type="button" class="w-h" data-h="${x.k}" aria-pressed="${kept.has(x.k)}" aria-label="לשמור את ${x.b}">${HEART}</button>` : ''}</div>`; });
    $('.w-g', sec).innerHTML = L.length ? c.map(h => `<div>${h}</div>`).join('') : '<p>עוד לא שמרת כלום. לוחצים על הלב, והתמונה מחכה כאן</p>'; cols = $$('.w-g>div', sec); films(sec); drift();
  };
  /* while scrolling, every second column goes a little faster than its neighbour */
  const drift = () => { if (still || !cols.length) return; const y = sec.getBoundingClientRect().top - innerHeight * .6, k = Math.max(-1200, Math.min(0, y)); cols.forEach((c, i) => { c.style.transform = i % 2 ? `translateY(${(k * .05).toFixed(1)}px)` : ''; }); }; addEventListener('scroll', () => requestAnimationFrame(drift), { passive: true });
  sec.innerHTML = '<div class="w-bar" role="group" aria-label="מה להראות"></div><div class="w-g"></div>';
  sec.onclick = e => { const t = e.target.closest('[data-t]'), h = e.target.closest('[data-h]'), w = e.target.closest('[data-w]');
    if (t) { tag = t.dataset.t; bar(); lay(); $(`[data-t="${tag}"]`, sec).focus({ preventScroll: true }); } else if (h) { const k = h.dataset.h; kept.has(k) ? kept.delete(k) : kept.add(k); h.setAttribute('aria-pressed', kept.has(k)); if (!kept.size && tag === 'kept') tag = ''; bar(); if (tag === 'kept' || !kept.size && !tag) lay(); } else if (w) I[w.dataset.w].go(); };
  let was = innerWidth; addEventListener('resize', () => { if (innerWidth !== was) { was = innerWidth; lay(); } });
  return () => { h1.innerHTML = 'מה <b>בא לכם?</b>'; tag = ''; I = IT(); bar(); lay(); };
};

/* ============ 4. in through the destination: the opening is a place, a swipe brings the next, and the page goes on under it ============ */
const world = () => {
  top_.prepend(stage); let S = [], cur = 0;
  const pl = (t, x = {}) => { const p = by(t), hfa = HFA.includes(t); return { t, i: x.v ? `<img class="o-b" src="sol/story/${x.v}.jpg" alt="">${story(x.v)}` : pic(p), s: x.s || SAY[t], y: x.y, th: p.i, b: [[`מלון <b>מ־${ils(H.night(p))}</b>`, () => H.toStay(p)], hfa ? [`<img src="photos/airhaifa.webp" alt="">${H.guest ? 'אייר חיפה' : 'אייר חיפה <b>בנקודות</b>'}`, () => out(HAIFA)] : ['טיסה', () => H.search('fly', p)]] }; }, sh = (t, x) => { const p = by(t); return { t: x.t, m: 1, i: x.f ? show_(x.f) : pic(p), y: '<b dir="ltr">Allstars</b> by FlyAll', s: `כרטיס, טיסה ומלון, מ־<b>${num(p.pack)}</b> כסף FlyAll / ₪`, th: p.i, b: [['לחוויה הזאת', () => openShow(p)]] }; };
  const L = () => [
    pl('סנטוריני', H.guest ? {} : { y: 'מכוסה בנקודות שלך' }), pl('אתונה', { y: 'רק היום, עוד <bdi class="x-ck"></bdi>', s: '30% הנחה על כל המלונות, עד חצות' }), sh('סלין דיון', { t: 'סלין דיון בפריז', f: '0_Concert_Crowd_720x1280' }), pl('בנגקוק', { v: 'food', y: H.guest ? 'סול אכלה כאן' : 'הנקודות שוות פי 1.5' }), pl('רומא', H.guest ? {} : { y: 'ירד ב־₪40 מאז שחיפשת' }), pl('זנזיבר'), pl('פראג'), sh('רולאן גארוס', { t: 'רולאן גארוס, פריז' }), pl('קראבי'), pl('טביליסי'),
  ];
  const row = el('div', 'o-row'), nav = el('div', 'o-nav'); row.tabIndex = 0; row.setAttribute('aria-label', 'יעדים, מחליקים לצד'); stage.append(row, nav);
  const to = i => row.scrollTo({ left: -((i + S.length) % S.length) * row.clientWidth, behavior: still ? 'auto' : 'smooth' });
  const move = () => { const w = row.clientWidth; $$('.o-s', row).forEach(s => { const r = s.getBoundingClientRect(), d = Math.max(-1, Math.min(1, (r.left - row.getBoundingClientRect().left) / w)); s.style.setProperty('--d', d.toFixed(3)); s.style.setProperty('--a', Math.abs(d).toFixed(3)); }); const i = Math.round(Math.abs(row.scrollLeft) / w); if (i !== cur) { cur = i; next(); } };
  const next = () => { const n = S[(cur + 1) % S.length]; $$('.o-s', row).forEach((s, i) => { s.classList.toggle('on', i === cur); s.inert = i !== cur; }); nav.innerHTML = `<div class="o-bar" aria-hidden="true">${S.map((_, i) => `<i class="${i <= cur ? 'on' : ''}"></i>`).join('')}</div><button type="button" class="o-p" aria-label="היעד הקודם"${cur ? '' : ' disabled'}>${ic('<path d="M9 6l6 6-6 6"/>')}</button><button type="button" class="o-n" aria-label="היעד הבא, ${n.t}"><span><small>היעד הבא</small><b>${n.t}</b></span><img src="${n.th}" alt=""></button>`; };
  nav.onclick = e => { if (e.target.closest('.o-n')) to(cur + 1); else if (e.target.closest('.o-p')) to(cur - 1); }; row.addEventListener('scroll', () => requestAnimationFrame(move), { passive: true }); addEventListener('resize', move);
  row.onclick = e => { const b = e.target.closest('[data-b]'), q = e.target.closest('[data-sol]'); if (q) H.sol(`מה עושים ב${q.dataset.sol}?`); else if (b) { const [i, j] = b.dataset.b.split('.'); S[i].b[j][1](); } };
  return () => { h1.innerHTML = 'לאן <b>בא לכם?</b>'; S = L(); row.innerHTML = S.map((s, i) => `<section class="o-s" aria-label="${s.t}"><div class="o-i${s.i.includes('o-b') ? ' her' : ''}">${s.i}</div><div class="o-t">${s.y ? `<span class="o-y">${s.y}</span>` : ''}<h2${s.m ? ' class="m"' : ''}>${s.t}</h2><p>${s.s}</p><div class="o-b_">${s.b.map(([t], j) => `<button type="button" data-b="${i}.${j}">${t}</button>`).join('')}${s.m ? '' : `<button type="button" class="o-sol" data-sol="${s.t}" aria-label="לשאול את סול על ${s.t}"><img src="sol/smile.jpg" alt=""></button>`}</div></div></section>`).join(''); row.scrollLeft = 0; cur = 0; next(); move(); films(row); };
};

const ORDER = {
  map: (g, t) => g ? ['why', 'card', 'deals', 'dream', 'sol', 'extras', 'solband', 'faq'] : [...(t ? ['trip'] : []), 'deals', 'again', 'dream', 'sol', 'why', 'extras', 'solband', 'faq'],
  tiles: g => ['x-tiles', ...(g ? ['card'] : []), 'sol', 'faq'],
  wall: g => ['x-wall', ...(g ? ['why', 'card'] : ['why']), 'faq'],
  world: (g, t) => g ? ['why', 'card', 'deals', 'dream', 'extras', 'solband', 'faq'] : ['deals', 'again', ...(t ? ['trip'] : []), 'dream', 'why', 'extras', 'solband', 'faq'],
};
const paint = { map, tiles, wall, world }[X]();
/* the round Sol button waits until the opening is behind: the opening has her inside it */
const past = () => document.body.classList.toggle('x-top', scrollY < top_.offsetHeight - innerHeight * .55); addEventListener('scroll', past, { passive: true }); past();
window.FlyX = { order: ORDER[X], paint };
H.show(); past();
}
}
