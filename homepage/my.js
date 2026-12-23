/* My orders, on the planet. One entry is one trip; a trip holds the orders made for it (a hotel and a flight to the same place and dates). All of it is demo data. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, NOW = new Date(), TODAY = Math.min(Date.UTC(NOW.getFullYear(), NOW.getMonth(), NOW.getDate()), Date.UTC(2026, 11, 28)) < Date.UTC(2026, 11, 28) ? Date.UTC(NOW.getFullYear(), NOW.getMonth(), NOW.getDate()) : Date.UTC(2026, 11, 16), DAY = 864e5, n = x => Math.round(x).toLocaleString('en-US'), ils = x => '₪' + n(x);
const day = s => { const [d, m, y] = s.split('.').map(Number); return Date.UTC(y, m - 1, d); };
const MON = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
const TRIPS = [
  { t: 'בנגקוק', c: 'תאילנד', at: [100.5, 13.75], i: 'photos/bangkok.jpg', from: '8.2.2026', to: '17.2.2026', who: '2 אורחים', o: [['fly', 'טיסה, תל אביב – בנגקוק', 'FA-20418', 5240, 0], ['bed', 'מלון על הנהר, חדר זוגי', 'FA-20433', 3150, 210]] },
  { t: 'סנטוריני', c: 'יוון', at: [25.46, 36.4], i: 'photos/santorini.jpg', p: '88% 50%', from: '14.5.2026', to: '18.5.2026', who: '2 אורחים', o: [['bed', 'מלון באויה, סוויטה עם נוף', 'FA-23107', 3980, 400]] },
  { t: 'ליסבון', c: 'פורטוגל', at: [-9.14, 38.72], i: 'photos/lisbon.jpg', from: '2.7.2026', to: '6.7.2026', who: '2 אורחים', off: 1, o: [['bed', 'מלון באלפמה, חדר זוגי', 'FA-24650', 2210, 0]] },
  { t: 'לונדון', c: 'בריטניה', at: [-.12, 51.5], i: 'photos/london.jpg', from: '20.8.2026', to: '25.8.2026', who: '4 אורחים', o: [['fly', 'טיסה, תל אביב – לונדון', 'FA-26012', 4860, 0], ['bed', 'מלון בסאות׳בנק, חדר משפחתי', 'FA-26015', 5720, 350]] },
  { t: 'פראג', c: 'צ׳כיה', at: [14.44, 50.08], i: 'photos/prague.jpg', from: '11.10.2026', to: '14.10.2026', who: '2 אורחים', o: [['bed', 'מלון בעיר העתיקה, חדר זוגי', 'FA-27388', 1740, 180]] },
  { t: 'פריז', c: 'צרפת', at: [2.35, 48.86], i: 'photos/paris.jpg', p: '8% 50%', from: '28.12.2026', to: '31.12.2026', who: '2 אורחים', o: [['fly', 'טיסה, תל אביב – פריז', 'FA-29841', 2960, 0], ['bed', 'מלון בסן ז׳רמן, חדר זוגי', 'FA-29846', 2730, 320, 'עד 24.12.2026']] },
  { t: 'מדריד', c: 'ספרד', at: [-3.7, 40.4], i: '../assets/posters/0_Football_Stadium_720x1280.jpg', p: '50% 62%', from: '8.5.2027', to: '11.5.2027', who: '2 אורחים', o: [['show', 'אל קלאסיקו, טיסה, מלון וכרטיס', 'FA-30122', 12400, 900]] },
];
const ICON = { fly: '<path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0v5l-8 5v2l8-2.5V19l-2 1.5V22l3.500-1 3.500 1v-1.500L13 19v-6z"/>', bed: '<path d="M3 18v-11M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.500h.01"/>', show: '<path d="M4 8h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM14 8v10"/>' }, KIND = { fly: 'טיסה', bed: 'מלון', show: 'חבילה' };
const BOOK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.500C10 5 7 4.500 3.500 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500v13"/></svg>';
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`, arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
const dates = p => { const a = p.from.split('.'), b = p.to.split('.'); return `⁦${a[0]}${a[1] === b[1] ? '' : '.' + a[1]}-${b[0]}.${b[1]}.${b[2]}⁩`; };
const past = p => day(p.to) < TODAY, left = p => Math.round((day(p.from) - TODAY) / DAY), soon = d => d === 0 ? 'היום' : d === 1 ? 'מחר' : d <= 30 ? `עוד ${d} ימים` : `עוד ${Math.round(d / 30.4)} חודשים`;
const state = p => p.off ? 'ההזמנה בוטלה' : past(p) ? 'ההזמנה הסתיימה' : 'הזמנה אושרה';
const back = location.hash; $$('a[href="index.html"]').forEach(a => { const hx = /[?&]home=(\w+)/.exec(location.search); a.href += (hx ? `?home=${hx[1]}` : '') + back; });
const list = /-(new|guest)/.test(back) ? [] : TRIPS, went = list.filter(p => !p.off && past(p));
let next = list.findIndex(p => !p.off && !past(p)); if (next < 0) next = Math.max(0, list.length - 1);

/* words */
{ const live = list.filter(p => !p.off), nights = went.reduce((s, p) => s + (day(p.to) - day(p.from)) / DAY, 0);
  $('header p').textContent = list.length ? `${new Set(live.map(p => p.c)).size} מדינות, ${live.reduce((s, p) => s + p.o.length, 0)} הזמנות, ${nights} לילות בדרכים` : ''; }
$('.passes').innerHTML = list.map((p, i) => `<div class="pass" data-i="${i}"><button type="button" class="hit" aria-haspopup="dialog" aria-label="${p.t}, ${dates(p)}, ${state(p)}. לפרטי ההזמנה"></button><span><span class="ph"><img src="${p.i}" alt="" style="object-position:${p.p || '50% 50%'}"><b>${p.t}</b>${p.off ? '<span class="when">בוטלה</span>' : past(p) ? `<span class="stamp">${p.t}<i>${MON[+p.from.split('.')[1] - 1]}</i><i>${p.from.split('.')[2]}</i></span>` : `<span class="when">${soon(left(p))}</span>`}</span><span class="mid"><span><i>מתי</i><b>${dates(p)}</b></span><span><i>מי</i><b>${p.who}</b></span></span><span class="low"><span class="kinds">${p.o.map(o => `<span>${svg(o[0])}${KIND[o[0]]}</span>`).join('')}</span>${!p.off && past(p) ? `<button type="button" class="alb" aria-haspopup="dialog" aria-label="אלבום תמונות מ${p.t}">${BOOK}אלבום תמונות</button>` : `<em>לפרטים${arrow}</em>`}</span></span></div>`).join('');
$('.line').innerHTML = list.map((p, i) => `${i === next ? '<i>היום</i>' : ''}<button type="button" data-i="${i}" class="${p.off ? 'off' : past(p) ? '' : 'next'}" aria-label="${p.t}, ${dates(p)}"></button>`).join('');
$('.none').hidden = !!list.length; $('.line').hidden = $('.passes').hidden = $('.all').hidden = !list.length;

/* the planet */
const sky = $('.sky'), ctx = $('.air').getContext('2d'), globe = makeGlobe($('.ball'), 'photos/land.png', 'photos/earth.jpg'), HOME = globe.vec(34.78, 32.08), row = $('.passes'), passes = $$('.pass'), dots = $$('.line button');
globe.view.look = 1; globe.view.cold = 1;                /* the planet at night, the way it looks over the Christmas markets */
list.forEach((p, i) => { p.v = globe.vec(...p.at); p.k = 0; p.el = document.createElement('button'); p.el.type = 'button'; p.el.className = 'pin' + (p.off ? ' off' : ''); p.el.dataset.i = i; p.el.setAttribute('aria-label', p.t); p.el.innerHTML = `<img src="${p.i}" alt="" style="object-position:${p.p || '50% 50%'}"><span>${p.t}</span>`; $('.pins').append(p.el); });
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const viewOf = p => { const m = p.v.map((x, i) => x + HOME[i]), L = Math.hypot(...m), c = m.map(x => x / L), far = Math.acos(Math.min(1, dot(c, p.v))); return { lon: Math.atan2(c[0], c[2]) * 57.2958, lat: Math.asin(c[1]) * 57.2958, zoom: Math.max(1.15, Math.min(2.7, .66 / Math.sin(far + .05))) }; };
const WIDE = { lon: 34, lat: 30, zoom: 1 };
list.forEach(p => { p.cam = viewOf(p); }); Object.assign(globe.view, WIDE);
let W = 0, H = 0, mode = 'intro', at = next, t0 = performance.now(), grab = null, spin = 0;
const fit = () => {
  W = sky.clientWidth; H = sky.clientHeight; const top = $('header').getBoundingClientRect().bottom + 22, low = $('main').offsetHeight || 230, big = W > 1023;
  const R = Math.min(big ? W * .34 : W * .5 - 8, (H - low - top + (big ? 110 : 46)) / 2), d = Math.min(2, devicePixelRatio || 1), y = Math.max(top + R, big ? 0 : (top + H - low + 10) / 2); globe.size(W, H, R, W / 2, y);
  const c = $('.air'); c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); stars(d);
};
const stars = d => { const c = $('.stars'), s = c.getContext('2d'); c.width = W * d; c.height = H * d; s.scale(d, d); let r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < W * H / 2600; i++) { s.globalAlpha = .15 + rnd() * .6; s.fillStyle = rnd() > .85 ? '#FFDFA8' : '#DCE6FF'; s.beginPath(); s.arc(rnd() * W, rnd() * H, .4 + rnd() * .9, 0, 7); s.fill(); } };
const PLANE = new Path2D('M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0v5l-8 5v2l8-2.5V19l-2 1.5V22l3.500-1 3.500 1v-1.500L13 19v-6z');
const arc = (p, upto, alpha, now) => {                  /* the way from Tel Aviv, lifted off the ground; what is behind the planet is not drawn */
  const om = Math.acos(Math.min(1, dot(HOME, p.v))), s = Math.sin(om), P = u => { const q = Math.sin((1 - u) * om) / s, r = Math.sin(u * om) / s; const o = globe.project([0, 1, 2].map(i => HOME[i] * q + p.v[i] * r), 1 + Math.sin(Math.PI * u) * Math.min(.22, om * .2)); o.y -= Math.sin(Math.PI * u) * bow; return o; }, A = globe.project(HOME), B = globe.project(p.v), bow = Math.min(90, Math.hypot(A.x - B.x, A.y - B.y) * .2);      /* seen from above a flight is a straight line: a little bow on the screen makes it fly */
  const a = P(0), b = P(1), g = ctx.createLinearGradient(a.x, a.y, b.x, b.y); g.addColorStop(0, '#5B93FF'); g.addColorStop(.5, '#A77BFF'); g.addColorStop(1, '#FF6BE4');
  ctx.save(); if (alpha < .5) { ctx.beginPath(); ctx.arc(globe.cx, globe.cy, globe.R, 0, 7); ctx.clip(); } ctx.globalAlpha = alpha; ctx.strokeStyle = g; ctx.lineCap = 'round'; ctx.lineWidth = alpha > .6 ? 3 : 2; ctx.shadowColor = '#A77BFF'; ctx.shadowBlur = alpha > .6 ? 12 : 0;
  ctx.beginPath(); let on = false; for (let i = 0; i <= 60 * upto; i++) { const q = P(i / 60), see = q.z > 0 || Math.hypot(q.x - globe.cx, q.y - globe.cy) > globe.R; see ? on ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y) : 0; on = see; } ctx.stroke();
  if (!past(p) && alpha > .6 && upto === 1) { const u = still ? .6 : (now / 5200) % 1, k = u < .5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2, q = P(k), e = P(Math.min(1, k + .01)), f = P(Math.max(0, k - .01)); if (q.z > 0) { ctx.globalAlpha = Math.min(1, Math.sin(Math.PI * u) * 4); ctx.translate(q.x, q.y); ctx.rotate(Math.atan2(e.y - f.y, e.x - f.x) + Math.PI / 2); ctx.scale(1.15, 1.15); ctx.translate(-11.5, -12); ctx.fillStyle = '#fff'; ctx.fill(PLANE); } }
  ctx.restore();
};
const smooth = k => k * k * (3 - 2 * k), turn = (a, b) => ((b - a + 540) % 360) - 180;
const goal = () => {                                     /* between two passes the planet is between two places, pulled back a little */
  if (mode !== 'trip') return WIDE; const i = Math.max(0, Math.min(list.length - 1, Math.floor(at))), j = Math.min(list.length - 1, i + 1), k = smooth(at - i), a = list[i].cam, b = list[j].cam, d = turn(a.lon, b.lon);
  return { lon: a.lon + d * k, lat: a.lat + (b.lat - a.lat) * k, zoom: a.zoom + (b.zoom - a.zoom) * k - Math.sin(Math.PI * k) * Math.min(.7, Math.abs(d) / 70) * (Math.min(a.zoom, b.zoom) - .95) };
};
const START = 500, EACH = 430, END = START + EACH * list.length + 900;
const frame = now => {
  requestAnimationFrame(frame); if (!W) return; const v = globe.view, t = now - t0;
  if (mode === 'intro') { v.lon = WIDE.lon + (still ? 0 : Math.max(0, 1 - t / END) ** 2 * -70); v.lat = WIDE.lat; if (list.length && (still || t > END)) land(); else if (!list.length) v.lon = WIDE.lon + t / 400; }
  else if (mode === 'all') { if (!grab && !still) { v.lon += .05 + spin; spin *= .95; } v.zoom += (1 - v.zoom) * .08; }
  else if (!grab) { const g = goal(), e = still ? 1 : .11; v.lon += turn(v.lon, g.lon) * e; v.lat += (g.lat - v.lat) * e; v.zoom += (g.zoom - v.zoom) * e; }
  const near = Math.round(at); ctx.clearRect(0, 0, W, H); globe.lights.fill(0); globe.lights.set([...HOME, .8], 0);
  list.forEach((p, i) => {
    const due = mode === 'intro' && !still ? (t - START - i * EACH) / 700 : 1, k = p.k = Math.max(p.k, Math.max(0, Math.min(1, due))), me = mode === 'trip' && i === near;
    if (!p.off && k > 0) { globe.lights.set([...p.v, k * (me ? 1.5 : 1)], (i + 1) * 4); arc(p, smooth(k), me ? 1 : mode === 'trip' ? .28 : .75, now); }
    const P = globe.project(p.v), r = Math.hypot(P.x - globe.cx, P.y - globe.cy) / globe.R, see = P.z > 0 && r < .97 && k > .9; p.el.style.transform = `translate(${P.x}px,${P.y}px)`; p.el.style.visibility = see ? '' : 'hidden'; p.el.classList.toggle('on', me);
  });
  const h = globe.project(HOME); if (h.z > 0 && Math.hypot(h.x - globe.cx, h.y - globe.cy) < globe.R) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(h.x, h.y, 4, 0, 7); ctx.fill(); if (mode === 'trip') { ctx.font = `600 14px ${getComputedStyle(document.body).fontFamily}`; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 8; ctx.fillText('תל אביב', h.x, h.y + 20); ctx.shadowBlur = 0; } }
  globe.draw(now / 1000);
};

/* sliding the passes is the flight */
const mark = () => { const i = Math.round(at); passes.forEach((b, j) => b.classList.toggle('on', j === i)); dots.forEach((b, j) => j === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); };
const read = () => { const mid = row.getBoundingClientRect().left + row.clientWidth / 2, c = passes.map(b => { const r = b.getBoundingClientRect(); return mid - (r.left + r.width / 2); }); const step = passes.length > 1 ? passes[0].offsetLeft - passes[1].offsetLeft : 1; at = Math.max(0, Math.min(passes.length - 1, c[0] / -step)); mark(); };
const to = (i, quick) => { const b = passes[i]; row.scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - row.clientWidth / 2, behavior: quick || still ? 'instant' : 'smooth' }); };
const setMode = m => { mode = m; document.body.classList.toggle('is-all', m !== 'trip'); $('.all').setAttribute('aria-pressed', m === 'all'); };
const land = () => { list.forEach(p => { p.k = 1; }); setMode('trip'); };
row.addEventListener('scroll', () => { read(); if (mode === 'all' && row.matches(':hover,:active,:focus-within')) land(); }, { passive: true });
row.addEventListener('pointerdown', () => { if (mode !== 'trip') land(); });
$('.all').onclick = () => mode === 'all' ? land() : (list.forEach(p => { p.k = 1; }), setMode('all'));
document.addEventListener('click', e => { const b = e.target.closest('.pin,.line button'); if (b) { land(); to(+b.dataset.i); return; } const p = e.target.closest('.pass'); if (p) { const i = +p.dataset.i; i !== Math.round(at) ? to(i) : e.target.closest('.alb') ? album(list[i]) : open_(list[i]); } });
sky.addEventListener('pointerdown', e => { if (e.target.closest('.pin') || !list.length) return; if (mode === 'intro') { land(); return; } grab = { x: e.clientX, y: e.clientY, lon: globe.view.lon, lat: globe.view.lat, last: e.clientX }; sky.setPointerCapture(e.pointerId); sky.classList.add('drag'); });
sky.addEventListener('pointermove', e => { if (!grab) return; if (mode !== 'all' && Math.abs(e.clientX - grab.x) > 8) setMode('all'); const k = 57.3 / globe.R / globe.view.zoom; globe.view.lon = grab.lon - (e.clientX - grab.x) * k; globe.view.lat = Math.max(-50, Math.min(65, grab.lat + (e.clientY - grab.y) * k)); spin = -(e.clientX - grab.last) * k * .6; grab.last = e.clientX; });
['pointerup', 'pointercancel'].forEach(t => sky.addEventListener(t, () => { grab = null; sky.classList.remove('drag'); }));

/* the orders of one trip */
const sheet = $('.sheet'), line = (a, b, c = '') => `<div class="${c}"><dt>${a}</dt><dd>${b}</dd></div>`;
const open_ = p => { $('#sh').textContent = `${p.t}, ${dates(p)}`; $('.sh-in').innerHTML = p.o.map(o => `<section class="ord"><h3>${svg(o[0])}${o[1]}</h3><dl>${line('סטטוס', state(p), p.off ? 'no' : past(p) ? '' : 'ok')}${line('מספר הזמנה', `<bdi dir="ltr">${o[2]}</bdi>`)}${line('מי', p.who)}${line(p.off ? 'הוחזר' : 'שולם', ils(o[3]))}${o[4] ? line('הנחה מהנקודות', ils(o[4]), 'pts') : ''}${o[5] ? line('ביטול חינם', o[5]) : ''}</dl>${p.off ? '' : `<button class="doc" type="button">${o[0] === 'bed' ? 'לשובר המלון' : o[0] === 'fly' ? 'לכרטיס הטיסה' : 'למסמכי החבילה'}</button>`}</section>`).join(''); sheet.showModal(); sheet.scrollTop = 0; };
sheet.onclick = e => { if (e.target === sheet || e.target.closest('.x')) sheet.close(); if (e.target.closest('.doc')) { sheet.close(); const t = $('.toast'); t.textContent = 'לא פעיל באב־הטיפוס'; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 1800); } };

/* the album of a trip that is over, with Lupa. A Hebrew book: the spine is on the right and the pages turn to the right. The first spread is the flight itself.
   Photos are read in the browser and go nowhere. */
const al = $('.album'), book = $('.book'), pickr = $('input', al), SLOTS = 6; let more = false, trip = null, shots = [], leaf = 0, opening = 0;
const say = x => { const t = $('.toast'); t.textContent = x; (al.open ? al : document.body).append(t); t.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => t.classList.remove('on'), 2200); };
const km = p => Math.round(6371 * Math.acos(Math.min(1, dot(HOME, p.v))) / 10) * 10;
const slot = i => shots[i] ? `<span class="shot"><img src="${shots[i]}" alt=""></span>` : '<button type="button" class="shot empty" aria-label="להוסיף תמונות"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>';
const bind = () => {
  const p = trip, m = p.from.split('.'), when = `${MON[m[1] - 1]} ${m[2]}`, hero = `<img src="${p.i}" alt="" style="object-position:${p.p || '50% 50%'}">`;
  book.innerHTML = `<div class="pg last"><div class="two">${slot(4)}${slot(5)}</div></div>
    <div class="leaf" data-n="1"><div class="pg"><div class="three">${slot(0)}${slot(1)}${slot(2)}</div></div><div class="pg rear full">${shots[3] ? `<img src="${shots[3]}" alt="">` : hero}</div></div>
    <div class="leaf" data-n="0"><div class="pg cover">${hero}<div><b>${p.t}</b><small>${when}</small></div></div><div class="pg rear map"><svg viewBox="0 0 160 110" aria-hidden="true"><defs><linearGradient id="way" x1="1" x2="0"><stop stop-color="#1B5ECE"/><stop offset=".5" stop-color="#824AEA"/><stop offset="1" stop-color="#F63DE4"/></linearGradient></defs><path d="M136 88C116 26 52 14 24 52" stroke="url(#way)" stroke-width="2.500" stroke-dasharray="1 6"/><circle cx="136" cy="88" r="4.500" fill="#1B5ECE" stroke="none"/><circle cx="24" cy="52" r="6" fill="#F63DE4" stroke="none"/></svg><p>מתל אביב ל${p.t}</p><b>${n(km(p))} ק״מ</b><small>${dates(p)}</small></div></div>`;
  turn_(leaf);
  $('.al-go').textContent = shots.length ? 'להזמנת האלבום בלופה' : 'להוסיף תמונות'; $('.al-more').hidden = !shots.length;
  $('.al-say p').textContent = shots.length ? `${shots.length === 1 ? 'תמונה אחת כבר' : shots.length + ' תמונות כבר'} בפנים` : 'לופה מדפיסה ושולחת הביתה';
};
const turn_ = k => { leaf = Math.max(0, Math.min(2, k)); $$('.leaf', book).forEach(l => { const on = +l.dataset.n < leaf; l.classList.toggle('over', on); l.style.zIndex = on ? 5 + +l.dataset.n : 9 - l.dataset.n; l.inert = false; }); book.classList.toggle('shut', !leaf); $('[data-turn="-1"]').disabled = !leaf; $('[data-turn="1"]').disabled = leaf === 2; };
const album = p => { trip = p; shots = p.shots || []; leaf = 0; $('#al').innerHTML = `האלבום <b>מ${p.t}</b>`; bind(); al.showModal(); clearTimeout(opening); opening = setTimeout(() => turn_(1), still ? 0 : 1100); };
const load = f => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ok(null); r.readAsDataURL(f); });
pickr.onchange = async () => { const files = [...pickr.files].filter(f => f.type.startsWith('image/')).slice(0, SLOTS); pickr.value = ''; if (!files.length) return; const had = more ? shots : [], now = (await Promise.all(files.map(load))).filter(Boolean); shots = trip.shots = [...had, ...now].slice(0, SLOTS); clearTimeout(opening); leaf = had.length > 2 ? 2 : 1; bind(); };      /* a plus adds to what is there; "change" starts over */
al.onclose = () => { clearTimeout(opening); document.body.append($('.toast')); };
al.onclick = e => {
  if (e.target === al || e.target.closest('.x')) { al.close(); return; }
  const t = e.target.closest('[data-turn]'); if (t) { clearTimeout(opening); turn_(leaf + +t.dataset.turn); return; }
  if (e.target.closest('.empty,.al-more') || e.target.closest('.al-go') && !shots.length) { more = !e.target.closest('.al-more'); pickr.click(); return; }
  if (e.target.closest('.al-go')) { say('באתר האמיתי: ממשיכים ללופה עם האלבום הזה'); return; }
  if (e.target.closest('.book')) { clearTimeout(opening); const r = book.getBoundingClientRect(); turn_(leaf + (!leaf || e.clientX < r.left + r.width / 2 ? 1 : -1)); }
};

new ResizeObserver(() => { const i = Math.round(at); fit(); if (list.length) to(i, true); }).observe(sky);
fit(); if (document.fonts) document.fonts.ready.then(fit); document.body.classList.add('is-all'); if (list.length) { to(next, true); read(); } requestAnimationFrame(frame);
