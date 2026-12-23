/* Hotel names, ratings, distances and the price steps are demo. The cheapest hotel costs what the homepage promised for this place and these dates */
{
const $ = s => document.querySelector(s), q = new URLSearchParams(location.search), DAY = 864e5, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const iso = /^\d{4}-\d\d-\d\d$/, num = (k, d, lo, hi) => { const v = parseFloat(q.get(k)); return v >= lo && v <= hi ? v : d; }, day = (k, d) => iso.test(q.get(k) || '') && !isNaN(Date.parse(q.get(k))) ? q.get(k) : d;
const S = { city: (q.get('city') || 'לונדון').slice(0, 40), country: (q.get('country') || 'בריטניה').slice(0, 40), from: day('from', '2026-12-23'), to: day('to', '2026-12-30'), adults: num('adults', 2, 1, 6), children: num('children', 0, 0, 4) };
const night = num('night', 440, 1, 20000), rate = num('x', 1, 1, 3), pic = /^(photos|media)\/[\w/-]+\.(jpg|png|webp)$/.test(q.get('img') || '') ? q.get('img') : 'photos/london.jpg';
const home = /^#(a|b|c)-(guest|new|basic|mid|high|plat|trip)(-thu)?(-two)?(-trip|-notrip)?(-fashion)?(-calm|-full)?(-clean|-mix|-white|-soft|-color)?(-split|-old)?$/.test(location.hash) ? location.hash : '#a-high', who = home.split('-')[1], BAL = { guest: 0, new: 0, basic: 120, mid: 320, high: 1340, plat: 4200, trip: 1340 }[who];
const n = x => x.toLocaleString('en-US'), ils = x => '₪' + n(Math.ceil(x)), many = (k, one, more) => k === 1 ? one : `${k} ${more}`;
const ROOM = '../assets/flow/room-';
const HOTELS = [
  { t: 'The Linden House', has: 'pool kids bf', s: 5, r: 9.4, km: 1.1, up: 1.42, i: ROOM + '1.jpg', top: 'הכי מדורג' },
  { t: 'Central Square Hotel', has: 'bf free', s: 4, r: 8.9, km: .2, up: 1.28, i: pic, at: '72% 50%', top: 'הכי קרוב למרכז' },
  { t: 'Maple Rooms', has: 'free', s: 3, r: 8.5, km: 1.9, up: 1, i: ROOM + '2.jpg', top: 'המחיר הכי נוח' },
  { t: 'Garden Court', has: 'pool kids free', s: 4, r: 8.7, km: 1.4, up: 1.16, i: ROOM + '3.jpg', at: '62% 50%' },
  { t: 'Old Bridge Suites', has: 'bf', s: 4, r: 8.8, km: .9, up: 1.34, i: pic, at: '24% 50%' },
  { t: 'The Northern', has: 'pool bf free', s: 5, r: 9.2, km: .6, up: 1.71, i: ROOM + '1.jpg', at: '50% 80%' },
];
/* Sol works on the list itself: what was asked for is on the page as chips, and each can be taken off there too */
const HAS = { pool: ['עם בריכה', /בריכה/], kids: ['מתאים לילדים', /ילד|משפח/], bf: ['ארוחת בוקר', /בוקר/], free: ['ביטול חינם', /ביטול/] }, SORT = { km: ['הכי קרוב למרכז', /מרכז|קרוב/], r: ['הכי מדורג', /מדורג|דירוג|הכי טוב/], up: ['מהזול ליקר', /זול|משתלם/] };
let want = { has: [], stars: 0, max: 0, by: '' }; const price = h => Math.ceil(night * h.up);
const keep = w => HOTELS.filter(h => w.has.every(k => h.has.includes(k)) && h.s >= w.stars && (!w.max || price(h) <= w.max)).sort((a, b) => !w.by ? 0 : w.by === 'r' ? b.r - a.r : a[w.by] - b[w.by]);
let tt, timers = [];
const toast = m => { const t = $('.toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); };
const go = id => { if (id === 'home' && /^x-\w+$/.test(q.get('via') || '')) { location.href = `index.html?home=${q.get('via').slice(2)}${home}`; return; }      /* one of the other home pages, home-x.js */
  if (id === 'home' && q.get('via') === 'world') { location.href = `concept-world.html#${who === 'guest' ? 'guest' : 'member'}`; return; }      /* came from the destinations concept */
  location.href = `index.html${id === 'home' ? '' : `?go=${id}`}${home}`; };
const d = x => { const t = new Date(x); return `<bdi>${t.getUTCDate()}/${t.getUTCMonth() + 1}</bdi>`; }, nights = () => Math.round((Date.parse(S.to) - Date.parse(S.from)) / DAY), heads = () => S.adults + S.children;
const card = h => {
  const each = Math.ceil(night * h.up), all = each * nights() * heads(), use = Math.min(BAL, Math.ceil(all / rate)), left = Math.max(0, all - use * rate);
  return `<a class="ho in${h.top ? ' top' : ''}" href="#hotel"><div class="ho-t"><h3>${h.t}</h3><span class="st" role="img" aria-label="${h.s} כוכבים">${'★'.repeat(h.s)}</span><span class="at"><b>${h.r}</b><span>${h.km < 1 ? `${h.km * 1000} מטר` : `${h.km} ק״מ`} מהמרכז</span></span><span class="pr">${ils(each)} <small>לאדם ללילה</small></span><span class="all">${ils(all)} ${nights() === 1 ? 'ללילה אחד' : `ל־${nights()} לילות`}, ${many(heads(), 'אורח אחד', 'אורחים')}${use ? `<br><span class="off">${left ? `${ils(left)} אחרי הנקודות שלך` : 'מכוסה בנקודות שלך'}</span>` : ''}</span>${want.has.length ? `<span class="has">${want.has.map(k => HAS[k][0]).join(', ')}</span>` : ''}</div><div class="ho-p"><img src="${h.i}" alt="" style="object-position:${h.at || '50% 50%'}">${h.top ? `<span class="pick">${h.top}</span>` : ''}</div></a>`;
};
const BONE = '<div class="ho bone" aria-hidden="true"><div class="ho-t"><u></u><u></u><u></u><u></u><u></u></div><div class="ho-p"></div></div>';
const list = () => {
  const of = keep(want), some = want.has.length || want.stars || want.max; $('.now span').textContent = some ? `${of.length === 1 ? 'מלון אחד מתאים' : `${of.length} מלונות מתאימים`} מתוך ${HOTELS.length}` : `${HOTELS.length} מלונות פנויים`; $('.list').innerHTML = of.map(card).join('');
  const chip = (k, t) => `<button type="button" data-cut="${k}" aria-label="להסיר: ${t}">${t}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
  $('.cut').innerHTML = want.has.map(k => chip(k, HAS[k][0])).join('') + (want.stars ? chip('stars', `${want.stars} כוכבים ומעלה`) : '') + (want.max ? chip('max', `עד ${ils(want.max)} ללילה`) : '') + (want.by ? chip('by', SORT[want.by][0]) : '');
};
$('.cut').onclick = e => { const b = e.target.closest('[data-cut]'); if (!b) return; const k = b.dataset.cut; want = { ...want, has: want.has.filter(x => x !== k), ...(k === 'stars' || k === 'max' ? { [k]: 0 } : k === 'by' ? { by: '' } : {}) }; list(); };
const draw = () => {
  timers.forEach(clearTimeout); document.body.classList.remove('is-in', 'is-sol');
  document.title = `מלונות ב${S.city}, FlyAll`; $('.hero h1').textContent = `${S.city} ב${new Date(S.from).toLocaleDateString('he-IL', { month: 'long', timeZone: 'UTC' })}`;
  $('.what h2').textContent = `${S.country}, ${S.city}`; $('.what p').innerHTML = `${d(S.from)}-${d(S.to)}, ${many(heads(), 'אורח אחד', 'אורחים')}`;
  $('.now span').textContent = 'בודקים מחירים וזמינות'; $('.sol b').innerHTML = 'סול בוחרת לכם 3 המלצות<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>'; $('.sol small').textContent = 'לפי הדירוגים, המיקום והמחיר';
  $('.list').innerHTML = BONE.repeat(4); $('.cut').innerHTML = '';
  timers = [setTimeout(() => { document.body.classList.add('is-in'); list(); }, still ? 600 : 3200),
    setTimeout(() => { document.body.classList.add('is-sol'); $('.sol b').textContent = 'סול בחרה לכם 3 המלצות'; $('.sol small').textContent = FlySol.way === 'field' ? 'שלושת המלונות הראשונים ברשימה' : 'אפשר לשאול אותה ולדייק'; }, still ? 900 : 4600)];
};
$('.hero img').src = pic; if (/^\d{1,3}% \d{1,3}%$/.test(q.get('pos') || '')) $('.hero img').style.objectPosition = q.get('pos');
FlyMenu.paint(who, BAL); $('.hh-pts').textContent = `${n(BAL)} נק׳`; $('.hh-pts').hidden = who === 'guest';
const bar = () => $('.hh').classList.toggle('on', scrollY > $('.hero').offsetHeight - $('.hh').offsetHeight - 40); addEventListener('scroll', bar, { passive: true }); bar();
/* change dates or guests here; another place is chosen on the homepage */
const ed = $('.ed'), f = $('.ed form'), T = {}, next = x => new Date(Date.parse(x) + DAY).toISOString().slice(0, 10);
const count = () => ['adults', 'children'].forEach(k => { const [a, b] = f.querySelectorAll(`[data-n=${k}]`); a.nextElementSibling.textContent = T[k]; a.disabled = T[k] <= (k === 'adults' ? 1 : 0); b.disabled = T[k] >= (k === 'adults' ? 6 : 4); });
$('.pen').onclick = () => { Object.assign(T, { adults: S.adults, children: S.children }); $('.ed h2').textContent = `מתי ב${S.city}?`; f.from.value = S.from; f.to.value = S.to; f.from.min = new Date().toISOString().slice(0, 10); f.to.min = next(S.from); count(); ed.showModal(); };
f.from.onchange = () => { if (!f.from.value) return; f.to.min = next(f.from.value); if (f.to.value < f.to.min) f.to.value = f.to.min; };
f.onsubmit = () => { Object.assign(S, T, { from: f.from.value, to: f.to.value }); Object.entries(S).forEach(([k, v]) => q.set(k, v)); history.replaceState(null, '', `?${q}${location.hash}`); scrollTo({ top: 0 }); draw(); };
ed.addEventListener('click', e => { if (e.target === ed) { ed.close(); return; } const b = e.target.closest('[data-n]'); if (b) { T[b.dataset.n] += +b.dataset.d; count(); } });
document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return; const at = a.getAttribute('href') || '';
  if (a.classList.contains('mine')) { if (who === 'guest') { e.preventDefault(); FlyMenu.el.close(); toast('באתר האמיתי: קודם מתחברים'); } else a.href = `my.html${home.replace(/-thu|-two/g, '')}`; return; }
  if (at.includes('/pov-')) { const u = new URL(at, location.href); u.searchParams.set('who', who === 'guest' ? 'guest' : 'user'); try { sessionStorage.setItem('flyall-left', BAL); sessionStorage.setItem('flyall-home', home); } catch { } a.href = u.href; return; }
  if (a.dataset.go === 'flights') { e.preventDefault(); FlyMenu.el.close(); window.open('https://flyall.club/flights', '_blank', 'noopener'); return; }
  if (a.dataset.go) { e.preventDefault(); go(a.dataset.go); return; }
  if (at.startsWith('#')) { e.preventDefault(); if (FlyMenu.el.open) FlyMenu.el.close(); toast(at === '#hotel' ? 'באתר האמיתי: נפתח עמוד המלון' : 'לא פעיל באב־הטיפוס'); }
});
/* what she changed is seen at once: the list comes up beside her */
const seen = () => { const a = FlySol.way === 'field' ? $('.what') : $('.now'); FlySol.small(); scrollTo({ top: a.getBoundingClientRect().top + scrollY - $('.hh').offsetHeight - 12, behavior: still ? 'auto' : 'smooth' }); };
const mini = h => ({ t: h.t, img: h.i, pos: h.at || '', price: ils(price(h)), sub: `לאדם ללילה, דירוג ${h.r}`, href: '#hotel' });
/* what they told Sol in the search on the home page: she applies it once the list is there */
setTimeout(() => { const w = (q.get('sol') || '').trim().slice(0, 120); if (w && window.FlySol) FlySol.open(w); }, 700);
FlySol.init({
  page: 'hotels', head: () => 'מה חשוב לכם במלון?', slot: () => $('.what .sl-slot'), opener: () => FlySol.way === 'field' ? $('.what .slf') : $('.slh'), asks: () => ['רק עם בריכה', 'מה הכי קרוב למרכז?', 'מה סול הייתה בוחרת?'],
  ready: () => new Promise(d => { const go_ = () => document.body.classList.contains('is-in') ? d() : setTimeout(go_, 150); go_(); }),
  think: said => {
    const next = ['רק עם בריכה', 'מה הכי קרוב למרכז?', 'מה סול הייתה בוחרת?', 'עם ארוחת בוקר', 'הכי זול', 'מתאים לילדים'].filter(x => x !== said && !want.has.some(k => HAS[k][1].test(x)) && !(want.by && SORT[want.by][1].test(x)));
    if (/בוחרת|ממליצ|המלצה|מומלץ/.test(said)) { const h = [...keep(want)].sort((a, b) => b.r - a.r - (b.up - a.up) * .6)[0]; return { line: `<b dir="ltr">${h.t}</b>. דירוג ${h.r}, ${h.km < 1 ? `${h.km * 1000} מטר` : `${h.km} ק״מ`} מהמרכז, ו־${ils(price(h))} לאדם ללילה. זה השילוב הכי טוב כאן.`, cards: [mini(h)], next }; }
    const was_ = want, w = { ...want, has: [...want.has] }, did = []; Object.entries(HAS).forEach(([k, [t, r]]) => { if (r.test(said) && !w.has.includes(k)) { w.has.push(k); did.push(t); } });
    Object.entries(SORT).forEach(([k, [t, r]]) => { if (r.test(said)) { w.by = k; did.push(t); } }); const s = said.match(/([345])\s*כוכב/) || /חמישה כוכב/.test(said) && [0, 5]; if (s) { w.stars = +s[1]; did.push(`${s[1]} כוכבים ומעלה`); }
    const m = said.replace(/,/g, '').match(/\d{3,5}/); if (m) { w.max = +m[0]; did.push(`עד ${ils(w.max)} ללילה`); }
    if (!did.length) return want.has.length || want.by || want.max || want.stars ? { line: 'עוד לא הבנתי. אפשר לבקש ממני דברים כמו בריכה, מרחק מהמרכז או תקציב.', next } : { line: `כאן אני עוזרת לבחור מלון ב${S.city}. אפשר לבקש בריכה, מרחק מהמרכז, תקציב או ארוחת בוקר.`, next };
    const of = keep(w); if (!of.length) return { line: `אין כאן מלון עם כל מה שביקשתם, אז השארתי את הרשימה כמו שהיא. אפשר לוותר על משהו אחד.`, next };
    want = w; list(); seen(); const a = of[0], only = w.has.length || w.stars || w.max, low = [...of].sort((x, y) => x.up - y.up)[0];
    return { line: only ? `${of.length === 1 ? `נשאר מלון אחד: <b dir="ltr">${a.t}</b>` : `נשארו <b>${of.length} מלונות</b>. הזול מביניהם הוא <b dir="ltr">${low.t}</b>`}, ${ils(price(low))} לאדם ללילה.` : `סידרתי מחדש. ראשון ברשימה: <b dir="ltr">${a.t}</b>, ${w.by === 'km' ? `${a.km < 1 ? `${a.km * 1000} מטר` : `${a.km} ק״מ`} מהמרכז` : w.by === 'r' ? `דירוג ${a.r}` : `${ils(price(a))} לאדם ללילה`}.`, did: did.join(', '), undo: () => { want = was_; list(); seen(); }, next };
  },
  more: () => { },
});
document.body.classList.add('at-hotels'); document.body.classList.toggle('way-field', FlySol.way === 'field'); $('.slh').onclick = $('.what .slf').onclick = () => FlySol.open(); $('.sol').onclick = () => { if (FlySol.way !== 'field') FlySol.open(); };
draw();
}
