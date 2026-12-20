/* Sol as a layer (Mor, 18.12.2026, after Google's Ask Maps): one conversation that stays with the person from page to page, and works on what is already on the screen.
   Two homes for it, to compare: `drawer`, a sheet over the page, and `field`, inside the search itself. The page (home.js, hotels.js) gives her its words and its hands:
   head(), asks(), think(said) -> { line, cards, next, did, undo, more }, ready(), slot(way), opened(), size(h), opener() */
window.FlySol = (() => {
  const KEEP = 'flyall-sol', WAY = 'flyall-sol-way', still = matchMedia('(prefers-reduced-motion:reduce)').matches, wide = matchMedia('(min-width:1024px)');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const read = k => { try { return sessionStorage.getItem(k); } catch { return null; } }, write = (k, v) => { try { sessionStorage.setItem(k, v); } catch { } };
  let H = null, way = read(WAY) === 'field' ? 'field' : 'drawer', on = false, run = 0, turns = []; const back = new Map();      /* back: how to undo what a turn did. Only on the page it was done on */
  try { const o = JSON.parse(read(KEEP) || '{}'); if (Array.isArray(o.turns)) turns = o.turns.filter(t => t.line); } catch { }
  const save = () => write(KEEP, JSON.stringify({ turns: turns.filter(t => t.line).slice(-12), mind: H && H.mind ? H.mind() : mind })); let mind = null; try { mind = JSON.parse(read(KEEP) || '{}').mind || null; } catch { }

  const box = document.createElement('section'); box.className = 'sl'; box.setAttribute('aria-label', 'שיחה עם סול'); box.hidden = true;
  box.innerHTML = `<button type="button" class="sl-grip" aria-label="להגדיל או להקטין את השיחה"></button>
    <div class="sl-top"><span class="sl-face"><img src="sol/smile.jpg" alt=""></span><h2 tabindex="-1"></h2><button type="button" class="sl-new" aria-label="שיחה חדשה">${ic('M12 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6M10 14l.6-3L18 3.600l2.400 2.400L13 13.400z')}</button><button type="button" class="sl-x" aria-label="סגירה">${ic('M6 6l12 12M18 6 6 18')}</button></div>
    <div class="sl-log" role="log" aria-live="polite"><div class="sl-next"></div></div>
    <form class="sl-say"><input type="text" aria-label="לכתוב לסול" placeholder="לכתוב לסול" autocomplete="off" enterkeyhint="send"><button aria-label="שליחה לסול">${ic('M19 12H5M11 6l-6 6 6 6')}</button></form>`;
  const $ = s => box.querySelector(s), log = $('.sl-log'), next = $('.sl-next'), say = $('.sl-say input');
  const card = c => `<a class="sl-card" href="${esc(c.href)}">${c.img ? `<img src="${esc(c.img)}" alt="" style="object-position:${esc(c.pos || '50% 50%')}">` : ''}<span><b>${esc(c.t)}</b><em>${esc(c.price)}</em><small>${esc(c.sub)}</small></span></a>`;
  const one = (t, i) => `<div class="sl-turn"><p class="sl-me">${esc(t.me)}</p>${t.line ? `<p class="sl-line">${t.line}</p>${t.did ? `<p class="sl-did">${ic('M5 12.500l4.500 4.500L19 7.500')}<span>${esc(t.did)}</span>${back.has(t) ? `<button type="button" data-undo="${i}">ביטול</button>` : ''}</p>` : ''}${t.more && t.more.page === H.page ? `<button type="button" class="sl-more" data-more="${i}">${esc(t.more.t)}</button>` : ''}${t.cards && t.cards.length ? `<div class="sl-cards${t.cards.length === 1 ? ' one' : ''}">${t.cards.map(card).join('')}</div>` : ''}` : '<p class="sl-wait" role="status"><i></i><i></i><i></i><span class="fa-sr">סול חושבת</span></p>'}</div>`;
  const paint = () => {
    const last = turns[turns.length - 1], busy = last && !last.line; $('h2').textContent = turns.length ? 'סול' : H.head(); box.classList.toggle('empty', !turns.length); $('.sl-new').hidden = !turns.length;
    log.innerHTML = turns.map(one).join('');
    const of = busy ? [] : turns.length && last.page === H.page && last.next ? last.next : H.asks(); next.innerHTML = of.slice(0, 3).map(x => `<button type="button" data-ask="${esc(x)}">${esc(x)}</button>`).join('');      /* on another page the ideas are that page's */
    const l = log.lastElementChild; log.append(next); if (l) log.scrollTop = l.offsetTop - log.offsetTop - 4;
  };
  const size = () => { if (H && H.size) H.size(on && way === 'drawer' ? box.offsetHeight : 0); };
  new ResizeObserver(size).observe(box);
  const settle = () => {                                  /* into her home on this page */
    const s = way === 'field' ? H.slot() : document.body; if (box.parentNode !== s) s.append(box); box.classList.toggle('in', way === 'field'); box.classList.toggle('drawer', way !== 'field');
  };
  const open = said => {
    const first = !on; on = true; settle(); box.hidden = false; document.body.classList.add('sl-on'); document.body.classList.toggle('sl-in', way === 'field'); if (H.opened) H.opened(true, way);
    if (first && !still) box.animate(way === 'field' ? [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }] : [{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: way === 'field' ? 260 : 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
    paint(); size(); if (said) ask(said); else if (first) (matchMedia('(pointer:fine)').matches ? say : $('h2')).focus({ preventScroll: true });      /* no keyboard over the page on a phone until she is written to */
  };
  const close = quiet => {
    if (!on) return; on = false; box.classList.remove('full'); document.body.classList.remove('sl-on', 'sl-in'); if (H.opened) H.opened(false, way); size();
    const end = () => { if (!on) box.hidden = true; }; if (still || quiet || way === 'field') end(); else box.animate([{ transform: 'none' }, { transform: 'translateY(105%)' }], { duration: 240, easing: 'ease-in' }).finished.then(end, end);
    if (!quiet) { const b = H.opener(); if (b) b.focus({ preventScroll: true }); }
  };
  const ask = async said => {
    said = said.trim().slice(0, 200); const last = turns[turns.length - 1]; if (!said || last && !last.line) return; const t = { me: said, page: H.page }, my = ++run; turns.push(t); say.value = ''; say.blur(); paint();
    await Promise.all([new Promise(d => setTimeout(d, still ? 150 : 1100)), H.ready ? H.ready() : 0]); if (my !== run) return;
    const a = H.think(said); Object.assign(t, { line: a.line, cards: a.cards, next: a.next, did: a.did, more: a.more && { ...a.more, page: H.page } }); if (a.undo) { back.clear(); back.set(t, a.undo); } paint(); save();
  };
  const fresh = () => { run++; turns = []; back.clear(); mind = null; if (H.forget) H.forget(); save(); paint(); };
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (b.matches('.sl-x')) close(); else if (b.matches('.sl-new')) { fresh(); $('h2').focus({ preventScroll: true }); } else if (d.ask) ask(d.ask);
    else if (d.undo) { const t = turns[+d.undo], f = back.get(t); back.delete(t); if (f) f(); t.did = ''; t.line = 'ביטלתי. הכול כמו שהיה.'; t.cards = null; t.more = null; paint(); save(); }
    else if (d.more) H.more(turns[+d.more].more);
  });
  $('.sl-say').addEventListener('submit', e => { e.preventDefault(); ask(say.value); });
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
  /* the handle: up for the whole screen, down to put her away. A tap does the same */
  let y0 = null; const grip = $('.sl-grip'), top = $('.sl-top'), pull = e => { if (way === 'field' || wide.matches || e.target.closest('.sl-top button')) return; y0 = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); box.style.transition = 'none'; };
  const drag = e => { if (y0 === null) return; const d = e.clientY - y0; box.style.transform = `translateY(${d > 0 ? d : d / 5}px)`; };
  const drop = e => { if (y0 === null) return; const d = e.clientY - y0, full = box.classList.contains('full'); y0 = null; box.style.transition = box.style.transform = ''; if (Math.abs(d) < 6) { if (e.currentTarget === grip) box.classList.toggle('full'); } else if (d < -40) box.classList.add('full'); else if (d > 60) full ? box.classList.remove('full') : close(); };
  [grip, top].forEach(x => { x.addEventListener('pointerdown', pull); x.addEventListener('pointermove', drag); x.addEventListener('pointerup', drop); x.addEventListener('pointercancel', drop); });
  grip.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); box.classList.toggle('full'); } });
  if (window.visualViewport) { const v = visualViewport, fit = () => { box.style.setProperty('--kb', Math.max(0, Math.round(innerHeight - v.height - v.offsetTop)) + 'px'); box.style.setProperty('--vh', Math.round(v.height) + 'px'); }; v.addEventListener('resize', fit); v.addEventListener('scroll', fit); fit(); }
  return {
    init(h) { H = h; if (H.recall && mind) H.recall(mind); },
    open, close, ask, again() { if (on) { settle(); paint(); } },
    small: () => box.classList.remove('full'), starts: x => H.asks().includes(x), get on() { return on; }, get way() { return way; },
    set way(w) { if (w === way) return; close(true); way = w; write(WAY, w); },
  };
})();
