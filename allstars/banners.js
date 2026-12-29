/* 22.12: home.html?banner=1|2|3 puts one of the three new entry banners in the banner's slot.
   28.12: the chosen one is 2 (the tickets), and it shows without any setting; ?banner=0 brings back the dark film banner */
(function () {
  const n = new URLSearchParams(location.search).get('banner') || '2', old = document.querySelector('.dx');
  if (!/^[123]$/.test(n) || !old) return;
  const E = {
    celine:  { f: '0_Concert_Crowd_720x1280',        t: 'סלין דיון',     w: 'פריז · מאי 2027',       p: '5,700', c: 'rgba(255,140,60,.75)' },
    clasico: { f: '0_Football_Soccer_720x1280',      t: 'אל קלאסיקו',    w: 'מדריד · מאי 2027',      p: '6,200', c: 'rgba(110,210,90,.5)' },
    tml:     { f: '0_Atmosphere_Vibrant_720x1280',   t: 'Tomorrowland',  w: 'בלגיה · יולי 2027',     p: '6,100', c: 'rgba(210,110,255,.7)' },
    f1:      { f: '0_Racing_Track_1280x720',         t: 'פורמולה 1',     w: 'מונזה · ספטמבר 2027',   p: '6,500', c: 'rgba(110,170,255,.45)' },
    ucl:     { f: '0_Football_Stadium_720x1280',     t: 'גמר ליגת האלופות',   w: 'מדריד · יוני 2027',     p: '6,800', c: 'rgba(90,150,255,.45)' },
    oasis:   { f: '0_Musician_Playing_Guitar_720x1280', t: 'אואזיס',     w: 'אירופה · מאי–ספט׳ 2027', p: '5,200', c: 'rgba(255,180,90,.5)' },
    rg:      { f: '0_Tennis_Clay_Court_720x1366',    t: 'רולאן גארוס',   w: 'פריז · מאי–יוני 2027',  p: '5,900', c: 'rgba(230,120,60,.5)' }
  };
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const poster = e => 'assets/posters/' + e.f + '.jpg';
  const vid = e => '<video muted loop playsinline preload="none" poster="' + poster(e) + '" src="POV%20Videos/' + e.f + '.mp4"></video>';
  const mark = '<p class="bx__mark"><img class="as-logo" src="assets/logos/all-stars.svg" alt="All-Stars"><small>by FlyAll</small></p>';
  const go = '<span class="bx__go">לכל החוויות<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></span>';
  /* two voices, never mixed: STAR is the feeling, OFFER is what we sell */
  const STAR = 'הכוכבים הגדולים בעולם', OFFER = 'חבילות להופעות, אירועי ספורט ופסטיבלים';
  const I = { t: '<path d="M4 7h16v3.5a1.8 1.8 0 0 0 0 3.5V17H4v-3a1.8 1.8 0 0 0 0-3.5z"/><path d="M14 7.5v9" stroke-dasharray="1.5 2.5"/>',
              f: '<path d="M21 3 3 10.5l6.5 3L12.5 20z"/><path d="M21 3 9.5 13.5"/>', h: '<path d="M3 19V6M3 15h18v4M21 15v-2.5a3 3 0 0 0-3-3h-7V15"/><circle cx="7" cy="11.5" r="1.8"/>' };
  const ic = (k, t) => '<span><svg viewBox="0 0 24 24" aria-hidden="true">' + I[k] + '</svg>' + t + '</span>';
  const ITEMS = '<div class="tk__i">' + ic('t', 'כרטיס') + ic('f', 'טיסה') + ic('h', 'מלון') + '</div>';
  const price = p => '<p class="tk__p">החל מ־<b>' + p + '</b> כסף FlyAll / ₪</p>';
  const box = document.createElement('a');
  box.className = 'bx b' + n;
  box.href = 'pov-reels-v2.html';
  box.setAttribute('aria-label', 'All-Stars by FlyAll. ' + OFFER + ': כרטיס, טיסה ומלון. לכל החוויות');
  let i = 0, tick = () => {}, start = () => {}, every = 3200;
  const play = v => { if (v && !still) { const p = v.play(); p && p.catch(() => {}); } };

  if (n === '1') {
    /* the three kinds are the headline; every kind lights up with its own film and its own star */
    const K = ['להופעות', 'לאירועי ספורט', 'לפסטיבלים'];
    const L = [[E.celine, 0], [E.clasico, 1], [E.tml, 2]];
    box.innerHTML = '<div class="b1__film">' + L.map(x => vid(x[0])).join('') + '</div><div class="b1__in">' + mark + '<p class="b1__star">' + STAR + ' במרחק נגיעה</p><p class="b1__sub">חבילות כרטיס, טיסה ומלון</p>' +
      '<ul class="b1__names">' + K.map(t => '<li>' + t + '</li>').join('') + '</ul><p class="b1__when"></p>' + go + '</div>';
    const vs = [...box.querySelectorAll('video')], li = [...box.querySelectorAll('li')], when = box.querySelector('.b1__when');
    const show = k => { i = k; const e = L[k][0]; li.forEach((x, j) => x.classList.toggle('on', j === L[k][1])); when.innerHTML = '<b>' + e.t + '</b> ' + e.w;
      vs.forEach((v, j) => { v.classList.toggle('on', j === k); if (j === k) play(v); else setTimeout(() => { if (i !== j) v.pause(); }, 800); }); };
    /* a mouse over a kind brings its film */
    li.forEach((x, k) => x.addEventListener('mouseenter', () => show(k)));
    show(0); start = () => show(i); tick = () => show((i + 1) % L.length);
  }

  if (n === '2') {
    /* 28.12: seven experiences in the deck; three show at a time, the rest wait behind */
    const L = [E.celine, E.clasico, E.oasis, E.f1, E.tml, { ...E.ucl, f: '0_Soccer_Football_720x1280' }, E.rg], N = L.length, pos = p => 'tk p' + p + (p > 2 ? ' wait' : '');
    box.innerHTML = mark + '<h3 class="b2__h"><span class="b2__big">חנות החוויות של <bdi>FlyAll</bdi></span><span class="b2__s">הכוכבים הגדולים של עולם המוזיקה והספורט&nbsp;- עכשיו במרחק נגיעה!</span></h3><div class="b2__deck">' +
      L.map((e, k) => '<div class="' + pos(k) + '"><div class="tk__c"><div class="tk__f">' + vid(e) + '<p class="tk__t"><b' + (e.t.length > 13 ? ' class="long"' : '') + '>' + e.t + '</b><span>' + e.w + '</span></p></div><div class="tk__s">' + ITEMS + price(e.p) + '</div></div></div>').join('') + '</div><p class="b2__o">כרטיסים להופעות, משחקים ואירועים מיוחדים.<br>משלמים בכסף <bdi>FlyAll</bdi> או בשקלים</p>' + go;
    const tk = [...box.querySelectorAll('.tk')];
    const lay = () => tk.forEach((t, k) => { const p = (k - i + N) % N; t.className = pos(p); const v = t.querySelector('video'); if (p === 0) play(v); else v.pause(); });
    start = lay; every = 3200;
    /* the front ticket is pulled away, and comes back at the end of the deck */
    tick = () => { const f = tk[i]; f.classList.add('out'); setTimeout(() => { i = (i + 1) % N; lay(); }, 380); };
  }

  if (n === '3') {
    const wide = matchMedia('(min-width:1024px)').matches, L = wide ? [E.celine, E.clasico, E.tml] : [E.celine, E.f1, E.ucl];
    const wn = (e, k) => '<div class="wn"><div class="wn__b"><div class="wn__g">' + vid(e) + '<i class="wn__s"></i></div></div><p class="wn__n">' + e.t + '<small>' + e.w + '</small></p></div>';
    box.innerHTML = mark + '<h3 class="b3__h">ממריאים <span>אל הכוכבים</span></h3><div class="b3__row">' + [L[1], L[0], L[2]].map(wn).join('') + '</div><p class="b3__sub"><b>' + OFFER + '</b>כרטיס + טיסה + מלון</p>' + go;
    const w = [...box.querySelectorAll('.wn')], mid = w[1];
    box.style.setProperty('--lit', L[0].c);
    let opened = false;
    /* the shades go up one after the other, the middle one first */
    start = () => { w.forEach((x, k) => { if (k === 1 || innerWidth >= 700) play(x.querySelector('video')); });
      if (opened) return; opened = true;
      [1, 0, 2].forEach((k, o) => setTimeout(() => { w[k].classList.add('open'); if (!o) box.classList.add('lit'); }, still ? 0 : 500 + o * 420)); };
    every = 5600;
    /* the middle shade closes, and opens on another show (never one that is already in a window beside it) */
    const M = wide ? [E.celine] : [E.celine, E.clasico, E.tml];
    tick = () => { if (M.length < 2) return; i = (i + 1) % M.length; const e = M[i]; mid.classList.remove('open'); box.classList.remove('lit');
      setTimeout(() => { const v = mid.querySelector('video'); v.poster = poster(e); v.src = 'POV%20Videos/' + e.f + '.mp4'; play(v);
        mid.querySelector('.wn__n').innerHTML = e.t + '<small>' + e.w + '</small>'; box.style.setProperty('--lit', e.c); }, 1250);
      setTimeout(() => { mid.classList.add('open'); box.classList.add('lit'); }, 1650); };
  }

  old.replaceWith(box);
  /* films run only while the banner is on screen */
  let timer;
  new IntersectionObserver(([x]) => { clearInterval(timer);
    if (x.isIntersecting) { start(); if (!still) timer = setInterval(tick, every); }
    else box.querySelectorAll('video').forEach(v => v.pause());
  }, { threshold: .3 }).observe(box);
})();
