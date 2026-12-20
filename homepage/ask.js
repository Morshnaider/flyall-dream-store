/* Version C: the world is the screen and Sol is a sheet over it, after Google's Ask Maps (Mor, 17.12.2026).
   The globe never leaves. The sheet has three heights, and every answer of hers happens on the globe: it flies there, her places are numbered and the rest go quiet.
   Data, prices and what a sentence means come from home.js; nothing is priced here. */
window.FlyAsk = (() => {
  let F = null, on = false, M = {}, el, map, sheet, body, pins, g;
  const $ = (s, r = el) => r.querySelector(s), $$ = (s, r = el) => [...r.querySelectorAll(s)];
  const SPARK = '<svg class="i sp" aria-hidden="true"><use href="#spark"/></svg>', X = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>', GO = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
  const wide = matchMedia('(min-width:1024px)');
  /* mode: home, place or sol. level: low, mid or full. set: what the globe shows. hot: the one place in front */
  const V = { mode: 'home', level: 'mid', q: '', set: [], hot: null, place: null, turns: [], know: null, about: null, back: null, busy: 0, seen: '' };
  const idx = p => F.PLACES.indexOf(p), img = (p, t) => t && t.xmas && p.xi || V.q === F.XMAS && p.xi || p.i, at_ = (p, t) => (t && t.xmas || V.q === F.XMAS) && p.xp || p.p || '50% 50%';
  const price = p => F.from(p), hotels = () => F.PLACES.filter(p => !p.pack), bare = () => ({ m: null });
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* ---------- the camera ---------- */
  let glide = null, vx = 0, vy = 0, W = 0, H = 0, key = '', settled = 0;
  const ease = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2, MIN = .85, MAX = 6;
  const fly = (to, ms = 1300, then) => {
    const a = { ...g.view }; let d = (to.lon - a.lon) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; vx = vy = 0;
    if (F.still) { Object.assign(g.view, to); glide = null; then && then(); return; }
    glide = { t0: performance.now(), ms, then, f: k => { const e = ease(k); g.view.lon = a.lon + d * e; g.view.lat = a.lat + (to.lat - a.lat) * e; g.view.zoom = a.zoom + (to.zoom - a.zoom) * e - Math.sin(Math.PI * k) * Math.min(.45, Math.abs(d) / 110) * (Math.min(a.zoom, to.zoom) - .9); } };
  };
  const REST = () => wide.matches ? { lon: 24, lat: 36, zoom: 1.7 } : { lon: 21, lat: 40, zoom: 2.5 };
  const toPlace = (p, ms) => fly({ lon: p.at[0], lat: p.at[1] + 1, zoom: Math.max(2.4, Math.min(3.4, g.view.zoom)) }, ms);
  /* the view in which all of them, with their tags, sit in what the sheet will leave free: tried on the camera itself, then put back */
  const fit = of => {
    const was = { ...g.view }, a = F.around(of), side = wide.matches, w = (side ? room().w / 2 - 110 : W / 2 - 58), h = (side ? H - 96 : Math.max(150, H_() - HEIGHT[V.level]() - (V.mode === 'sol' ? 72 : 176))) / 2;
    Object.assign(g.view, { lon: a.lon, lat: a.lat, zoom: 1.2 });
    for (let i = 0; i < 8; i++) {
      const P = of.map(p => g.project(p.v)), xs = P.map(p => p.x - g.cx), ys = P.map(p => p.y - g.cy), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      pan(-(x0 + x1) / 2, 16 - (y0 + y1) / 2); g.view.zoom = Math.max(MIN, Math.min(3.8, g.view.zoom * Math.min(2 * w / Math.max(1, x1 - x0), (2 * h - 70) / Math.max(1, y1 - y0))));
    }
    const to = { lon: g.view.lon, lat: g.view.lat, zoom: g.view.zoom }; Object.assign(g.view, was); return to;
  };
  const toAll = of => { if (of.length === 1) { toPlace(of[0], 1500); return; } fly(fit(of), 1500); };
  const tilt = l => Math.max(-72, Math.min(76, l));
  const pan = (dx, dy) => { const k = 57.3 / (g.R * g.view.zoom); g.view.lat = tilt(g.view.lat + dy * k); g.view.lon -= dx * k / Math.max(.3, Math.cos(g.view.lat / 57.3)); };
  const zoom = (f, x = g.cx, y = g.cy) => { const z0 = g.view.zoom, z = Math.max(MIN, Math.min(MAX, z0 * f)); pan(-(x - g.cx) * (z / z0 - 1), -(y - g.cy) * (z / z0 - 1)); g.view.zoom = z; };

  /* the globe is centred in what the sheet leaves free */
  const room = () => {
    const r = map.getBoundingClientRect(), s = sheet.getBoundingClientRect(), top = wide.matches ? 96 : V.mode === 'sol' || V.mode === 'place' ? 72 : 176;
    W = r.width; H = r.height; return wide.matches ? { x: 0, w: s.left - r.left, t: top, b: H } : { x: 0, w: W, t: top, b: Math.max(top + 150, s.top - r.top) };
  };
  let R_ = null;
  const frame = now => {
    if (!on) return; requestAnimationFrame(frame); if (document.hidden) return;
    const r = R_ = room(), cx = r.x + r.w / 2, cy = (r.t + r.b) / 2 + (wide.matches ? 20 : 4), R = wide.matches ? Math.min(r.w, H) * .4 : W * .5;
    if (glide) { const k = Math.min(1, (now - glide.t0) / glide.ms); glide.f(k); if (k === 1) { const t = glide.then; glide = null; t && t(); } }
    else if (!hand.size && (Math.abs(vx) > .05 || Math.abs(vy) > .05)) { pan(vx, vy); vx *= .93; vy *= .93; }
    g.view.look = F.look(); const k = [W, H, cx, cy, R, g.view.lon, g.view.lat, g.view.zoom, g.view.look].map(x => x.toFixed(2)).join();
    if (k !== key) { if (g.w_ !== W || g.h_ !== H) { g.size(W, H, R, cx, cy); g.w_ = W; g.h_ = H; } else g.move(R, cx, cy); key = k; settled = now; place(r); g.draw(0); }
    else { if (now - (frame.t || 0) > 400) { frame.t = now; g.draw(0); } if (settled && now - settled > 260) { settled = 0; look(r); } }
  };

  /* ---------- pins: a photo and a price where there is room, a dot where there is none ---------- */
  const draw = () => {
    F.PLACES.forEach((p, i) => {
      const b = p.ask, k = V.set.indexOf(p), num = V.mode === 'sol' && V.num ? k + 1 : 0, here = k >= 0;
      b.classList.toggle('gone', !here && !(V.mode === 'sol' && !p.pack)); b.classList.toggle('dim', !here); b.classList.toggle('hot', p === V.hot); b.classList.toggle('num', !!num); b.tabIndex = here ? 0 : -1;
      if (here) { b.innerHTML = `<i>${num || ''}</i><span><img src="${img(p)}" alt="" style="object-position:${at_(p)}">${num ? `<u>${num}</u>` : ''}<span><b>${p.t}</b><em>${F.as(V.know, () => F.each(p))}</em></span></span>`; b.wd = b.lastChild.offsetWidth || 110; } else b.innerHTML = '<i></i>';
      b.setAttribute('aria-label', here ? `${p.t}, ${F.ils(F.as(V.know, () => F.night(p)))} ${F.per(p)}` : p.t);
    }); key = '';
  };
  const place = r => {
    const boxes = [], order = [...V.set].sort((a, b) => (b === V.hot) - (a === V.hot) || (b.shown ? 1 : 0) - (a.shown ? 1 : 0));
    F.PLACES.forEach(p => { const P = g.project(p.v); p.P = P; const b = p.ask; b.style.transform = `translate(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px)`; b.classList.toggle('far', P.z < .18 || P.y > r.b - 2 && !wide.matches); });
    order.forEach(p => { const P = p.P, w = p.ask.wd || 110, x = Math.max(r.x + w / 2 + 6, Math.min(r.x + r.w - w / 2 - 6, P.x)), far = Math.abs(x - P.x) > w / 2 - 12;
      const ok = P.z > .18 && !far && P.y > r.t + 30 && P.y < r.b - 4 && !boxes.some(b => Math.abs(b.x - x) < (b.w + w) / 2 + 5 && Math.abs(b.y - P.y) < 50)
        && !(V.mode === 'sol' && V.num && p !== V.hot && V.set.some(o => o !== p && o.P.z > .18 && Math.abs(o.P.x - x) < w / 2 + 12 && o.P.y < P.y + 2 && o.P.y > P.y - 66));      /* a tag never hides another one's number */
      p.shown = ok; p.ask.classList.toggle('tag', ok); p.ask.style.setProperty('--x', `${(x - P.x).toFixed(1)}px`); if (ok) boxes.push({ x, y: P.y, w }); });
    M.names.forEach(c => { const P = g.project(c.v), on_ = g.view.zoom * (wide.matches ? 1 : .8) > c.z && P.z > .3 && P.x > r.x + 30 && P.x < r.x + r.w - 30 && P.y > r.t && P.y < r.b - 10 && !boxes.some(b => Math.abs(b.x - P.x) < b.w / 2 + 34 && Math.abs(b.y - 26 - P.y) < 38);
      c.s.classList.toggle('on', on_); if (on_) { c.s.style.transform = `translate(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px) translate(-50%,-50%)`; boxes.push({ x: P.x, y: P.y + 26, w: 60 }); } });
  };
  /* the list follows the globe: what is in front of you is what is in the row */
  const look = r => {
    if (V.mode !== 'home' || V.q === 'fly') return;
    const inView = V.set.filter(p => p.P && p.P.z > .2 && p.P.x > r.x + 4 && p.P.x < r.x + r.w - 4 && p.P.y > r.t - 10 && p.P.y < r.b + 6).sort((a, b) => F.night(a) - F.night(b)), k = V.q + inView.map(idx).join();
    if (k === V.seen) return; V.seen = k; list(inView);
  };

  /* ---------- the sheet ---------- */
  const HEIGHT = { low: () => V.mode === 'sol' ? 146 : 84, mid: () => V.mode === 'sol' && V.turns.length ? Math.round(Math.max(H_() * .63, Math.min(470, H_() * .7))) : Math.round(H_() * (V.mode === 'sol' ? Math.max(.5, 360 / H_()) : V.mode === 'place' ? .58 : .47)), full: () => H_() - 62 };
  const H_ = () => map.clientHeight;
  const level = (l, now) => { V.level = l; el.dataset.level = l; if (wide.matches) { sheet.style.height = ''; return; } sheet.classList.toggle('drag', !!now); sheet.style.height = HEIGHT[l]() + 'px'; if (l !== 'full') body.scrollTop = 0; };
  let pull = null;
  const near = h => ['low', 'mid', 'full'].sort((a, b) => Math.abs(HEIGHT[a]() - h) - Math.abs(HEIGHT[b]() - h))[0];
  const down = e => { if (wide.matches || e.button) return; if (e.target.closest('input,textarea,.a-say')) return; pull = { y: e.clientY, x: e.clientX, h: sheet.offsetHeight, go: false, id: e.pointerId, head: !!e.target.closest('.a-grip,.a-top'), t: performance.now(), ly: e.clientY, v: 0 }; };
  const move = e => {
    if (!pull || e.pointerId !== pull.id) return; const dy = e.clientY - pull.y, dx = e.clientX - pull.x;
    if (!pull.go) { if (Math.abs(dy) < 8 && Math.abs(dx) < 8) return; if (Math.abs(dx) > Math.abs(dy)) { pull = null; return; } if (!pull.head && V.level === 'full' && (dy < 0 || body.scrollTop > 0 || e.pointerType === 'mouse')) { pull = null; return; } pull.go = true; sheet.classList.add('drag'); sheet.setPointerCapture(e.pointerId); }
    const now = performance.now(); pull.v = (e.clientY - pull.ly) / Math.max(1, now - pull.t); pull.ly = e.clientY; pull.t = now;
    sheet.style.height = Math.max(70, Math.min(HEIGHT.full() + 8, pull.h - (e.clientY - pull.y))) + 'px';
  };
  const up = e => {
    if (!pull || e.pointerId !== pull.id) return; const p = pull; pull = null; if (!p.go) return; sheet.classList.remove('drag'); up.at = performance.now();
    const h = sheet.offsetHeight, L = ['low', 'mid', 'full']; if (Math.abs(p.v) > .45) { const up_ = p.v < 0, c = L.filter(l => up_ ? HEIGHT[l]() > h : HEIGHT[l]() < h); level(c.length ? up_ ? c[0] : c[c.length - 1] : up_ ? 'full' : 'low'); } else level(near(h));
  };
  let wheelAt = 0;
  const wheel = e => {
    if (wide.matches || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; const full = V.level === 'full'; if (full && !(body.scrollTop <= 0 && e.deltaY < 0)) return;
    e.preventDefault(); const now = performance.now(), fresh = now - wheelAt > 160; wheelAt = now; if (!fresh || Math.abs(e.deltaY) < 3) return; const L = ['low', 'mid', 'full'], i = L.indexOf(V.level) + (e.deltaY > 0 ? 1 : -1); if (L[i]) level(L[i]);
  };

  /* ---------- home: what is on the globe, as a row; under it, the whole homepage ---------- */
  const LINES = ['סופ״ש עם הילדים בפסח', 'בטן גב לשבוע, במקום חם', 'משהו רומנטי עד 2,500 ש״ח', 'אוכל טוב בעיר קרובה'];
  const tile = p => `<button type="button" class="a-tile" data-p="${idx(p)}"><img src="${img(p)}" alt="" style="object-position:${at_(p)}"><b>${p.t}</b><small>${p.pack ? `${p.c}, ${p.d}` : p.c}</small><span>${price(p)}</span></button>`;
  const list = of => {
    const t = $('.a-title'), r = $('.a-list'); t.innerHTML = of.length ? `<b>${of.length === 1 ? 'יעד אחד' : `${of.length} ${F.PLACES[idx(of[0])].pack ? 'אירועים' : 'יעדים'}`}</b> על המפה` : 'אין כאן יעדים שלנו';
    r.innerHTML = of.length ? of.map(tile).join('') : '<button type="button" class="a-all" data-home>לחזור לכל היעדים</button>'; r.scrollLeft = 0;
  };
  const home = () => {
    const who = F.who(), m = $('.a-home');
    m.innerHTML = `<button type="button" class="a-plan" data-ask="${LINES[0]}"><span><b>מתכננים עם סול</b><em>${SPARK}<span>${LINES[0]}</span></em></span><img src="sol/smile.jpg" alt=""></button><div class="a-list"></div><div class="a-fly search fly"></div>`;
    const f = V.q === 'fly'; $('.a-fly').hidden = !f; $('.a-list').hidden = f; if (f) { $('.a-fly').innerHTML = F.flights(); $('.a-title').innerHTML = 'טיסות <b>לכל העולם</b>'; } $('.a-plan').hidden = f; V.seen = ''; settled = performance.now(); rotate(who);
  };
  let rt = 0, ri = 0;
  const rotate = () => { clearInterval(rt); if (F.still) return; rt = setInterval(() => { const b = $('.a-plan'); if (!on || !b || V.mode !== 'home' || V.level === 'full') return; ri = (ri + 1) % LINES.length; const s = $('em span', b); s.classList.add('out'); setTimeout(() => { s.textContent = LINES[ri]; b.dataset.ask = LINES[ri]; s.classList.remove('out'); }, 260); }, 3600); };
  const chips = () => { $('.a-chips').innerHTML = F.CHIPS.map(([t, q, i]) => `<button type="button" data-q="${i === 'fly' ? 'fly' : q}" aria-pressed="${V.q === (i === 'fly' ? 'fly' : q)}"><svg class="i" aria-hidden="true"><use href="#c-${i}"/></svg>${t}</button>`).join(''); };
  const setFor = q => q === 'fly' ? [] : q ? F.find(q) : hotels();
  const toHome = (q = V.q, stay) => {
    Object.assign(V, { mode: 'home', q, set: setFor(q), hot: null, place: null, num: false, know: null }); paint(); chips(); home(); draw(); if (!stay) { q && q !== 'fly' ? toAll(V.set) : fly(REST(), 1200); }
  };

  /* ---------- a place ---------- */
  const QS = p => p.pack ? ['מה כלול במחיר?', ...(F.bal() ? ['כמה הנקודות שלי מורידות?'] : [])] : ['מתי הכי זול?', 'מה עושים שם?', 'מתאים לילדים?', ...(F.bal() ? ['כמה הנקודות שלי מורידות?'] : [])];
  const asks = p => QS(p).map(x => `<button type="button" data-ask="${x}">${x}</button>`).join('');
  const openPlace = p => {
    if (V.mode !== 'place') V.back = { mode: V.mode, level: V.level, view: { ...g.view } };
    Object.assign(V, { mode: 'place', place: p, hot: p, know: null, num: false }); if (!V.set.includes(p)) V.set = [...V.set, p];
    $('.a-title').innerHTML = `<b>${p.t}</b>`;
    $('.a-place').innerHTML = `<img class="a-hero" src="${img(p)}" alt="" style="object-position:${at_(p)}"><p class="a-sub">${p.pack ? `${p.c}, ${p.d}` : `${p.c}. ${F.SAY[p.t] || ''}`}</p><p class="a-cost">${price(p)}<small>${p.pack ? 'כולל טיסה ומלון'.replace(/.*/, x => p.inc || x) : `${F.when(p)}, בלי טיסה`}</small></p>
      <button type="button" class="ds-btn ds-btn--primary" data-stay="${idx(p)}">${p.pack ? p.e !== undefined ? 'לפרטי החבילה' : 'לפרטים' : 'לראות מלונות'}</button><p class="a-q">${SPARK}לשאול את סול על ${p.t}</p><div class="a-cards">${asks(p)}</div>`;
    paint(); draw(); level('mid'); toPlace(p, 1100); body.scrollTop = 0;
  };
  const leave = () => { const b = V.back; V.back = null; if (b && b.mode === 'sol' && V.turns.length) { toSol(); return; } toHome(V.q, true); level(b ? b.level : 'mid'); if (b) fly(b.view, 900); };

  /* ---------- Sol ---------- */
  const name = () => F.who() === 'guest' ? 'היי' : 'היי מור';
  const bar = () => { const p = V.about, c = $('.a-about'); c.hidden = !p; if (p) c.innerHTML = `על ${p.t}${X}`; $('.a-say input').placeholder = p ? `לשאול על ${p.t}` : V.turns.length ? 'אפשר להמשיך לדייק' : 'איזו חופשה מחפשים?'; $('.a-new').hidden = !V.turns.length; };
  const toSol = (p, quiet) => {
    if (V.mode !== 'sol') V.was = { mode: V.mode, level: V.level, place: V.place };
    V.mode = 'sol'; if (p !== undefined) V.about = p; V.hot = null; $('.a-title').innerHTML = `${SPARK}<b>סול</b>`; paint(); bar(); thread();
    const t = V.turns[V.turns.length - 1]; if (t) show(t, true); else { V.num = false; V.set = V.about ? [V.about] : hotels(); V.hot = V.about || null; draw(); }
    if (!quiet) { level('mid'); if (wide.matches) $('.a-say input').focus({ preventScroll: true }); }
  };
  const hi = () => `<div class="a-hi"><h2>${name()}</h2><p>${V.about ? `אפשר לשאול אותי הכול על ${V.about.t}` : 'מספרים לי על החופשה, ואני מראה על המפה'}</p><div class="a-cards">${V.about ? asks(V.about) : F.TRY.map(x => `<button type="button" data-ask="${esc(x)}">${x}</button>`).join('')}</div></div>`;
  const big = (p, i, t) => F.as(t.know, () => `<button type="button" class="a-big" data-stay="${idx(p)}" data-i="${i}"><span class="ph"><img src="${img(p, t.know)}" alt="" style="object-position:${at_(p, t.know)}">${t.of.length > 1 ? `<u>${i + 1}</u>` : ''}</span><b>${p.t}</b><span class="pr">${price(p)}</span><small>${p.pack ? '' : F.about(p) + ', '}${t.why === false ? p.c : F.why_(p)}</small><em>${p.pack ? 'לפרטים' : 'לראות מלונות'}${GO}</em></button>`);
  const bars = (p, t) => { const c = F.MON.map((m, i) => F.as({ ...bare(), m: i }, () => F.night(p))), lo = Math.min(...c), hi_ = Math.max(...c), pick = t.m ?? c.indexOf(lo); t.m = pick;
    return `<div class="a-year" role="group" aria-label="מחיר לפי חודש">${F.MON.map((m, i) => `<button type="button" data-m="${i}" aria-pressed="${i === pick}" aria-label="${m[1]}, ${F.ils(c[i])} לאדם ללילה" style="--h:${Math.round(26 + 74 * (c[i] - lo) / Math.max(1, hi_ - lo))}%"><i class="${c[i] === lo ? 'lo' : ''}"></i><small>${m[2]}</small></button>`).join('')}</div>
      <p class="a-month"><b>${F.MON[pick][1]}</b> ${F.ils(c[pick])} לאדם ללילה</p><button type="button" class="ds-btn ds-btn--primary" data-stay="${idx(p)}" data-month="${pick}">לראות מלונות ב${F.MON[pick][1]}</button>`; };
  const turn = (t, i) => `<div class="a-turn" data-t="${i}"><p class="a-me">${esc(t.said)}</p>${t.wait ? `<p class="a-wait" role="status">${t.wait}</p>` : `<p class="a-line">${t.line}</p>${t.year ? bars(t.of[0], t) : ''}${t.of && t.of.length && !t.year && !t.bare ? `<div class="a-bigs${t.of.length === 1 ? ' one' : ''}">${t.of.map((p, k) => big(p, k, t)).join('')}</div>` : ''}${t.next && i === V.turns.length - 1 ? `<div class="a-next">${t.next.map(x => `<button type="button" data-ask="${esc(x)}">${x}</button>`).join('')}</div>` : ''}`}</div>`;
  const thread = () => { $('.a-sol').innerHTML = V.turns.length ? V.turns.map(turn).join('') + (V.busy ? '' : '<p class="a-fine">סול יכולה לטעות. כדאי לבדוק לפני שמזמינים.</p>') : hi(); $$('.a-bigs').forEach(watch); const l = $('.a-turn:last-of-type'); if (l) body.scrollTo({ top: l.offsetTop - 4, behavior: 'auto' }); };
  const show = (t, still_) => { if (t.wait || !t.of || !t.of.length) return; V.know = t.know; V.set = t.of; V.num = t.of.length > 1; V.hot = t.of.length === 1 ? t.of[0] : null; draw(); if (!still_ || t.of.length) toAll(t.of); };
  /* swiping her cards turns the globe to that place */
  const watch = r => { let w = 0; r.addEventListener('scroll', () => { clearTimeout(w); w = setTimeout(() => { const t = V.turns[+r.closest('.a-turn').dataset.t]; if (!t || t.of.length < 2 || V.mode !== 'sol') return; const c = r.getBoundingClientRect(), b = [...r.children].sort((a, z) => Math.abs(a.getBoundingClientRect().right - c.right) - Math.abs(z.getBoundingClientRect().right - c.right))[0], p = t.of[+b.dataset.i]; if (p === V.hot) return; V.know = t.know; V.set = t.of; V.num = true; V.hot = p; draw(); toPlace(p, 900); }, 120); }, { passive: true }); };
  const and = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ו${a[a.length - 1]}`;
  /* a question about one place. Returns null when the sentence is not one */
  const about = (p, q) => {
    const one = { of: [p], know: bare() };
    if (/נקוד/.test(q)) { const w = F.as(null, () => F.worth(p)), full = F.as(null, () => p.inc ? F.bill(p).due : F.bill(p).net); return { ...one, line: F.bal() ? `הנקודות שלך מורידות <b>${F.ils(w)}</b> ב${p.t}. במקום ${F.ils(full)} ${p.inc ? 'לאדם' : p.pack ? 'לזוג' : 'לכל השהות, לזוג'}, משלמים <b>${F.ils(full - w)}</b>.` : 'עוד אין לך נקודות. כל קנייה בכרטיס FlyAll צוברת נקודות לחופשה.', why: false, next: QS(p).filter(x => !/נקוד/.test(x)) }; }
    if (p.pack) return /כלול|כולל|מה יש|מחיר/.test(q) ? { ...one, line: p.inc ? `המחיר כולל ${p.inc}.` : `המחיר כולל כרטיס ל${p.t}, טיסה ומלון. הוא לאדם, כשישנים שניים בחדר.`, why: false, next: QS(p).filter(x => !/כלול/.test(x)) } : null;
    if (/מתי|חודש|מזג|נעים|תאריך/.test(q)) { const G = (F.GOOD[p.t] || []).map(i => F.MON[i][1]); return { ...one, year: true, line: `הכי זול ב<b>${F.MON[p.m][1]}</b>.${G.length ? ` נעים שם ב${and(G)}.` : ''} אפשר לגעת בחודש ולראות את המחיר.`, next: QS(p).filter(x => !/מתי/.test(x)) }; }
    if (/ילד|משפח/.test(q)) return F.KIDS[p.t] ? { ...one, know: { ...bare(), kids: 2, ad: 2 }, line: `כן, מאוד. ${F.KIDS[p.t]}. המחיר כאן הוא לשני הורים ושני ילדים.`, why: false, next: QS(p).filter(x => !/ילד/.test(x)) } : { of: F.as({ ...bare(), kids: 2 }, F.choose), know: { ...bare(), kids: 2 }, line: `אפשר, אבל יש יעדים שקל בהם יותר עם ילדים. אלה שלושה:`, next: ['יותר זול', 'במקום חם'] };
    if (/עושים|לעשות|לראות|כדאי|מה יש|אוכל|אטרקצ/.test(q)) return { ...one, line: `${F.SAY[p.t]}.`, why: false, next: QS(p).filter(x => !/עושים/.test(x)) };
    return null;
  };
  const answer = said => {
    const named = F.PLACES.find(p => said.includes(p.t)), ctx = named || V.about, a = ctx && about(ctx, said); if (a) { V.about = ctx; return a; }
    if (/נקוד/.test(said)) return { bare: 1, of: [], line: F.bal() ? `יש לך <b>${F.n(F.bal())} נקודות</b>, והן שוות ${F.ils(F.bal())} בכל הזמנה. ספרו לי לאן, ואגיד כמה יישאר לשלם.` : 'עוד אין לך נקודות. כל קנייה בכרטיס FlyAll צוברת נקודות לחופשה.', next: F.TRY.slice(0, 2) };
    const old = V.trip, t = old ? { ...old } : bare(); if (!F.hear(said, t)) return { bare: 1, of: [], line: 'עוד לא הבנתי. אפשר לספר לי מתי, עם מי, באיזה תקציב או איזו אווירה. למשל:', next: F.TRY };
    if (named && !named.pack) { V.about = named; V.trip = null; const k = { ...bare(), ...t, at: [named.t], where: named.t }; return { of: [named], know: k, line: F.as(k, () => F.reply([named])), next: QS(named) }; }
    V.about = null; if (!t.more) t.seen = []; if (old && /יותר זול/.test(said)) { t.feel = ''; t.warm = t.near = 0; } if (old && t.m !== old.m && t.dates === old.dates) t.dates = '';
    return F.as(t, () => { const of = F.choose(), line = F.reply(of); t.seen = [...(t.seen || []), ...of.map(p => p.t)]; t.more = 0; V.trip = t;
      return { of, know: t, line, next: (of.length < 3 ? [] : ['עוד רעיונות']).concat(t.cheap ? [] : ['יותר זול'], t.day || t.m != null ? ['בתאריך הכי זול'] : [], t.warm || t.xmas || t.fash || t.show || t.game ? [] : ['במקום חם']) }; });
  };
  const ask = said => {
    said = said.trim(); if (!said || V.busy) return; const from = V.mode === 'place' ? V.place : undefined, t = { said, wait: 'בודקת מחירים…' }; if (V.mode !== 'sol' && from === undefined) V.about = null;
    V.turns.push(t); V.busy = 1; toSol(from, true); $('.a-say input').value = ''; $('.a-say').classList.remove('has'); $('.a-say input').blur(); level('mid'); thread();
    if (!F.still) fly({ lon: g.view.lon + 14, lat: Math.max(20, g.view.lat - 4), zoom: Math.max(1.2, g.view.zoom * .7) }, 1500);      /* the world turns while she looks */
    const run = V.run = (V.run || 0) + 1; setTimeout(() => { if (run !== V.run) return; t.wait = 'בוחרת מה מתאים…'; const w = $$('.a-wait').pop(); if (w) w.textContent = t.wait; }, F.still ? 100 : 750);
    setTimeout(() => { if (run !== V.run || !on) return; delete t.wait; Object.assign(t, answer(said)); V.busy = 0; bar(); thread(); show(t); if (V.mode === 'sol' && V.level === 'low') level('mid'); }, F.still ? 250 : 1550);
  };
  const fresh = () => { V.run = (V.run || 0) + 1; Object.assign(V, { turns: [], trip: null, about: null, busy: 0, know: null }); };
  const quit = () => { const w = V.was || {}; V.run = (V.run || 0) + 1; if (V.busy) { V.turns.pop(); V.busy = 0; } V.was = null; V.know = null; V.num = false; if (w.mode === 'place' && w.place) { const b = V.back; toHome(V.q, true); openPlace(w.place); V.back = b; return; } toHome(V.q); level('mid'); };

  const paint = () => { el.dataset.mode = V.mode; $('.a-x').hidden = V.mode === 'home'; $('.a-new').hidden = V.mode !== 'sol' || !V.turns.length; };
  const stay = b => { const p = F.PLACES[b.dataset.stay], t = b.closest('.a-turn'), k = t ? V.turns[+t.dataset.t].know : null; if (p.pack) { if (p.e !== undefined) location.href = F.toDream(p.e); else F.toast('באתר האמיתי: נפתח עמוד הפרטים'); return; } F.as(b.dataset.month ? { ...bare(), m: +b.dataset.month } : k, () => F.toStay(p)); };

  /* ---------- hands on the globe ---------- */
  const hand = new Map(); let far = 0, gap = 0, last = 0;
  const hands = () => {
    map.addEventListener('pointerdown', e => { if (e.target.closest('.a-bar,.a-chips,.a-zoom')) return; hand.set(e.pointerId, { x: e.clientX, y: e.clientY }); far = hand.size > 1 ? 99 : 0; gap = 0; glide = null; vx = vy = 0; });
    addEventListener('pointermove', e => { const h = hand.get(e.pointerId); if (!h) return; const dx = e.clientX - h.x, dy = e.clientY - h.y, r = map.getBoundingClientRect();
      if (hand.size === 1) { far += Math.hypot(dx, dy); if (far > 5) { pan(dx, dy); vx = Math.max(-22, Math.min(22, dx * .8)); vy = Math.max(-22, Math.min(22, dy * .8)); last = performance.now(); } h.x = e.clientX; h.y = e.clientY; return; }
      h.x = e.clientX; h.y = e.clientY; const [a, b] = [...hand.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (gap) zoom(d / gap, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); gap = d; });
    const lift = e => { if (!hand.delete(e.pointerId)) return; gap = 0; if (performance.now() - last > 60) vx = vy = 0; if (far > 5 && !hand.size && V.level === 'full' && !wide.matches) level('mid'); }; addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
    map.addEventListener('wheel', e => { if (e.target.closest('.a-chips') || wide.matches && !e.ctrlKey) return; e.preventDefault(); glide = null; const r = map.getBoundingClientRect(); zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * .006), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    map.addEventListener('dblclick', e => { if (e.target.closest('button')) return; const r = map.getBoundingClientRect(); zoom(1.7, e.clientX - r.left, e.clientY - r.top); });
    pins.addEventListener('click', e => { const b = e.target.closest('.mp'); if (!b || far > 5 && e.detail) return; const p = F.PLACES[b.dataset.i]; if (V.mode === 'sol' && V.num && V.set.includes(p)) { const r = $$('.a-bigs').pop(), c = r && r.children[V.set.indexOf(p)]; if (c) { if (V.level === 'low') level('mid'); r.scrollTo({ left: r.scrollLeft + c.getBoundingClientRect().right - r.getBoundingClientRect().right + 20, behavior: F.still ? 'auto' : 'smooth' }); V.hot = p; draw(); toPlace(p, 900); } return; } openPlace(p); });
  };
  /* rows can be dragged with a mouse too: the prototype is shown on a computer */
  const rows = () => { let d = null; el.addEventListener('pointerdown', e => { const r = e.pointerType === 'mouse' && e.target.closest('.a-list,.a-cards,.a-bigs,.a-chips,.a-next'); d = r ? { r, x: e.clientX, s: r.scrollLeft, go: false } : null; }); addEventListener('pointermove', e => { if (!d) return; if (!d.go && Math.abs(e.clientX - d.x) > 6) { d.go = true; d.r.classList.add('held'); } if (d.go) d.r.scrollLeft = d.s - (e.clientX - d.x); }); addEventListener('pointerup', () => { if (d && d.go) { up.at = performance.now(); const r = d.r; setTimeout(() => r.classList.remove('held'), 30); } d = null; }); };

  const init = bridge => {
    F = bridge; el = document.querySelector('#atlas'); map = $('.a-map'); sheet = $('.a-sheet'); body = $('.a-body'); pins = $('.a-pins'); M.names = F.NAMES.map(c => { const s = document.createElement('span'); s.textContent = c.t; $('.a-names').append(s); return { ...c, s }; });
    F.PLACES.forEach((p, i) => { const b = p.ask = document.createElement('button'); b.type = 'button'; b.className = 'mp'; b.dataset.i = i; pins.append(b); });
    hands(); rows(); sheet.addEventListener('pointerdown', down); sheet.addEventListener('pointermove', move); sheet.addEventListener('pointerup', up); sheet.addEventListener('pointercancel', up); sheet.addEventListener('wheel', wheel, { passive: false });
    let ty = 0; body.addEventListener('touchstart', e => { ty = e.touches[0].clientY; }, { passive: true }); body.addEventListener('touchmove', e => { if (V.level === 'full' && body.scrollTop <= 0 && e.touches[0].clientY > ty + 2 && e.cancelable) e.preventDefault(); }, { passive: false });
    el.addEventListener('click', e => { if (up.at && performance.now() - up.at < 60) { e.preventDefault(); e.stopPropagation(); } }, true);
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) { if (e.target.closest('.a-top,.a-grip')) level(V.level === 'low' ? 'mid' : V.level === 'mid' ? 'full' : 'mid'); return; } const d = b.dataset;
      if (b.matches('.a-where')) F.openSt(F.missing() || 'where'); else if (b.matches('.a-her')) toSol(null); else if (b.matches('.a-x')) V.mode === 'sol' ? quit() : leave();
      else if (b.matches('.a-new')) { fresh(); toSol(null); } else if (b.matches('.a-about')) { V.about = null; bar(); if (!V.turns.length) thread(); } else if (b.matches('.a-grip')) level(V.level === 'full' ? 'mid' : 'full');
      else if (d.z) { glide = null; const a = { ...g.view }; fly({ ...a, zoom: Math.max(MIN, Math.min(MAX, a.zoom * (d.z === 'in' ? 1.6 : 1 / 1.6))) }, 400); } else if (d.q !== undefined) { toHome(d.q); level('mid'); b.parentNode && $(`.a-chips [data-q="${d.q}"]`).scrollIntoView({ inline: 'center', block: 'nearest' }); }
      else if (d.ask) ask(d.ask); else if (d.p) openPlace(F.PLACES[d.p]); else if (d.stay) stay(b); else if (d.home !== undefined) toHome(''); else if (d.m) { const t = V.turns[+b.closest('.a-turn').dataset.t]; t.m = +d.m; const w = b.closest('.a-turn'), tmp = document.createElement('div'); tmp.innerHTML = bars(t.of[0], t); $$('.a-year button', w).forEach((x, i) => x.setAttribute('aria-pressed', i === t.m)); $('.a-month', w).replaceWith($('.a-month', tmp)); $('[data-month]', w).replaceWith($('[data-month]', tmp)); }
    });
    $('.a-say').addEventListener('submit', e => { e.preventDefault(); ask($('.a-say input').value); }); $('.a-say input').addEventListener('focus', () => { if (V.mode === 'sol' && matchMedia('(pointer:coarse)').matches) level('full'); });      /* room for the keyboard */ $('.a-say input').addEventListener('input', e => { $('.a-say').classList.toggle('has', !!e.target.value.trim()); });
    const fit = () => { if (!on) return; if (window.visualViewport && !wide.matches) el.style.setProperty('--vh', Math.round(visualViewport.height) + 'px'); level(V.level, true); requestAnimationFrame(() => sheet.classList.remove('drag')); }; addEventListener('resize', fit); if (window.visualViewport) visualViewport.addEventListener('resize', fit);
    wide.addEventListener('change', () => { if (on) { house(true); level('mid'); fly(REST(), 10); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && on && V.mode !== 'home' && !document.querySelector('dialog[open]')) V.mode === 'sol' ? quit() : leave(); });
    F.st.addEventListener('close', () => { if (on) { const p = F.S.p; $('.a-where span').textContent = p ? p.t : 'לאן טסים?'; } });
  };
  /* on a phone the shelves live inside the sheet, so pulling it up is the whole homepage; on a computer they follow the globe down the page */
  const house = inside => { const s = document.querySelector('#shelves'), f = document.querySelector('.ft'), m = document.querySelector('main'); if (inside && !wide.matches) $('.a-more').append(s, f); else if ($('.a-more').contains(s)) { m.append(s); m.after(f); } else if (s.contains(f)) m.after(f); };
  const turnOn = yes => {
    if (!F) return; document.body.classList.toggle('is-ask', yes); document.documentElement.classList.toggle('is-ask', yes); el.hidden = !yes; house(yes); if (!yes) { on = false; clearInterval(rt); return; }
    const first = !g; if (first) { g = F.globe($('.a-ball')); g.view.grow = 1; Object.assign(g.view, { ...REST(), zoom: 1 }); F.PLACES.forEach(p => { p.v = p.v || g.vec(...p.at); }); } const was = on; on = true; fresh(); key = ''; V.q = ''; if (window.visualViewport && !wide.matches) el.style.setProperty('--vh', Math.round(visualViewport.height) + 'px'); level('mid', true); toHome('', true); requestAnimationFrame(() => sheet.classList.remove('drag')); fly(REST(), first ? 1800 : 900); if (!was) requestAnimationFrame(frame);
  };
  return { init, turnOn, get on() { return on; }, open: said => { fresh(); said ? ask(said) : toSol(null); }, full: () => level('full'),
    think: said => answer(said), forget: () => Object.assign(V, { trip: null, about: null }), mind: () => ({ trip: V.trip, about: V.about ? F.PLACES.indexOf(V.about) : -1 }), recall: m => { V.trip = m.trip || null; V.about = F.PLACES[m.about] || null; } };      /* sol.js */
})();
