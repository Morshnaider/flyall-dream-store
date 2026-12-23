/* FlyAll storefront home, clickable prototype. Nothing here searches, books or charges. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const UP = 'https://flyall.co.il/uploads/', DS = '../assets/';
const n = x => x.toLocaleString('en-US');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let BALANCE = 1340; const RATE = .01;                     /* demo balance; the Dream Store calculator's sample rate (open with CAL) */
const ic = p => `<svg class="i" viewBox="0 0 24 24">${p}</svg>`;
const PIN = ic('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'),
      CAL = ic('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>'),
      PPL = ic('<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-3.500 2.700-6 6-6s6 2.500 6 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3 2.800 3 5.500"/>');

/* --- toast --- */
let tt; const toast = m => { const t = $('.toast'); ($$('dialog[open]').pop() || document.body).append(t); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); };

/* --- search --- */
const SEARCH = { a: 'בחירת יעד או מלון בחו״ל', d: ['צ׳ק אין', 'צ׳ק אאוט'], go: 'חיפוש מלון' };
let tab = '';
/* three kinds, and each one opens here (Mor, 17.12.2026: "so many tabs"). The tabs answer "what am I buying" only. Christmas is a deal on hotels, so it is a season, and it lives on the globe; shows, sport and festivals
   are the Dream Store, and its tab is a taste of it; fashion is who someone is: choosing it turns the whole page (`fan`) */
const PACKS = 'חוויות', TABS = [['מלונות', '', 'bed'], ['טיסות', 'fly', 'fly'], ['חבילות חוויה', PACKS, 'pack']];
let fan = false;
const kinds = () => TABS.map(([t, q, i]) => `<button type="button" data-k="${q}"><svg class="i" aria-hidden="true"><use href="#c-${i}"/></svg>${t}</button>`).join('')
  + `<button type="button" class="t-soon" aria-disabled="true"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17v-5l2-5h10l2 5v5H5zM5 17v2M19 17v2"/><circle cx="8.5" cy="14" r="1"/><circle cx="15.5" cy="14" r="1"/></svg>השכרת רכב<span class="t-tag">בקרוב</span></button>`;      /* car rental is a kind of search, after the packages, not yet open (Mor, 20.12.2026) */
/* a taste of the Dream Store, and not a list of packages with prices (Mor, 17.12.2026: "I want the user to live the whole experience of the Dream Store we made"). You are in the crowd: one film, one line, its own music for whoever wants it.
   One way on: the film opens over the whole screen and becomes the Dream Store. Films, music and the three worlds are its own */
const TASTE = [
  ['הופעות', '0_Atmosphere_Vibrant_720x1280', 'posters/0_Atmosphere_Vibrant_720x1280.jpg', '../assets/music/concert-vastness.mp3', 'האורות כבים', 'והידיים באוויר', '50% 78%', [['סלין דיון', 'פריז · מאי 2027', ['celine-dion']], ['אואזיס', 'בריטניה ואירופה · מאי–ספטמבר 2027', []]]],
  ['ספורט', '0_Soccer_Football_720x1280', 'posters/0_Soccer_Football_720x1280.jpg', '../assets/music/match-sports-highlights.mp3', 'דקה תשעים', 'ואף אחד לא יושב', '50% 55%', [['אל קלאסיקו', 'מדריד · מאי 2027', ['barcelona', 'real-madrid']], ['גמר ליגת האלופות', 'מדריד · יוני 2027', ['champions-league']], ['צ׳לסי – מנצ׳סטר סיטי', 'לונדון · אפריל 2027', []], ['רולאן גארוס', 'פריז · מאי–יוני 2027', []], ['פורמולה 1', 'מונזה · ספטמבר 2027', []]]],
  ['פסטיבלים', '0_Concert_Music_Festival_720x1280', 'posters/0_Concert_Music_Festival_720x1280.jpg', '../assets/music/festival-techno-fest-vibes.mp3', 'השמש עוד גבוהה', 'והמוזיקה רק מתחילה', '50% 40%', [['Tomorrowland', 'בלגיה · יולי 2027', ['tomorrowland']], ['Tomorrowland Winter', 'אלפ ד׳ואז · מרץ 2027', ['tomorrowland']]]],
];
let world_ = 0, loud = false, tstT = 0, nameT = 0, nameK = 0, tstEye = null; const tune = new Audio(); tune.loop = true; tune.preload = 'none';
const taste = () => `<div class="tst"><div class="tst-film" aria-hidden="true">${TASTE.map(x => `<video muted loop playsinline preload="none" poster="${DS + x[2]}" data-src="../POV%20Videos/${x[1]}.mp4" style="object-position:${x[6]}"></video>`).join('')}</div>
    <div class="tst-top"><div class="tst-kinds" role="group" aria-label="איזו חוויה">${TASTE.map((x, k) => `<button type="button" data-w="${k}">${x[0]}</button>`).join('')}</div><button type="button" class="tst-snd" aria-label="מוזיקה"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path class="on" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="off" d="M16 9.500l5 5M21 9.500l-5 5"/></svg></button></div>
    <div class="tst-in"><h2></h2><button type="button" class="tst-go"><span><b dir="ltr">Allstars</b><small>לכל החוויות</small></span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></i></button></div></div>`;
const tSound = on => { loud = on; const b = $('.tst-snd'); if (b) b.setAttribute('aria-pressed', on); if (!on) { tune.pause(); return; } if (tune.dataset.w !== String(world_)) { tune.src = TASTE[world_][3]; tune.dataset.w = world_; } tune.volume = .7; tune.play().catch(() => tSound(false)); };
/* the headline is the events themselves, as on the Dream Store's own page: the logo, the name, where and when, one at a time, fading into the next
   (Mor, 20.12.2026: names instead of a sentence; chips were odd, "like here, where it changes") */
const tName = (h, x) => { clearInterval(nameT); nameK = 0; h.innerHTML = `<span class="fa-sr">${x[0]} ב־Allstars</span><span class="tst-nows">${x[7].map(([n_, w_, l_], i) => `<span class="tst-now${i ? '' : ' on'}"${i ? ' aria-hidden="true"' : ''}>${l_.length ? `<span class="tst-lg">${l_.map(l => `<img src="${DS}logos/${l}.png" alt="">`).join('')}</span>` : ''}<b dir="auto">${n_}</b><small>${w_}</small></span>`).join('')}</span>`;
  const all = $$('.tst-now', h); if (still || all.length < 2) return; nameT = setInterval(() => { if (!h.isConnected) { clearInterval(nameT); return; } all[nameK].classList.remove('on'); all[nameK].setAttribute('aria-hidden', 'true'); nameK = (nameK + 1) % all.length; all[nameK].classList.add('on'); all[nameK].removeAttribute('aria-hidden'); }, 2600); };
const tShow = (k, mine) => {                            /* the next world comes by itself until the person picks one, or turns the music on */
  const t = $('.tst'); if (!t) return; world_ = k; clearTimeout(tstT); const x = TASTE[k];
  $$('video', t).forEach((v, i) => { v.classList.toggle('on', i === k); if (i !== k) v.pause(); else if (!still) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } });
  $$('[data-w]', t).forEach((b, i) => b.setAttribute('aria-pressed', i === k)); const h = $('h2', t); tName(h, x);
  if (loud) tSound(true); if (!still && !mine && !loud) tstT = setTimeout(() => tShow((k + 1) % TASTE.length), Math.max(5600, TASTE[k][7].length * 2600));
};
const tStop = () => { clearTimeout(tstT); tSound(false); if (tstEye) { tstEye.disconnect(); tstEye = null; } };
const tStart = () => { tstEye = new IntersectionObserver(es => { if (es[0].isIntersecting) tShow(world_); else { clearTimeout(tstT); $$('.tst video').forEach(v => v.pause()); if (loud) tSound(false); } }, { threshold: .25 }); tstEye.observe($('.tst')); };
const tEnter = async () => {                            /* the card's own film grows over the screen, the name comes up, and the store is there */
  const to = toDream('../allstars/pov-reels-v2.html'); clearTimeout(tstT); if (still) { location.href = to; return; }
  const t = $('.tst'), r = t.getBoundingClientRect(), v = $('video.on', t), big = document.createElement('div'), f = document.createElement('video'); big.className = 'tst-big'; Object.assign(f, { muted: true, loop: true, playsInline: true, poster: v.poster, src: v.src || v.dataset.src }); f.style.objectPosition = v.style.objectPosition; f.currentTime = v.currentTime;
  big.innerHTML = '<p class="dx__mark" dir="ltr">Allstars</p>'; big.prepend(f); document.body.append(big); f.play().catch(() => {}); const from = `inset(${Math.max(0, r.top)}px ${innerWidth - r.right}px ${Math.max(0, innerHeight - r.bottom)}px ${r.left}px round 24px)`;
  $('p', big).animate([{ opacity: 0, transform: 'scale(.86)' }, { opacity: 0, transform: 'scale(.86)', offset: .3 }, { opacity: 1, transform: 'none' }], { duration: 1300, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
  await big.animate([{ clipPath: from }, { clipPath: 'inset(0 0 0 0 round 0)' }], { duration: 850, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'both' }).finished; await new Promise(d => setTimeout(d, 1100));
  const v0 = tune.volume, t0 = performance.now(), down = () => { const k = Math.min(1, (performance.now() - t0) / 420); if (loud) tune.volume = v0 * (1 - k); if (k < 1) requestAnimationFrame(down); }; down();
  const w = document.createElement('i'); big.append(w); await w.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: 'both' }).finished; location.href = to;
};
addEventListener('pageshow', e => { if (e.persisted) { $$('.tst-big').forEach(b => b.remove()); tSound(false); wipe_(); S.wish = ''; Object.assign(PK, { k: null, e: null, m: null }); if (O.hidden && (!tab || tab === PACKS)) drawSearch(); } });      /* the form always opens empty, also on the way back from the hotels page (Mor, 20.12.2026) */
document.addEventListener('visibilitychange', () => { if (document.hidden && loud) tSound(false); });
/* flights are sold on a white label. Here the tab first says so and leaves by a button, and Air Haifa, paid with points, is one quiet row under it: two buttons competed (Mor, 17.12.2026) */
/* the flights tab looks like the hotels form, three fields and a button. A press on any of them opens the sheet with every field the live site asks for: from, to, dates, one way, who by age, class, direct only (Mor, 22.12.2026: "all the fields, but only on a press, and keep the smooth look"). No Sol line inside: the search goes on to the white label, and Sol cannot ride along. She is a way of her own, under it */
const FL0 = () => ({ from: 'תל אביב', one: false, flex: false, direct: false, cls: 0, ad: 2, yo: [], ch: [], ba: 0, se: 0, set: false }), FL = FL0();
const FCLS = ['תיירים', 'פרימיום', 'עסקים', 'ראשונה'], FIL = [['תל אביב', 'נתב״ג'], ['חיפה', 'שדה התעופה חיפה'], ['אילת', 'שדה התעופה רמון']];
const fl = () => tab === 'fly' && O.hidden || FlyAsk.on && !!$('.a-fly:not([hidden])');
const flN = () => FL.ad + FL.yo.length + FL.ch.length + FL.ba + FL.se, flCrew = () => flN() === 1 ? 'נוסע אחד' : `${flN()} נוסעים`, flDated = () => FL.one ? !!S.a : !!nts(), flDates = () => FL.one ? dm(S.a) : span_();
const flMore = () => [FL.from !== 'תל אביב' && `מ${FL.from}`, FL.cls && `מחלקת ${FCLS[FL.cls]}`, FL.direct && 'טיסות ישירות', FL.flex && !FL.one && '3 ימים לפה ולשם'].filter(Boolean);
const flights = () => {
  const d = flDated(), nx = !S.p ? '' : !d ? 'when' : !FL.set ? 'who' : '', w = FL.set ? flCrew() : 'מי טס?', m = flMore(), f = (k, icon, text, on, name, c = '') => `<button type="button" class="fld${c}${on ? ' dark' : ''}${k === nx ? ' is-next' : ''}" data-f="${k}" aria-haspopup="dialog" aria-label="${name}">${icon}${text}</button>`;
  const days = FL.one ? [['הלוך', S.a]] : [['הלוך', S.a], ['חזור', S.b]];
  return `<div class="fld to${S.p ? ' dark' : ''}"><button type="button" data-f="where" aria-haspopup="dialog">${PIN}<span>${S.p ? `${S.p.t}${S.p.c === S.p.t ? '' : `, ${S.p.c}`}` : 'לאן טסים?'}</span></button></div>`
    + f('when', CAL, d ? `<bdi>${flDates()}</bdi>` : 'תאריכים', d, d ? `תאריכים, ${flDates()}` : 'בחירת תאריכים', ' both')
    + `<div class="two${FL.one ? ' one' : ''}">${days.map(([t, x]) => f('when', CAL, d ? `<bdi>${dm(x)}</bdi>` : t, d, d ? `${t}, ${dm(x)}` : t)).join('')}</div>`
    + f('who', PPL, w, FL.set, FL.set ? `מי טס, ${w}` : 'בחירת נוסעים')
    + (m.length ? `<button type="button" class="f-more" data-f="${FL.cls || FL.direct || FL.flex ? 'more' : 'from'}" aria-haspopup="dialog" aria-label="עוד פרטים: ${m.join(', ')}">${m.map(x => `<span>${x}</span>`).join('')}</button>` : '')
    + '<button type="button" class="ds-btn ds-btn--primary" data-f="go">חיפוש טיסה</button>';
};
/* Air Haifa is no row of its own any more: it comes up once the search is set and the place is one Air Haifa flies to (Mor, 22.12.2026) */
const hfaPop = document.createElement('dialog'); hfaPop.className = 'hfa-pop'; document.body.append(hfaPop);
hfaPop.addEventListener('click', e => { if (e.target === hfaPop) hfaPop.close(); });
const flyTry = () => {
  if (!S.p || !HFA.includes(S.p.t)) { flyGo(); return; }
  const g_ = who === 'guest';
  hfaPop.innerHTML = `<button type="button" class="hp-x" aria-label="סגירה"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="hp-sky"><img class="hp-plane" src="photos/airhaifa.webp" alt=""><span class="hp-c c1"></span><span class="hp-c c2"></span></div>
    <p class="hp-k">רגע לפני שממשיכים</p>
    <h3>ל${S.p.t} אפשר לטוס<br>עם <b>אייר חיפה</b></h3>
    <p class="hp-p">${g_ ? 'עם כרטיס FlyAll הנקודות הופכות לקרדיט לטיסה, וטסים בלי לשלם שקל.' : BALANCE ? `יש לך ${ils(BALANCE)} בנקודות, וזה קרדיט לטיסה. אפשר לשלם בהן את כל הכרטיס.` : 'הנקודות שלך הופכות לקרדיט לטיסה.'}</p>
    ${g_ ? '<small class="f-only hp-only"><span>בלעדי למחזיקי <b>כרטיס FlyAll</b></span></small>' : ''}
    <a class="ds-btn ds-btn--primary hp-go" href="https://flyall.co.il/air-haifa" target="_blank" rel="noopener">${g_ ? 'להכיר את כרטיס FlyAll' : 'לטוס עם אייר חיפה בנקודות'}</a>
    <button type="button" class="hp-no">להמשיך לחיפוש הרגיל</button>`;
  hfaPop.querySelector('.hp-x').onclick = () => hfaPop.close();
  hfaPop.querySelector('.hp-no').onclick = () => { hfaPop.close(); flyGo(); };
  hfaPop.querySelector('.hp-go').onclick = () => hfaPop.close();
  hfaPop.showModal();
};
const solFly = () => `<div class="f-or"><span>או</span></div><button type="button" class="f-sol"><img src="sol/smile.jpg" alt=""><span><b>לחפש טיסה עם סול</b><small>סוכנת ה־AI שלנו. מספרים לה, והיא מוצאת</small></span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`;
const flyGo = () => { addRecent({ k: 'fly', t: `טיסה ל${S.p.t}`, i: S.p.i, s: [FL.one ? 'כיוון אחד' : 'הלוך ושוב', flDates(), flCrew()].join(' · ') }); toast('החיפוש ממשיך באתר הטיסות של FlyAll'); setTimeout(() => window.open(AIR, '_blank', 'noopener'), 700); };
const hfaRow = () => `<a class="f-hfa" href="https://flyall.co.il/air-haifa" target="_blank" rel="noopener"${who === 'guest' ? ' data-why="הנקודות הופכות לקרדיט לטיסות של אייר חיפה."' : ''}><span><b>טסים עם אייר חיפה</b>${who === 'guest' ? '<small class="f-only"><span>בלעדי למחזיקי <b>כרטיס FlyAll</b></span></small>' : `<small>${BALANCE ? `יש לך ${ils(BALANCE)} לטיסה` : 'משלמים בנקודות'}</small>`}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg><img class="f-plane" src="photos/airhaifa.webp" width="820" height="698" alt=""></a>`;

const form = () => {                                    /* the fields open the search sheet (.st), say what was chosen there, and the button ends on the hotels page (Mor, 17.12.2026) */
  const s = SEARCH, k = nts(), g = S.ad + S.kids.length, who_ = !S.set ? 'מי נוסע?' : g === 1 ? 'אורח אחד' : `${g} אורחים`, nx = missing(), f = (key, icon, text, on, name) => `<button type="button" class="fld${on ? ' dark' : ''}${key === nx ? ' is-next' : ''}" data-f="${key}" aria-haspopup="dialog" aria-label="${name}">${icon}${text}</button>`;
  return `<div class="fld to${S.p ? ' dark' : ''}"><button type="button" data-f="where" aria-haspopup="dialog">${PIN}${S.p ? `<span>${S.p.t}${S.p.c === S.p.t ? '' : `, ${S.p.c}`}</span>` : `<span class="lg">${s.a}</span><span class="sm">${s.a.replace('בחירת ', '')}</span>`}</button></div>`
    + f('when', CAL, k ? `<bdi>${span_()}</bdi>` : 'תאריכים', k, k ? `תאריכים, ${span_()}` : 'בחירת תאריכים').replace('class="fld', 'class="fld both')
    + `<div class="two">${s.d.map((t, n_) => f('when', CAL, k ? `<bdi>${dm(n_ ? S.b : S.a)}</bdi>` : t, k, k ? `${t}, ${dm(n_ ? S.b : S.a)}` : t)).join('')}</div>`
    + f('who', PPL, S.set ? `<span class="lg">${who_}, 1 חדרים</span><span class="sm">${who_}</span>` : who_, S.set, S.set ? `מי נוסע, ${who_}` : 'בחירת אורחים')
    + wishLine().replace('class="st-sol"', 'class="st-sol wish"').replace(/placeholder="[^"]*"/, 'placeholder="מה חשוב לך? סול תתחשב בזה"')      /* quiet, one line: it is the one field nobody has to fill (Mor, 20.12.2026) */      /* Sol is a field of the form too, the same line as in the search sheet and the same text (Mor, 20.12.2026) */
    + `<button type="button" class="ds-btn ds-btn--primary" data-f="go">${s.go}</button>`;
};
/* the search folded into one field (Mor, 22.12.2026: "a lot goes on there"). A press opens the same sheet with every field, and the button comes only once there is something to search. An option beside the open form: ?search=short, the demo bar, or the buttons beside the phone */
const HOMEX = (/[?&]home=(map|tiles|wall|world)\b/.exec(location.search) || [])[1] || '';      /* which home page this is, so the hotels page and the order know the way back */
let SHORT = /[?&](search=short|home=)/.test(location.search);      /* the four other home pages (home-x.js) all open on the folded search */
/* the bar ends in a search button, and "no idea where" is a quiet line under it: beside the question the globe read as the main action (Mor, 22.12.2026) */
const GO_ = '<span class="one-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><i>חיפוש</i></span>';
const ideaIn = box => SHORT ? $('#widget .f-under') : $('.fld.to', box);
const shortForm = () => {
  const p_ = tab === PACKS, y_ = tab === 'fly', g = S.ad + S.kids.length, ev = p_ && evOn(), m = missing();
  const t = p_ ? ev ? ev.t : PK.k ? catOf(PK.k)[1] : '' : S.p ? S.p.t : '', when = p_ ? ev ? ev.d : PK.m ? monName(PK.m) : '' : y_ ? flDated() ? `<bdi>${flDates()}</bdi>` : '' : nts() ? `<bdi>${span_()}</bdi>` : '', who_ = y_ ? FL.set ? flCrew() : '' : S.set ? g === 1 ? 'אורח אחד' : `${g} אורחים` : '';
  const ask = p_ ? 'איזו חוויה?' : y_ ? 'לאן טסים?' : 'לאן נוסעים?', sub = t || when || who_ ? [when || (p_ ? 'כל החודשים' : 'תאריכים'), who_ || (y_ ? 'נוסעים' : 'אורחים')].join(' · ') : p_ ? 'חודש · אורחים' : y_ ? 'תאריכים · נוסעים' : 'תאריכים · אורחים';
  return `<div class="fld to one${t ? ' dark' : ''}"><button type="button" data-f="${m || (p_ ? 'what' : 'where')}" aria-haspopup="dialog">${p_ ? '<svg class="i" aria-hidden="true"><use href="#c-pack"/></svg>' : PIN}<span class="one-t"><b>${t || ask}</b><small>${sub}</small></span>${m ? GO_ : ''}</button></div>` + (m ? '' : `<button type="button" class="ds-btn ds-btn--primary" data-f="go">${y_ ? 'חיפוש טיסה' : p_ ? 'חיפוש חבילה' : SEARCH.go}</button>`);
};
const drawSearch = () => {
  const box = $('#widget .search'), top = $('#widget .tabs'); if (!top.children.length) top.innerHTML = kinds();
  $$('#widget .tabs [data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === tab)); box.classList.remove('dream'); tStop(); $('#widget .f-under').innerHTML = tab === 'fly' ? solFly() : ''; { const fs = $('#widget .f-sol'); if (fs) fs.onclick = e => { e.stopPropagation(); FlySol.open(); }; }
  box.classList.toggle('short', SHORT);
  if (tab === 'fly') { box.innerHTML = SHORT ? shortForm() : flights(); wish_(box); return; }
  idea.lastChild.textContent = tab === PACKS ? 'לגלות חוויות' : 'לגלות יעדים'; idea.setAttribute('aria-label', tab === PACKS ? 'לגלות חוויות על הגלובוס' : 'לגלות יעדים על הגלובוס');
  if (tab === PACKS) { box.innerHTML = SHORT ? shortForm() : packForm(); ideaIn(box).append(idea); wish_(box); return; }      /* a form like the hotels', not a film (Mor, 20.12.2026: the film did not behave like the other tabs) */
  box.innerHTML = SHORT ? shortForm() : form();
  if (!tab) { ideaIn(box).append(idea); $('.fld.to', box).append(herPill); }
  wish_(box);
};
const wish_ = box => {
  const w_ = $('.wish input', box); if (w_) { w_.value = S.wish || ''; w_.oninput = () => { S.wish = w_.value.slice(0, 120); }; w_.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('[data-f=go]', box).click(); } }; }
};
/* the world, small and at the side (Mor, 17.12.2026): the answer for whoever has no place in mind sits in the field that asks for one. One element, kept between draws: it holds a live planet */
const idea = document.createElement('button'); idea.type = 'button'; idea.className = 'idea'; idea.setAttribute('aria-haspopup', 'dialog'); idea.setAttribute('aria-label', 'לגלות יעדים על הגלובוס'); idea.innerHTML = '<canvas aria-hidden="true"></canvas><span>לגלות יעדים</span>';
const herPill = document.createElement('button'); herPill.type = 'button'; herPill.className = 'slf'; herPill.setAttribute('aria-label', 'לשאול את סול'); herPill.innerHTML = '<img src="sol/smile.jpg" alt=""><span>סול</span>'; herPill.onclick = e => { e.stopPropagation(); FlySol.open(); };
$('#widget').addEventListener('click', e => {
  if (e.target.closest('.sl-slot')) return;
  const c = e.target.closest('[data-i]'), b = e.target.closest('[data-k]'), f = e.target.closest('[data-f]');
  const w = e.target.closest('[data-w]');
  if (w) { tShow(+w.dataset.w, true); return; } if (e.target.closest('.tst-snd')) { tSound(!loud); tShow(world_, true); return; } if (e.target.closest('.tst-go,.tst-film,.tst-nows')) { tEnter(); return; }
  if (e.target.closest('button.fan')) { setFan(!fan); return; }
  if (f && f.dataset.f === 'go' && tab === 'fly') { const m_ = missing(); if (m_) openSt(m_); else flyTry(); return; }
  if (f) { const k = f.dataset.f; if (k !== 'go') openSt(k); else if (missing()) openSt(missing()); else if (pk()) goPack(); else stays(); return; }
  if (c) { const p = PLACES[c.dataset.i]; if (p.e !== undefined) location.href = toDream(p.e); else if (p.pack) toast('לא פעיל באב־הטיפוס'); else toStay(p); }
  else if (b) { if (FlySol.on && FlySol.way === 'field') FlySol.close(true); tab = b.dataset.k; drawSearch(); }
});

/* --- deals: today's live offers on the Dream Store arc --- */
const DEALS = [
  /* the 24-hour campaign is always the first deal, with a clock.
     The yellow label and the thin colour frame belong to no deal: they are a setting (in Strapi: "promoted" on or off, and the label's text, `tag`), put on the one deal Mor wants to push, and the deck opens on it (Mor, 22.12.2026) */
  { c: 'photo today', tag: 'רק היום', i: 'photos/athens.jpg', t: 'אתונה ב־30% הנחה', p: 'כל המלונות באתונה, עד חצות', go: 'לראות מלונות', h: '#', to: 'אתונה' },
  { c: 'photo crazy', hot: 1, tag: 'מבצע השבוע', i: 'photos/santorini.jpg', t: 'סנטוריני', go: 'להזמין בחצי מחיר', h: '#' },
  /* the deck's other two weekly beats (Mor, 20.12.2026): Wednesday is the suppliers' deal, Thursday is "לילה לבן", points worth more until midnight */
  { c: 'photo wed', tag: 'כל רביעי', i: 'photos/phuket.jpg', t: 'מבצע רביעי: פוקט', p: 'מחיר מיוחד מהספק: 5 לילות במלון על הים', go: 'לראות מחירים', h: '#', to: 'פוקט' },
  { c: 'photo night', tag: 'כל חמישי', i: 'photos/newyork.jpg', t: 'לילה לבן', p: 'בכל חמישי עד חצות, הנקודות שוות פי 1.25', go: 'להזכיר לי ביום חמישי', h: '#', white: 1, only: 'בכל חמישי עד חצות, הנקודות שוות פי 1.25 בכל הזמנה.', gg: 'להנפקת הכרטיס' },
  { c: 'photo fan-deal', i: 'photos/fashion-show.jpg', t: 'דף האופנה של FlyAll', p: 'שופינג במילאנו, תצוגות והרצאות', go: 'לפתוח את דף האופנה', h: '#fashion', fan: 1 },      /* a tap turns the page into the fashion page (Mor, 18.12.2026) */
  { c: 'photo', i: 'christmas_800x560_ab392a08dc.png', t: 'שווקי הכריסמס', p: 'טיסות ליעדי כריסמס עד 499$. לקוחות הכרטיס נהנים מרכישה בנקודות', go: 'לרכישת טיסה', h: 'https://flyall.club/Christmas_2026' },
  { c: 'cut', i: 'thailand_800x560_1f3bdc8a35.png', t: 'תאילנד פי 1.5', p: 'הנקודות שלכם שוות פי 1.5 בחופשה הקרובה בתאילנד', go: 'לפרטים נוספים', h: 'https://flyall.co.il/thailand', only: 'הנקודות שוות פי 1.5 בחופשה בתאילנד.', gg: 'להנפקת הכרטיס' },
  { c: 'cut whole', i: 'photos/airhaifa.webp', t: 'טסים עם אייר חיפה', p: 'רוכשים בנקודות קרדיט לטיסות', go: 'למימוש הנקודות', h: 'https://flyall.co.il/air-haifa', only: 'הנקודות הופכות לקרדיט לטיסות של אייר חיפה.', gg: 'להנפיק כרטיס ולטוס' },
  { c: 'photo', i: 'experiences_800x560_b94460b77d.png', t: 'חבילות חוויה', p: 'הופעות, אירועי ספורט, סקי ועוד חוויות בלתי נשכחות', go: 'לכל חבילות החוויה', h: '../allstars/pov-all-v2.html' },
];
/* what only the card can do, from the deck (Mor, 21.12.2026): a guest sees it is the card's, a member sees nothing (thin.css, .only) */
const ONLY = '<span class="only"><span>בלעדי למחזיקי <b>כרטיס FlyAll</b></span></span>';
const arc = $('.arc');
arc.insertAdjacentHTML('beforeend', DEALS.map(d => `<a class="deal ${d.c}" href="${d.h}" ${d.hot ? 'aria-label="בעל הבית השתגע: סנטוריני בחצי מחיר"' : d.fan || d.to || d.white ? '' : 'target="_blank" rel="noopener"'}${d.to ? ` data-to="${d.to}"` : ''} draggable="false"><img src="${d.i.includes('/') ? d.i : UP + d.i}" alt="" draggable="false">${d.hot ? '<strong class="mad">בעל הבית<br>השתגע</strong>' : ''}<div>${d.only ? ONLY.replace('<span class="only"', `<span class="only" role="button" tabindex="0" data-why="${d.only}"`) : ''}<h3>${d.t}</h3>${d.hot ? '<p class="dates"></p><p class="cost"><strong></strong><span>לאדם ללילה,<br>במקום <s></s></span></p><p class="in-pts"></p>' : `<p>${d.p}</p>`}<span class="go">${d.gg ? `<span class="to-m">${d.go}</span><span class="to-g">${d.gg}</span>` : d.go}<svg class="i"><use href="#arr"/></svg></span>${d.hot ? '<span class="left">נשארו <b role="timer" aria-live="off"></b></span>' : ''}</div></a>`).join(''));
{ const td = $('.deal.today', arc); if (td) { $('.go', td).insertAdjacentHTML('beforebegin', '<p class="td-left">נגמר בעוד <b dir="ltr"></b></p>'); const b = $('.td-left b', td), tick = () => { const d = new Date(), m = new Date(d); m.setHours(24, 0, 0, 0); const s_ = Math.max(0, Math.round((m - d) / 1000)); b.textContent = [Math.floor(s_ / 3600), Math.floor(s_ % 3600 / 60), s_ % 60].map(v => String(v).padStart(2, '0')).join(':'); }; tick(); setInterval(tick, 1000); } }
const cards = $$('.deal', arc), N = cards.length; let PROMO = Math.min(N - 1, +(/[?&]promo=(\d+)/.exec(location.search) || [])[1] || 0), pos = PROMO, moved = false, x0 = null, p0 = 0;
/* the landscape behind the opening (Mor, 22.12.2026): a still photo of the sun over the sea, and a light landscape that changes with the deal to switch to. The deals move by hand only. The rest are the options it was picked from (view-options.html):
   ?view=5 the sun over the sea, 2 (light) and 3 (dark) follow the deal in the middle of the deck, 0 none, 1 and 4 to 9 still photos, 10 and 11 move like a film (living.js). A deal with no place of its own gets the calm sea */
let VIEW = (/[?&]view=(1[01]|\d)/.exec(location.search) || [])[1] || (/[?&]tone=/.test(location.search) ? '0' : '5');
const SCENES = { today: ['athens', '62% 0%', 1.45], crazy: ['santorini', '22% 50%'], wed: ['phuket', '50% 40%'], night: ['newyork', '50% 50%'] }, SEA = ['crete', '58% 50%'];
/* the still views: photo, place, and the look they wear (1 dark text on a light veil, 3 white text on a night veil) */
const STILLS = { 1: [SEA, 1], 4: [['krabi', '50% 40%'], 3], 5: [['santorini', '34% 50%'], 1], 6: [['zanzibar', '80% 50%'], 1], 7: [['bali', '30% 60%'], 3], 8: [['paris', '12% 50%'], 3], 9: [['budapest', '50% 50%'], 3], 10: [['santorini', '38% 50%', 1, 1], 1], 11: [['phuket', '40% 50%', 1, 1], 3] };
const box = document.createElement('div'); box.className = 'scene'; box.setAttribute('aria-hidden', 'true'); box.hidden = true; $('.top').prepend(box); let inBox = '';
const scene = k => {
  if (VIEW === '0') return;
  const d = DEALS[k], [f, at, big = 1, moves] = STILLS[VIEW] ? STILLS[VIEW][0] : SCENES[d.c.split(' ')[1]] || (/כריסמס/.test(d.t) ? ['prague-xmas', '50% 40%'] : /תאילנד/.test(d.t) ? ['krabi', '50% 30%'] : SEA), key = f + !!moves;
  if (key === inBox) return; inBox = key; const i = new Image(); i.alt = ''; i.style.objectPosition = at; i.style.scale = innerWidth < 700 ? big : 1;
  i.onload = () => { if (inBox !== key) return; box.append(i); const cv = moves && !still && living(box, i, f, at.split(' ').map(x => parseFloat(x) / 100)); requestAnimationFrame(() => requestAnimationFrame(() => { i.classList.add('on'); if (cv) cv.classList.add('on'); })); setTimeout(() => { while (inBox === key && box.firstElementChild !== i) box.firstElementChild.remove(); }, 1500); };
  i.src = (window.SCENE_SRC || {})[f] || `photos/${f}.jpg`;
};
/* only the thin look of the shelves has it: the other looks, the fashion page and versions B and C keep their own top */
const paintView = () => { const on = VIEW !== '0' && thin && ver === 'a' && !fan, de = document.documentElement; box.hidden = !on; if (on) de.dataset.view = STILLS[VIEW] ? STILLS[VIEW][1] : VIEW; else delete de.dataset.view; $('#sn').value = VIEW; $('#sn').disabled = !thin || ver !== 'a' || fan; };
const setShort = v => { SHORT = v; $('#sk').value = v ? 'short' : ''; drawSearch(); show(); };
const setView = v => { VIEW = String(v); lay(pos); show(); };
addEventListener('message', e => { if (e.data && Number.isInteger(e.data.deal)) { pos = e.data.deal; lay(pos); } });
const lay = p => { dotAt(p); if (x0 === null) scene(((Math.round(p) % N) + N) % N); cards.forEach((c, i) => {
  let o = ((i - p) % N + N) % N; if (o > N / 2) o -= N;                 /* the short way round; positive = next = left */
  const a = Math.abs(o);
  c.style.transform = document.body.classList.contains('is-clean') ? `translate(calc(${-o} * (100% + 10px)))` : `translate(calc(${-o} * (100% + 14px)),${Math.min(a, 2.6) ** 2 * 20}px) rotate(${o * -6}deg) scale(${1 - Math.min(a, 3) * .08})`;
  c.style.zIndex = 5 - Math.round(a); c.style.opacity = a > 2.3 ? 0 : 1;
  const mid = a < .5; c.tabIndex = mid ? 0 : -1; c.toggleAttribute('aria-hidden', !mid); if (!mid) c.setAttribute('aria-hidden', 'true');
}); };
/* on the phone the arrows and a dot for each deal are one small pill under the cards (Mor, 18.12.2026: two loose arrows read as broken) */
function dotAt(p) { const k = ((Math.round(p) % N) + N) % N; document.querySelectorAll('.pager .dots b').forEach((b, i) => b.classList.toggle('on', i === k)); }
{ const pg = document.createElement('div'); pg.className = 'pager'; pg.innerHTML = `<i class="dots" aria-hidden="true">${cards.map(() => '<b></b>').join('')}</i>`; pg.prepend($('.nav.p', arc)); pg.append($('.nav.n', arc)); arc.append(pg); }
cards.forEach((c, k) => $('div', c).insertAdjacentHTML('beforebegin', `<span class="week">${DEALS[k].tag || 'מבצע מומלץ'}</span>`));      /* shown on the promoted one only (type.css) */
const promo = i => { PROMO = i; cards.forEach((c, k) => c.classList.toggle('promo', k === i)); pos = i; lay(pos); };
promo(PROMO);
const step = k => { pos = Math.round(pos + k); lay(pos); };
$('.nav.p').onclick = () => step(-1); $('.nav.n').onclick = () => step(1);
arc.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(1); if (e.key === 'ArrowRight') step(-1); });
arc.addEventListener('pointerdown', e => { if (e.target.closest('.nav')) return; x0 = e.clientX; p0 = pos; moved = false; });
addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 6) { moved = true; arc.classList.add('drag'); } if (moved) { pos = p0 + d / (cards[0].offsetWidth + 14); lay(pos); } });
const drop = () => { if (x0 === null) return; x0 = null; arc.classList.remove('drag'); const d = pos - p0; pos = Math.abs(d) > .18 && Math.abs(d) < .5 ? p0 + Math.sign(d) : Math.round(pos); lay(pos); };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
arc.addEventListener('click', e => {
  const c = e.target.closest('.deal'); if (!c) return;
  if (moved) { e.preventDefault(); e.stopPropagation(); return; }
  if (c.getAttribute('aria-hidden')) { e.preventDefault(); e.stopPropagation(); let o = ((cards.indexOf(c) - pos) % N + N) % N; if (o > N / 2) o -= N; step(o); return; }
  if (c.dataset.to) { e.preventDefault(); toStay(PLACES.find(x => x.t === c.dataset.to)); return; }
  if (c.classList.contains('night')) { e.preventDefault(); if (thu) { scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); } else toast('נזכיר לך ביום חמישי, כשהלילה הלבן מתחיל'); return; }
  if (c.classList.contains('fan-deal')) { e.preventDefault(); e.stopPropagation(); setFan(!fan); scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); }
});
/* on Thursday the "לילה לבן" card is on now, and leads the deals */
let wasThu = null;
function nightCard() { const d = $('.deal.night'); if (!d) return; $('p', d).textContent = thu ? 'הלילה, עד חצות: הנקודות שלך שוות פי 1.25 בכל הזמנה' : 'בכל חמישי עד חצות, הנקודות שוות פי 1.25'; $('.go', d).firstChild.textContent = thu ? 'לחפש חופשה עכשיו' : 'להזכיר לי ביום חמישי'; d.classList.toggle('on', thu); if (wasThu !== thu) { wasThu = thu; pos = thu ? cards.indexOf(d) : PROMO; lay(pos); } }
/* the fashion card says what a tap will do now */
const fanCard = () => $$('.fan-deal', arc).forEach(d => { $('h3', d).textContent = fan ? 'דף האופנה פתוח' : 'דף האופנה של FlyAll'; $('p', d).textContent = fan ? 'לחיצה מחזירה לדף הרגיל' : 'שופינג במילאנו, תצוגות והרצאות'; $('.go', d).firstChild.textContent = fan ? 'לחזרה לדף הרגיל' : 'לפתוח את דף האופנה'; });

/* --- add-ons for a trip already booked, at the Dream Store's demo prices --- */
/* FlyAll's own things wear the design of the FlyAll card (Mor, 17.12.2026: "more realistic, in the style of the card"): matte black, the leaf tone on tone, silver. Rendered, not photographed: demo products */
const ART = k => `<img src="photos/goods-${k}.jpg" alt="" loading="lazy">`;
let who = 'high';
/* --- everything that completes a trip, by the moment it is for. Products and prices are the Dream Store demo's --- */
/* order (Mor, 21.12.2026): eSIM, lounge, insurance, Fast Track, transfer, parking, baggage */
const ROAD = [
  { t: 'eSIM לגלישה', at: 'ביעד', s: '10GB ב־30 מדינות', p: 90, i: 'photos/addon-esim.jpg', pos: '50% 50%' },
  { t: 'טרקלין Premium', at: 'בנתב״ג', s: 'אוכל, שתייה ושקט לפני הטיסה', p: 180, i: 'perks/premium-lounge.jpg', pos: '60% 50%' },
  { t: 'ביטוח ביטול מכל סיבה', at: 'לפני הנסיעה', s: 'מבטלים מכל סיבה, ומקבלים את הכסף', p: 150, i: 'photos/addon-insurance-calm.jpg', pos: '55% 50%' },
  { t: 'Fast Track', at: 'בנתב״ג', s: 'מסלול מהיר בבידוק', p: 120, i: 'perks/fast-track.jpg', pos: '62% 50%' },
  { t: 'העברה VIP', at: 'מהבית', s: 'רכב פרטי לשדה ובחזרה', p: 390, i: 'perks/vip-transfer.jpg', pos: '68% 50%' },
  { t: 'חניה בנתב״ג', at: 'בנתב״ג', s: 'חניון מקורה, והסעה לטרמינל', p: 240, i: 'photos/addon-parking-terminal.jpg', pos: '45% 50%' },
  { t: 'כבודה ובחירת מושב', at: 'בטיסה', s: 'מזוודה של 23 ק״ג ומושב ליד החלון', p: 260, i: 'photos/addon-seat.jpg', pos: '36% 50%' },
];
/* the deck's add-ons with no film or photo of their own: a line icon on the brand gradient */
const ICO = { shield: '<path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6z"/><path d="M9 12l2 2 4-4"/>', park: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M10 17V7h3.500a3 3 0 0 1 0 6H10"/>', seat: '<path d="M8 3v10a2 2 0 0 0 2 2h6l2 6"/><path d="M8 13h8M6 21h8"/>', car: '<path d="M5 17v-5l2-5h10l2 5v5H5zM5 17v2M19 17v2"/><circle cx="8.500" cy="14" r="1"/><circle cx="15.500" cy="14" r="1"/>' };
/* every add-on wears a photo (Mor, 21.12.2026: no films, no icons): ours sit in photos/, the Dream Store's in its assets */
const addOnPic = i => i.startsWith('photos/') ? i : DS + i;
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const GOODS = [['טרולי FlyAll', 1200, 'suitcase'], ['ערכת נסיעה', 320, 'kit'], ['כרית צוואר', 140, 'pillow'], ['בקבוק FlyAll', 110, 'bottle'], ['כיסוי לדרכון', 90, 'passport'], ['תג מזוודה', 60, 'tag']];
const plus = t => `<button type="button" class="x-add" aria-pressed="false" aria-label="הוספת ${t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="M12 5v14M5 12h14"/><path class="ok" d="M5 12.500l4.500 4.500L19 7.500"/></svg></button>`;
const [xRoad, xGoods] = $$('#extras .x-row');
/* the Dream Store's own add-on cards (Mor, 17.12.2026): a film that fills the card and a glass bar with the name, the price and one white circle. Here the circle is a plus, because it puts the thing in the bag */
const xPrice = p => `<p>₪${n(p)} <small class="x-pt">או ${n(p)} נק׳</small><small class="x-pt-g">או בנקודות הכרטיס</small></p>`;
xRoad.innerHTML = ROAD.map(d => `<article class="x-card${d.soon ? ' x-later' : ''}" data-p="${d.p || 0}">${d.soon ? '<span class="x-tag">בקרוב</span>' : ''}${d.ico ? `<span class="x-ico">${ico(d.ico)}</span>` : d.art ? `<span class="x-art">${ART(d.art)}</span>` : `<span class="x-art"><img src="${addOnPic(d.i)}" alt="" loading="lazy" style="object-position:${d.pos}"></span>`}<div class="x-bar"><h3>${d.t}</h3>${d.soon ? `<p class="x-soon">${d.s}</p>` : xPrice(d.p) + plus(d.t)}</div></article>`).join('');
const shop = $('.shop'); $('.shop-grid').innerHTML = xGoods.innerHTML = GOODS.map(([t, p, a]) => `<article class="x-good" data-p="${p}"><span class="x-art">${ART(a)}</span><div class="x-bar"><h4>${t}</h4>${xPrice(p)}${plus(t)}</div></article>`).join('');
/* --- the cart: a plus puts it in, the bag in the sticky header holds it. The bag shows up with the first product --- */
const SHOP = [...ROAD.map(d => ({ ...d, where: d.at })), ...GOODS.map(([t, p, art]) => ({ t, p, art, where: 'נשלח עד הבית' }))];
const cart = $('.cart'), bags = $$('.bag'), basket = new Map(JSON.parse((() => { try { return sessionStorage.getItem('cart'); } catch { return null; } })() || '[]')); let byPts = false;
const inCart = t => SHOP.find(x => x.t === t), count = () => [...basket.values()].reduce((a, q) => a + q, 0), total = () => [...basket].reduce((a, [t, q]) => a + inCart(t).p * q, 0);
const PM = { less: '<path d="M6 12h12"/>', more: '<path d="M12 6v12M6 12h12"/>', bin: '<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13"/>' }, pm = (k, t, q) => `<button type="button" data-k="${k}" aria-label="${k === 'more' ? `עוד ${t}` : q === 1 ? `הסרת ${t}` : `פחות ${t}`}"><svg viewBox="0 0 24 24" aria-hidden="true">${PM[k === 'less' && q === 1 ? 'bin' : k]}</svg></button>`;
const drawCart = () => {
  const c = count(), s = total(), off = byPts ? Math.min(BALANCE, s) : 0, many = c === 1 ? 'מוצר אחד' : `${c} מוצרים`;
  try { sessionStorage.setItem('cart', JSON.stringify([...basket])); } catch {}
  bags.forEach(b => { b.hidden = !c; $('b', b).textContent = c; b.setAttribute('aria-label', `העגלה שלי, ${many}`); });
  $$('.x-add').forEach(b => { const h = $('h3,h4', b.parentNode); b.setAttribute('aria-pressed', basket.has(h.dataset.t || h.textContent)); });
  $('.shop-foot').hidden = !c; $('.shop-cart').textContent = `לעגלה, ${many}`;
  $('.x-sum').hidden = !c; $('.x-sum span').innerHTML = `${many}<b>${ils(s)}</b>`;
  $('.c-list').innerHTML = [...basket].map(([t, q]) => { const x = inCart(t); return `<li data-t="${t}"><span class="c-pic">${x.ico ? `<span class="x-ico">${ico(x.ico)}</span>` : x.art ? ART(x.art) : `<img src="${addOnPic(x.i)}" alt="" style="object-position:${x.pos}">`}</span><span class="c-name"><b>${t}</b><small>${x.where}</small></span><span class="c-q">${pm('more', t, q)}<output>${q}</output>${pm('less', t, q)}</span><b class="c-p">${ils(x.p * q)}</b></li>`; }).join('');
  $('.c-none').hidden = !!c; $('.c-foot').hidden = !c; $('.c-pts').hidden = !BALANCE; $('.c-pts small').textContent = `יש לך ${n(BALANCE)} נקודות`;
  $('.c-sum').innerHTML = `${off ? `<span><span>מהנקודות</span><span>${ils(off)} הנחה</span></span>` : ''}<span class="t"><b>לתשלום</b><b>${ils(s - off)}</b></span>`;
};
const fly = from => {                                    /* what was picked is seen going into the bag */
  const b = bags.find(x => x.offsetParent); if (!b) return; const hit = () => b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 360, easing: 'ease-out' }); if (still) return;
  const A = from.getBoundingClientRect(), B = b.getBoundingClientRect(), d = document.createElement('i'); d.className = 'dot_'; d.style.cssText = `left:${A.x + A.width / 2 - 11}px;top:${A.y + A.height / 2 - 11}px`; document.body.append(d);
  const x = B.x + B.width / 2 - A.x - A.width / 2, y = B.y + B.height / 2 - A.y - A.height / 2;
  d.animate([{ transform: 'none' }, { transform: `translate(${x * .35}px,${y * .75}px) scale(1.1)`, offset: .55 }, { transform: `translate(${x}px,${y}px) scale(.5)` }], { duration: 620, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = () => { d.remove(); hit(); };
};
$('#extras').addEventListener('click', e => {
  const b = e.target.closest('.x-add'); if (!b) return; const t = $('h3,h4', b.parentNode).textContent, put = !basket.has(t);
  put ? basket.set(t, 1) : basket.delete(t); drawCart(); if (put && !shop.open) fly(b);
});
const openCart = () => { drawCart(); cart.showModal(); }; [...bags, $('.x-sum button')].forEach(b => { b.onclick = openCart; });
/* everything sent home, in one place (Mor, 22.12.2026): the same products as the shelf, and the same cart */
$('.shop-open').onclick = () => { shop.showModal(); shop.scrollTop = 0; };
shop.addEventListener('click', e => { if (e.target === shop || e.target.closest('.c-x')) shop.close(); else if (e.target.closest('.shop-cart')) { shop.close(); openCart(); } });
cart.onclick = e => {
  if (e.target === cart || e.target.closest('.c-x')) { cart.close(); return; }
  if (e.target.closest('.c-back')) { cart.close(); $('#extras').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); return; }
  const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k, t = b.closest('li').dataset.t, q = basket.get(t) + (k === 'more' ? 1 : -1);
  q ? basket.set(t, q) : basket.delete(t); drawCart(); const li = $$('.c-list li').find(x => x.dataset.t === t); (li ? $(`[data-k=${k}]`, li) : $('.c-list button') || $('.c-back')).focus();
};
$('.c-pts input').onchange = e => { byPts = e.target.checked; drawCart(); };
/* --- the points, said as what they take off: one line in the budget card, next to the money (Mor). New users get their gift in the lead --- */
const drawLess = () => {
  $('#extras .sub').textContent = `eSIM, טרקלין, העברה וביטוח${BALANCE ? ', גם בנקודות' : ''}`;
  $$('#extras .x-pt').forEach(x => { x.hidden = !BALANCE; });
  $('.p-off').hidden = !BALANCE;
  $('.p-off').innerHTML = `יש לך <b>${ils(Math.floor(BALANCE * (thu ? NIGHT : 1)))} הנחה</b> מהנקודות${thu ? ', עד חצות' : ''}`;
};

/* --- the Allstars banner: a deck of three packages, option 2 of allstars/banners.html (Mor, 22.12.2026) --- */
{
  const L = [
    ['0_Concert_Crowd_720x1280', 'סלין דיון', 'פריז · מאי 2027', '5,700'],
    ['0_Football_Soccer_720x1280', 'אל קלאסיקו', 'מדריד · מאי 2027', '6,200'],
    ['0_Atmosphere_Vibrant_720x1280', 'Tomorrowland', 'בלגיה · יולי 2027', '6,100'],
  ];
  const I = [['כרטיס', '<path d="M4 7h16v3.5a1.8 1.8 0 0 0 0 3.5V17H4v-3a1.8 1.8 0 0 0 0-3.5z"/><path d="M14 7.5v9" stroke-dasharray="1.5 2.5"/>'], ['טיסה', '<path d="M21 3 3 10.5l6.5 3L12.5 20z"/><path d="M21 3 9.5 13.5"/>'], ['מלון', '<path d="M3 19V6M3 15h18v4M21 15v-2.5a3 3 0 0 0-3-3h-7V15"/><circle cx="7" cy="11.5" r="1.8"/>']];
  const inc = `<div class="at__i">${I.map(x => `<span><svg viewBox="0 0 24 24" aria-hidden="true">${x[1]}</svg>${x[0]}</span>`).join('')}</div>`;
  $('.b2__deck').innerHTML = L.map((x, k) => `<div class="at p${k}"><div class="at__c"><div class="at__f"><video muted loop playsinline preload="none" poster="${DS}posters/${x[0]}.jpg" src="../POV%20Videos/${x[0]}.mp4"></video><p class="at__t"><b>${x[1]}</b><span>${x[2]}</span></p></div><div class="at__s">${inc}<p class="at__p">החל מ־<b>${x[3]}</b> כסף FlyAll / ₪</p></div></div></div>`).join('');
  const at = $$('.b2__deck .at'); let i = 0, timer = 0, on = false;
  const lay = () => at.forEach((t, k) => { const p = (k - i + 3) % 3, v = $('video', t); t.className = `at p${p}`; if (p === 0 && on && !still) v.play().catch(() => {}); else v.pause(); });
  /* the front ticket is pulled away, and comes back at the end of the deck. Runs only in view */
  const turn = () => { at[i].classList.add('out'); setTimeout(() => { i = (i + 1) % 3; lay(); }, 380); };
  new IntersectionObserver(([x]) => { clearInterval(timer); on = x.isIntersecting; lay(); if (on && !still) timer = setInterval(turn, 3800); }, { threshold: .3 }).observe($('.bx'));
}

/* --- before the flight --- */
/* the same demo order as in my.js. Once its date has passed, both pages count from 16.12.2026 */
const LEAVE = Date.UTC(2026, 11, 28), LEFT = (d => d > 0 ? d : 12)(Math.round((LEAVE - Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) / 864e5)), DAYS = LEFT === 1 ? 'יום' : 'ימים';
$('.tk .fa-sr').textContent = `עוד ${LEFT} ${DAYS} לטיול בפריז. `; $('.tk-d').textContent = DAYS; $$('.gl-n').forEach(x => { x.textContent = LEFT; }); $$('.gl-d').forEach(x => { x.textContent = DAYS; });
/* the coming trip is part of the greeting: way 3 of the three in trip-options.html, picked by Mor on 22.12.2026. ?trip=1 and ?trip=2 still show the other two */
{ const t = (/[?&]trip=([123])/.exec(location.search) || [])[1] || '3'; document.documentElement.dataset.trip = t; if (t === '3') $('#searchhost .lead').after($('.glance')); }
{ const t = (/[?&]tone=([1-4])/.exec(location.search) || [])[1]; if (t) document.documentElement.dataset.tone = t; }      /* options for the opening's contrast: tone.css */
/* the days turn over like a departures board, once, when the card is first seen */
const flap = v => { $('.flap').innerHTML = String(v).split('').map(x => `<i>${x}</i>`).join(''); }; flap(LEFT);
const flips = new IntersectionObserver(es => {
  if (!es[0].isIntersecting) return; flips.disconnect(); if (still) return; let k = 7;
  const turn = () => { flap(LEFT + k); $$('.flap i').forEach(x => x.animate([{ transform: 'rotateX(-88deg)' }, { transform: 'none' }], { duration: k ? 90 : 320, easing: 'ease-out' })); if (k--) setTimeout(turn, 110 + (7 - k) * 14); }; turn();
}, { threshold: .5 }); flips.observe($('.tk'));

/* --- the card, for a guest: something bought on an ordinary day goes into it, and a place opens behind it. Runs only in view; a tap brings the next --- */
const BUYS = [
  ['מהקפה של הבוקר', 'קפה', '<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M8.500 3.500v2M12.500 3.500v2"/>', 'לפריז', 'paris', '11% 50%'],
  ['מהקניות בסופר', 'סופר', '<path d="M3 4.500h2.500l2 10.500h10l2-7.500H6.300"/><circle cx="9" cy="19" r="1.400"/><circle cx="16.500" cy="19" r="1.400"/>', 'לבנגקוק', 'bangkok', '50% 50%'],
  ['מהתדלוק בדרך', 'דלק', '<path d="M5 20V5.500A1.500 1.500 0 0 1 6.500 4h6A1.500 1.500 0 0 1 14 5.500V20M3.500 20h12M7.500 7.500h4v3.500h-4zM14 12h2v4.500a1.500 1.500 0 0 0 3 0V9l-2.500-2.500"/>', 'לסנטוריני', 'santorini', '88% 50%'],
];
const gc = $('.gc'), [gA, gB] = $$('.gc-bg', gc), [gFrom, gTo] = $('.gc-say', gc).children, gBuy = $('.gc-buy', gc), gKid = $('.gc-card', gc); let gi = 0, gT = 0, gIn = false, gRun = 0;
const gPut = (im, b) => { im.src = `photos/${b[4]}.jpg`; im.style.objectPosition = b[5]; };
const gSet = b => { gFrom.textContent = b[0]; gTo.textContent = b[3]; gPut(gA, b); gPut(gB, b); }; gSet(BUYS[0]);
const gNext = async () => {
  clearTimeout(gT); gi = (gi + 1) % BUYS.length; const b = BUYS[gi], run = ++gRun; if (still) { gSet(b); return; }
  gPut(gB, b); gB.style.clipPath = 'circle(0 at 50% 64%)'; gTo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' });
  gFrom.textContent = b[0]; gFrom.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' });
  gBuy.innerHTML = `<svg viewBox="0 0 24 24">${b[2]}</svg>${b[1]}`;
  const down = gKid.offsetTop + gKid.offsetHeight * .4 - gBuy.offsetTop;
  await gBuy.animate([{ opacity: 0, transform: 'translate(-50%,-14px) scale(.8)' }, { opacity: 1, transform: 'translate(-50%,0) scale(1)', offset: .22 }, { opacity: 1, transform: 'translate(-50%,0) scale(1)', offset: .62, easing: 'cubic-bezier(.6,0,.8,.4)' }, { opacity: 0, transform: `translate(-50%,${down}px) scale(.3)` }], { duration: 1500, easing: 'ease-out' }).finished.catch(() => {});
  if (run !== gRun) return;
  $('i', gKid).animate([{ opacity: 1, backgroundPosition: '180% 0' }, { opacity: 1, backgroundPosition: '-60% 0' }], { duration: 800, easing: 'ease-out' });
  gTo.textContent = b[3]; gTo.animate([{ opacity: 0, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }], { duration: 560, fill: 'forwards', easing: 'cubic-bezier(.2,.8,.2,1)' });
  await gB.animate([{ clipPath: 'circle(0 at 50% 64%)' }, { clipPath: 'circle(115% at 50% 64%)' }], { duration: 1000, easing: 'cubic-bezier(.3,.1,.2,1)' }).finished.catch(() => {});
  if (run !== gRun) return; gB.style.clipPath = ''; gPut(gA, b); if (gIn) gT = setTimeout(gNext, 2800);
};
gc.onclick = gNext;
new IntersectionObserver(es => { gIn = es[0].isIntersecting; clearTimeout(gT); if (gIn && !still) gT = setTimeout(gNext, 2200); }, { threshold: .4 }).observe(gc);

/* --- faq: the live site's questions --- */
$('#faq .faq > div').innerHTML = ['מי זו בעצם FlyAll?', 'מי יכול להזמין דרך FlyAll?', 'איך צוברים נקודות?', 'איך מממשים את הנקודות שצברתי?', 'מי זו סול סוכנת ה־AI?'].map(q => `<details><summary>${q}</summary><p>התשובה המלאה מופיעה באתר FlyAll.</p></details>`).join('');

/* --- version B: the whole world at what it costs, in money. Prices, dates, rates and the gift are demo.
   Hotels and Dream packages only: flights are sold on Issta's site, so no flight price can be shown or added here --- */
const G = 'יוון', T = 'תאילנד';
const PLACES = [                                       /* t name, c country, [lon, lat], h hotel room for two for the whole stay, pack a package for one, k nights, m months until the sampled date, w words it answers to */
  { t: 'אתונה', c: G, at: [23.73, 37.98], h: 1140, k: 3, m: 3, w: 'עיר קרוב', i: 'photos/athens.jpg', p: '50% 50%' },
  { t: 'כרתים', c: G, at: [25.14, 35.34], h: 960, k: 3, m: 4, w: 'ים קרוב', i: 'photos/crete.jpg', p: '22% 50%' },
  { t: 'סנטוריני', c: G, at: [25.46, 36.4], h: 2240, deal: .5, k: 3, m: 5, w: 'ים', i: 'photos/santorini.jpg', p: '88% 50%' },
  { t: 'בוקרשט', c: 'רומניה', at: [26.1, 44.43], h: 890, k: 3, m: 0, w: 'עיר קרוב כריסמס', i: 'photos/bucharest.jpg', p: '50% 50%', xi: 'photos/bucharest-xmas.jpg', xp: '50% 50%' },
  { t: 'בודפשט', c: 'הונגריה', at: [19.04, 47.5], h: 1180, k: 3, m: 0, w: 'עיר כריסמס', i: 'photos/budapest.jpg', p: '50% 50%', xi: 'photos/budapest-xmas.jpg', xp: '50% 50%' },
  { t: 'פראג', c: 'צ׳כיה', at: [14.44, 50.08], h: 1290, k: 3, m: 0, w: 'עיר כריסמס', i: 'photos/prague.jpg', p: '50% 50%', xi: 'photos/prague-xmas.jpg', xp: '50% 50%' },
  { t: 'וינה', c: 'אוסטריה', at: [16.37, 48.2], h: 1960, k: 3, m: 0, w: 'עיר כריסמס', i: UP + 'christmas_800x560_ab392a08dc.png', p: '58% 50%' },
  { t: 'רומא', c: 'איטליה', at: [12.5, 41.9], h: 1720, k: 3, m: 2, w: 'עיר', i: 'photos/rome.jpg', p: '50% 50%' },
  { t: 'מילאנו', c: 'איטליה', at: [9.19, 45.46], h: 1960, k: 3, m: 3, w: 'עיר', i: 'photos/fashion-trip.jpg', p: '50% 78%' },
  { t: 'פריז', c: 'צרפת', at: [2.35, 48.86], h: 2380, k: 3, m: 2, w: 'עיר', i: 'photos/paris.jpg', p: '8% 50%' },
  { t: 'לונדון', c: 'בריטניה', at: [-.12, 51.5], h: 2640, k: 3, m: 2, w: 'עיר אנגליה', i: 'photos/london.jpg', p: '50% 50%' },
  { t: 'ליסבון', c: 'פורטוגל', at: [-9.14, 38.72], h: 1840, k: 4, m: 3, w: 'עיר ים', i: 'photos/lisbon.jpg', p: '50% 50%' },
  { t: 'טביליסי', c: 'גאורגיה', at: [44.8, 41.7], h: 780, k: 3, m: 2, w: 'עיר קרוב', i: 'photos/tbilisi.jpg', p: '50% 50%' },
  { t: 'דובאי', c: 'איחוד האמירויות', at: [55.27, 25.2], h: 1640, k: 3, m: 1, w: 'חם ים', i: 'photos/dubai.jpg', p: '50% 50%' },
  { t: 'בנגקוק', c: T, at: [100.5, 13.75], h: 1390, k: 5, m: 2, x: 1.5, w: 'חם עיר', i: 'photos/bangkok.jpg', p: '50% 50%' },
  { t: 'פוקט', c: T, at: [98.3, 7.9], h: 2180, k: 5, m: 2, x: 1.5, w: 'חם ים', i: 'photos/phuket.jpg', p: '50% 50%' },
  { t: 'קראבי', c: T, at: [98.92, 8.08], h: 1880, k: 5, m: 2, x: 1.5, w: 'חם ים', i: 'photos/krabi.jpg', p: '40% 50%' },
  { t: 'קוסמוי', c: T, at: [100.06, 9.5], h: 2340, k: 5, m: 3, x: 1.5, w: 'חם ים', i: 'photos/samui.jpg', p: '50% 50%' },
  { t: 'באלי', c: 'אינדונזיה', at: [115.2, -8.4], h: 1540, k: 5, m: 4, w: 'חם ים', i: 'photos/bali.jpg', p: '50% 50%' },
  { t: 'זנזיבר', c: 'טנזניה', at: [39.3, -6.1], h: 1900, k: 5, m: 2, w: 'חם ים', i: 'photos/zanzibar.jpg', p: '50% 50%' },
  { t: 'טוקיו', c: 'יפן', at: [139.7, 35.7], h: 3100, k: 5, m: 4, w: 'עיר', i: 'photos/tokyo.jpg', p: '50% 50%' },
  { t: 'ניו יורק', c: 'ארצות הברית', at: [-74, 40.7], h: 4200, k: 4, m: 4, w: 'עיר', i: 'photos/newyork.jpg', p: '50% 50%' },
  { t: 'סלין דיון', e: 4, c: 'פריז', at: [2.9, 47.6], pack: 5700, d: 'מאי 2027', m: 5, w: 'הופעה הופעות חוויה קונצרט', i: DS + 'posters/0_Concert_Crowd_720x1280.jpg', p: '50% 30%' },
  { t: 'אל קלאסיקו', e: 2, c: 'מדריד', at: [-3.7, 40.4], pack: 6200, d: 'מאי 2027', m: 5, w: 'משחק משחקים כדורגל ספורט ספרד חוויה', i: DS + 'posters/0_Football_Soccer_720x1280.jpg', p: '50% 40%' },
  { t: 'גמר ליגת האלופות', e: 6, c: 'מדריד', at: [-3.2, 40.1], pack: 6800, d: 'יוני 2027', m: 6, w: 'משחק משחקים כדורגל ספורט ספרד חוויה ליגת האלופות', i: DS + 'posters/0_Football_Stadium_720x1280.jpg', p: '50% 50%' },
  { t: 'צ׳לסי נגד סיטי', e: 1, c: 'לונדון', at: [-.19, 51.48], pack: 5400, d: 'אפריל 2027', m: 4, w: 'משחק משחקים כדורגל ספורט אנגליה חוויה מנצ׳סטר', i: DS + 'posters/0_Soccer_Football_720x1280.jpg', p: '50% 50%' },
  { t: 'רולאן גארוס', e: 3, c: 'פריז', at: [2.25, 48.85], pack: 5900, d: 'מאי 2027', m: 5, w: 'טניס ספורט חוויה', i: 'photos/roland-garros.jpg', p: '50% 60%' },
  { t: 'פורמולה 1', e: 8, c: 'מונזה', at: [9.28, 45.6], pack: 6500, d: 'ספטמבר 2027', m: 9, w: 'מרוץ ספורט איטליה חוויה', i: DS + 'posters/0_Racing_Track_1280x720.jpg', p: '50% 50%' },
  { t: 'אואזיס', e: 5, c: 'בריטניה', at: [-2.2, 53.5], pack: 5200, d: '2027', m: 5, w: 'הופעה הופעות חוויה קונצרט', i: DS + 'posters/0_Musician_Playing_Guitar_720x1280.jpg', p: '50% 40%' },
  { t: 'טיול שופינג', c: 'מילאנו', at: [9.19, 45.46], pack: 4900, d: 'פברואר 2027', m: 2, fash: 1, w: 'אופנה', i: 'photos/fashion-trip.jpg', p: '50% 78%' },      /* the fashion partner's world: a trip, a night with a talk, an event alone. Prices and dates are demo */
  { t: 'לילה והרצאה', c: 'תל אביב', at: [34.78, 32.08], pack: 690, inc: 'לילה במלון והרצאה של מוטי רייף', d: 'ינואר 2027', m: 1, fash: 1, w: 'אופנה', i: 'photos/fashion-talk.jpg', p: '50% 60%' },
  { t: 'תצוגת אופנה', c: 'תל אביב', at: [34.9, 31.6], pack: 240, inc: 'כניסה לאירוע', d: 'מרץ 2027', m: 3, fash: 1, w: 'אופנה', i: 'photos/fashion-show.jpg', p: '50% 22%' },
];
const CREDITS = [                                      /* Wikimedia Commons: these licences ask for the name, the licence and a link wherever the photo shows */
  ["אתונה", "A.Savin", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Attica_06-13_Athens_50_View_from_Philopappos_-_Acropolis_Hill.jpg"],
  ["בוקרשט", "Diego Delso", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ateneo_Rumano,_Bucarest,_Ruman%C3%ADa,_2016-05-29,_DD_73.jpg"],
  ["בודפשט", "Godot13", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:HUN-2015-Budapest-Hungarian_Parliament_(Budapest)_2015-02.jpg"],
  ["פראג", "Diego Delso", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Iglesia_de_Nuestra_Se%C3%B1ora_ante_T%C3%BDn,_Praga,_Rep%C3%BAblica_Checa,_2022-07-02,_DD_259-261_HDR.jpg"],
  ["רומא", "Diliff", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome,_Italy_-_April_2007.jpg"],
  ["פריז", "Getfunky Paris", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg"],
  ["לונדון", "Fuzzypiggy", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Tower_Bridge_at_Dawn.jpg"],
  ["ליסבון", "Matti Blume", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Alfama,_Lisbon_(DSC03371).jpg"],
  ["טביליסי", "Marcin Konsek", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:2014_Tbilisi,_Widoki_z_Twierdzy_Narikala_(41).jpg"],
  ["דובאי", "Tim Reckmann from Hamm, Deutschland", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Dubai_Skyline_mit_Burj_Khalifa_(18241030269).jpg"],
  ["בנגקוק", "BerryJ", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:The_sculptures_of_two_mythical_giant_demons,_Thotsakan_and_Sahatsadecha,_guarding_the_eastern_gate_of_the_main_chapel_of_Wat_Arun,_Bangkok.jpg"],
  ["פוקט", "Diego Delso", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Isla_Tapu,_Phuket,_Tailandia,_2013-08-20,_DD_36.JPG"],
  ["קוסמוי", "Abrget47j", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Suur_Buddha.jpg"],
  ["באלי", "Vyacheslav Argenberg", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Rice_terraces,_Bali.jpg"],
  ["זנזיבר", "Paul W", "CC0", "https://commons.wikimedia.org/wiki/File:Nungwi_Beach,_Zanzibar,_Tanzania_(south_view_from_Z_Hotel).jpg"],
  ["טוקיו", "David Kernan", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Tokyo_Tower,_Minato_City.jpg"],
  ["ניו יורק", "Dllu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu.jpg"],
  ["פראג בכריסמס", "x70tjw", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Prague_(16245242281).jpg"],
  ["רולאן גארוס", "Benh LIEU SONG", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Suzanne_Lenglen_Court,_Roland_Garros,_2_June_2019.jpg"],
  ["תצוגת אופנה", "Masaki-H", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Charlotte_Ronson_Fall-Winter_2010_074.jpg"],
  ["לילה והרצאה", "Rachaelbroussard", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rachael_Broussard_sits_front_row_at_London_Fashion_Week_with_Christelle_Mccraken.jpg"],
  ["מילאנו", "Alterboy", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Galleria_Vittorio_Emanuele_II_-_evening.jpg"],
  ["טיול שופינג", "Alterboy", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Galleria_Vittorio_Emanuele_II_-_evening.jpg"],
  ["בודפשט בכריסמס", "Top Budapest", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Budapest_Christmas_Market_(8227419865).jpg"],
  ["בוקרשט בכריסמס", "Babu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:2017_Bucuresti_Targ_de_Craciun_(4).jpg"],
];
$('#offer .by').innerHTML = 'תמונות: ' + CREDITS.map(([t, by, lic, url]) => `<a href="${url}" target="_blank" rel="noopener">${t}</a> <bdi>${by}, ${lic}</bdi>`).join('; ') + '.';
const FASH = 'אופנה', chic = () => !!group && group.q === FASH && !talk;      /* the fashion partner's world */
const XMAS = 'כריסמס', winter = () => !!group && group.q.startsWith('כריס');   /* the Christmas search: the orb turns into a snow globe */
const pic = p => winter() && p.xi || p.i, pos_ = p => winter() && p.xp || p.p;
const AIR = 'https://flyall.club/flights';      /* flights are sold on a white label */
const CHIPS = [['מלונות', '', 'bed'], ['טיסות', 'flights', 'fly'], ['הופעות', 'הופעות', 'show'], ['ספורט', 'ספורט', 'sport'], ['שווקי כריסמס', XMAS, 'xmas'], ['אופנה', FASH, 'fash']];
const GIFT = 150, NIGHT = 1.25, MONTH = 80;            /* first-purchase gift, Thursday rate, points a month at the sample spend */
const O = $('#offer'), o = s => $(s, O), world = o('.world'), add = $('#add');
const globe = makeGlobe(o('.ball'), 'photos/land.png', 'photos/earth.jpg'), air = o('.air'), ctx = air.getContext('2d');
$('#sg').onchange = () => { globe.view.look = +$('#sg').value; }; $('#sg').onchange();   /* how the globe looks, to compare: the demo bar */
const HOME = globe.vec(34.9, 32), REST = { lon: 46, lat: 30, zoom: 1.12 };
let thin = true;      /* the default look since 20.12.2026 (Mor); the colourful one is now #...-color. The thin-line look: the gradient as a thin stroke, as in the Dream Store (Mor, 20.12.2026) */
let mix = false;      /* the third look: the quiet layout (clean.css) in FlyAll's colours (mix.css) */
let soft = false, white = false;    /* the colourful look on an all white page (Mor) */
let clean = false;    /* the demo bar's second look, in clean.css */
let visit = null;      /* version A: the circle at the side opens Sol's page, with no globe on it. Where the shelves were scrolled to, or null */
let two = false;      /* the demo bar's second search: a row of its own under Sol's field, apart from the globe */
let thu = false, pick = null, group = null, touched = false, calm = true, folded = false, glide = null, spin = 0, onscreen = true, born = 0, woke = 0, FIRST = [];
const ils = x => '₪' + n(Math.round(x));
/* A hotel price holds only for its dates. Without a month, every place shows its cheapest dates; with one, its cheapest in that month.
   Both show on the globe. The demo prices rise away from the cheapest month. */
const MON = [[20, 'דצמבר', 12], [14, 'ינואר', 1], [9, 'פברואר', 2], [15, 'מרץ', 3], [12, 'אפריל', 4], [6, 'מאי', 5], [8, 'יוני', 6], [11, 'יולי', 7], [15, 'אוגוסט', 8], [5, 'ספטמבר', 9], [18, 'אוקטובר', 10], [7, 'נובמבר', 11]]; let month = null, trip = null, talk = null;   /* trip: what Sol understood. talk: what is on screen */
const mo = p => p.pack || month === null || winter() && group.of.includes(p) ? p.m : month;
const nights = p => !p.pack && trip && trip.n || p.k, heads = () => (trip && trip.ad || 2) + (trip && trip.kids || 0), room = () => trip && trip.kids ? 'בחדר משפחתי' : heads() === 2 ? 'בחדר זוגי' : heads() === 1 ? 'בחדר ליחיד' : 'בחדר אחד', party = () => heads() > 2 ? 'למשפחה' : 'לזוג';
const day1 = p => trip && trip.day ? trip.day : mo(p) === p.m ? MON[p.m][0] : mo(p) ? 3 + (PLACES.indexOf(p) * 5 + mo(p) * 3) % 20 : 17 + PLACES.indexOf(p) % 8;
const apart = (a, b) => Math.min(Math.abs(a - b), 12 - Math.abs(a - b));   /* December is next to January */
const cost = p => Math.round(p.h * nights(p) / p.k * (1 + .25 * Math.max(0, heads() - 2)) * (trip && trip.day && trip.feast ? 1.25 : 1) * (mo(p) === p.m ? 1 : 1.06 + .07 * apart(mo(p), p.m) + (PLACES.indexOf(p) * 7 + mo(p) * 5) % 10 / 100) / 10) * 10;
const last = p => { const d = new Date(mo(p) ? 2027 : 2026, MON[mo(p)][2] - 1, day1(p) + nights(p)); return [d.getDate(), MON.find(x => x[2] === d.getMonth() + 1) || MON[0]]; };
const when = p => { const [d, m] = last(p), a = MON[mo(p)]; return m === a ? `${day1(p)} עד ${d} ב${a[1]}` : `${day1(p)} ב${a[1]} עד ${d} ב${m[1]}`; };
const brief = p => { if (p.pack) return p.d; const [d, m] = last(p), a = MON[mo(p)]; return m === a ? `${day1(p)}-${d}.${a[2]}` : `${day1(p)}.${a[2]}-${d}.${m[2]}`; };
const fits = p => !p.fash && (!p.pack || month === null || p.m === month);      /* fashion shows only in its own world; a match or a show has its own date */
const bill = p => {
  const full = p.pack ? p.pack * heads() : cost(p), off = p.deal && mo(p) === p.m && !trip ? full * p.deal : 0, net = full - off, rate = Math.max(thu ? NIGHT : 1, p.x || 1);
  return { full, off, net, rate, due: Math.ceil(net / heads()) };   /* bought for two, or for the family Sol was told about. due is the price for each, in money */
};
PLACES.forEach((p, i) => {
  p.v = globe.vec(...p.at); p.g = 0; const b = p.el = document.createElement('button'); b.className = 'pl'; b.dataset.i = i; b.tabIndex = -1;
  b.innerHTML = `<i></i><span class="tag">${p.i ? `<img src="${p.i}" alt="" style="object-position:${p.p}">` : ''}<span><b>${p.t}</b><small></small><em></em></span></span>`; o('.pins').append(b);
});
/* the price is always money (Mor); points are an extra on top, and only a chosen place says what they take off */
const span = p => heads() * (p.pack ? 1 : nights(p)), night = p => Math.ceil(bill(p).net / span(p)), each = p => `<bdi>${ils(night(p))}</bdi>`, per = p => p.pack ? 'לאדם' : 'לאדם ללילה';   /* for one person and one night; a package is for one person, the whole of it */
/* up to ₪5,000 a night. Most hotels are under ₪500, so the line is not even: its first half covers those, and the steps grow with the price */
const LOW = 50, TOP = 5000, spot_ = v => Math.round(Math.cbrt(Math.max(0, v - LOW) / (TOP - LOW)) * 1000), money = () => { const v = LOW + (add.value / 1000) ** 3 * (TOP - LOW), s = v < 500 ? 10 : v < 1000 ? 50 : 100; return Math.round(v / s) * s; };
const lit = p => !p.pack && fits(p) && night(p) <= money();      /* a package is never a price for a night */
const lead = () => who === 'guest' && document.body.classList.contains('is-split') ? '' : who === 'guest' ? 'כל קנייה בכרטיס FlyAll צוברת נקודות לחופשה' : thu && BALANCE ? `לילה לבן: הנקודות שלך שוות פי ${NIGHT}, עד חצות` : '';   /* a member's points already show in the header */
/* the shelves greet by name */
const hiA = () => {
  const h = $('.top h1'), l = $('.top .lead'), known = who !== 'guest';
  h.innerHTML = fan ? `${known ? 'מור, ה' : 'ה'}עונה הבאה <b>מתחילה כאן</b>` : `${known ? 'מור, ה' : 'ה'}חופשה הבאה <b>מתחילה כאן</b>`; l.textContent = lead(); l.hidden = !l.textContent;
};
/* the balance over the search, first thing on the way in (Mor, 17.12.2026): a coin turns while the number counts up to it.
   The header gives its number away while this one is on the screen, and takes it back once it scrolls off, so it is never said twice */
/* tiers (Mor, 17.12.2026), named as in the 2027 deck. The coin takes the tier's colour. Thresholds and benefits are demo, put together from the deck and the meeting of 9.12.2026 */
/* each tier has its own mark, so it reads without the colour too (Mor, 17.12.2026) */
const MARK = {      /* drawn in one thin line, like an engraving: the filled, shiny medals read as a children's game (Mor) */
  new: '<path d="M21.500 2.500 2.500 9.800l7.200 3.100zM21.500 2.500 11.200 14.400l3.200 7.100zM9.700 12.900l1.500 1.500"/>',
  basic: '<path d="M21 15.500v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0v5l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-6z"/>',
  silver: '<path d="M12 2.800a9.200 9.200 0 1 0 0 18.400 9.200 9.200 0 0 0 0-18.400zM2.800 12h18.400M12 2.800c-5.200 5.400-5.200 13 0 18.400M12 2.800c5.200 5.400 5.200 13 0 18.400"/>',
  gold: '<path d="M4.600 15.500 2.800 7.300l5.200 3.900L12 4.200l4 7 5.200-3.900-1.800 8.200zM4.600 19h14.800"/>',
  plat: '<path d="M7.200 4h9.600l4.700 5.500L12 20.500 2.500 9.500zM2.500 9.500h19M12 4 8.300 9.500 12 20.500l3.700-11z"/>',
};
const ETCH = t => `<svg class="etch" data-t="${t}" viewBox="0 0 24 24" aria-hidden="true">${MARK[t]}</svg>`;
const COIN = t => `<i class="coin" data-t="${t}" aria-hidden="true">${ETCH(t)}</i>`;
/* the tiers are a flight that climbs (Mor, 17.12.2026, after the wallet: "it does not tell me a story, there is no experience of growing to go up a tier"). `s`: where the plane is by then. `g`: everything the tier gives, in full */
const RANKS = [
  { k: 'new', t: 'חדש', from: 0, g: ['₪150 ברכישה ראשונה'] },
  { k: 'basic', t: 'בייסיק', from: 1, g: ['מתנת יום הולדת'] },
  { k: 'silver', t: 'סילבר', from: 200, g: ['מתנת יום הולדת', 'eSIM במתנה'] },
  { k: 'gold', t: 'גולד', from: 500, g: ['מתנת יום הולדת', 'eSIM במתנה', 'קיצור תור בנתב״ג', 'הנחה בטרקלין'] },
  { k: 'plat', t: 'פלטינום', from: 3000, g: ['מתנת יום הולדת', 'eSIM במתנה', 'קיצור תור בנתב״ג', 'טרקלין במתנה', 'מתנה בכל חודש', 'נציג אישי'] },
];
/* the tier follows the points earned, never the balance: using points does not lower it (Mor, 17.12.2026) */
const EARNED = { guest: 0, new: 0, basic: 120, mid: 380, high: 2880, plat: 6800 }, earned = () => EARNED[who];
const rankAt = () => RANKS.reduce((r, x, i) => earned() >= x.from ? i : r, 0);
let pRun = 0; const PTS = $$('.pts'), pSee = new IntersectionObserver(es => es.forEach(e => { e.target.on = e.isIntersecting; document.body.classList.toggle('pts-in', PTS.some(p => p.on && !p.hidden)); }), { rootMargin: '-64px 0px 0px' });
const drawPts = host => {
  const run = ++pRun, t0 = performance.now(), ms = 1300, to = BALANCE, me = RANKS[rankAt()], any = who !== 'guest'; PTS.forEach(p => { p.hidden = !any || p !== host; if (p.hidden) p.on = false; }); if (!host || !any) { document.body.classList.remove('pts-in'); return; }
  host.innerHTML = `${COIN(me.k)}<span class="fa-sr">המעמד שלי: ${me.t}. ${to ? `יש לך ${n(to)} נקודות` : `${ils(GIFT)} מתנה לרכישה הראשונה`}. לכל המעמדות</span><span class="p-t" aria-hidden="true"><small>${to ? `מעמד ${me.t}` : 'חדש ב־FlyAll'}</small><span>${to ? 'יש לך <b></b> נקודות' : `<b>${ils(GIFT)}</b> מתנה לרכישה הראשונה`}</span></span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`;
  if (!to) return;
  const b = $('b', host), set = v => { b.textContent = n(Math.round(v)); }; b.style.minWidth = `${n(to).length * .5}em`; if (still) { set(to); return; } set(0);
  const step = now => { if (run !== pRun) return; const k = Math.max(0, Math.min(1, (now - t0) / ms)); set(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); else host.classList.add('in'); }; host.classList.remove('in'); requestAnimationFrame(step);
};
PTS.forEach(p => pSee.observe(p));
/* a tap on the balance opens a seat by the window. The view is how high the points have taken this customer, and the route beside it goes from the runway to the stars.
   A tier still to come has its shade down. Under the window, what the tier gives: what it adds is on black, like the FlyAll card, and what came with the tiers before it is in one quiet row (Mor, 17.12.2026: the benefits, and not a choice of next trips) */
const rank = $('.rank'), rk = s => $(s, rank), sky = Climb(rk('canvas'));
const SHUT = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="5.500" y="10.500" width="13" height="9.500" rx="2.500"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/></svg>';
const PERK = {
  'כל נקודה שווה שקל': '<circle cx="12" cy="12" r="8.500"/><path d="M9 15.500V9h2.700a2 2 0 0 1 2 2v2.500M15.800 8.500V15h-2.700"/>',
  '₪150 ברכישה ראשונה': '<path d="M3.500 8.500a1.500 1.500 0 0 1 1.500-1.500h14a1.500 1.500 0 0 1 1.500 1.500v1.800a1.800 1.800 0 0 0 0 3.400v1.800a1.500 1.500 0 0 1-1.500 1.500H5a1.500 1.500 0 0 1-1.500-1.500v-1.800a1.800 1.800 0 0 0 0-3.400zM14.500 7v2M14.500 11v2M14.500 15v2"/>',
  'מתנת יום הולדת': '<path d="M4.500 20v-6.500a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2V20M3 20h18M4.500 15.500c1.300 1.300 2.500 1.300 3.750 0s2.500-1.300 3.750 0 2.500 1.300 3.750 0 2.500-1.300 3.750 0M12 11.500V8M12 5.800c-1-.9-.8-1.900 0-2.800.8.900 1 1.900 0 2.800z"/>',
  'eSIM במתנה': '<path d="M6 5a1.500 1.500 0 0 1 1.500-1.500h6.300L18 7.700V19a1.500 1.500 0 0 1-1.500 1.500h-9A1.500 1.500 0 0 1 6 19zM9 11.500h6v5.500H9zM9 14.200h6M12 11.500V17"/>',
  'קיצור תור בנתב״ג': '<path d="M19 6l-6 6 6 6M12 6l-6 6 6 6"/>',
  'הנחה בטרקלין': '<path d="M6.500 11V7.500A2.500 2.500 0 0 1 9 5h6a2.500 2.500 0 0 1 2.500 2.500V11M6.500 14v-1.200a1.900 1.900 0 1 0-2.500 1.800v3.400h16v-3.400a1.900 1.900 0 1 0-2.500-1.800V14zM6 18v1.500M18 18v1.500"/>',
  'מתנה בכל חודש': '<path d="M4.500 11.500h15V19a1.500 1.500 0 0 1-1.500 1.500H6A1.500 1.500 0 0 1 4.500 19zM3.500 8h17v3.500h-17zM12 8v12.500M12 8c-1.200-3.600-5.500-4.500-5.500-1.900C6.500 7.500 8.500 8 12 8zM12 8c1.200-3.600 5.500-4.500 5.500-1.900C17.500 7.500 15.500 8 12 8z"/>',
  'נציג אישי': '<path d="M5 15v-3a7 7 0 0 1 14 0v3M5 13.500h1.200A1.300 1.300 0 0 1 7.500 14.800v2.400a1.300 1.300 0 0 1-1.300 1.300A1.700 1.700 0 0 1 4.500 16.800V14M19 13.500h-1.200a1.300 1.300 0 0 0-1.300 1.300v2.400a1.300 1.300 0 0 0 1.300 1.300 1.700 1.700 0 0 0 1.700-1.700V14M18.500 18.300c-.6 1.500-2 2.200-4.500 2.200"/>',
};
PERK['טרקלין במתנה'] = PERK['הנחה בטרקלין'];
const perk = (g, k) => `<li style="--k:${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${PERK[g]}</svg><span>${g}</span></li>`;
let rkAt = 0, peekT = 0;
const points_ = x => x === 1 ? 'נקודה אחת' : `${n(x)} נקודות`;
const atSum = v => RANKS.reduce((r, x, i) => v >= x.from ? i : r, 0);
const place_ = v => { const i = atSum(v), x = RANKS[i + 1]; return x ? i + (v - RANKS[i].from) / (x.from - RANKS[i].from) : i; };      /* where on the route: a tier and the part of the way to the next */
const rankSee = (i, ms = 1500) => {
  const own = rankAt(), got = earned(), x = RANKS[i], miss = x.from - got, shut = miss > 0; rkAt = i; clearTimeout(peekT);
  $$('.r-stop', rank).forEach(b => { const j = +b.dataset.i; b.setAttribute('aria-pressed', j === i); b.classList.toggle('shut', j > own); $('small', b).textContent = j === own ? 'המעמד שלך' : j > own ? `עוד ${n(RANKS[j].from - got)}` : ''; });
  const ln = rk('.r-line'); ln.style.setProperty('--at', own / (RANKS.length - 1)); ln.style.setProperty('--fly', i / (RANKS.length - 1)); ln.classList.toggle('ahead', shut);      /* the plane always stands on a tier, never between two (Mor, 17.12.2026): mine first, then the one tapped. The line stays with what is mine */
  sky.to(i + (i === own && !shut ? .3 * Math.min(1, place_(got) - own) : 0), ms);
  rk('.r-win').style.setProperty('--open', shut ? .42 : 1); rk('.r-shade span').innerHTML = shut ? `${SHUT}עוד ${points_(miss)}` : '';
  rk('.r-win').dataset.t = x.k; rk('.r-say h3').textContent = x.t;
  rk('.r-say p').textContent = shut ? 'זה מה שמחכה לך שם' : i < own ? 'כבר עברת את זה' : RANKS[i + 1] ? `עוד ${points_(RANKS[i + 1].from - got)} ל${RANKS[i + 1].t}` : 'המעמד הגבוה ביותר';
  const was = i ? RANKS[i - 1].g : [], adds = x.g.filter(g => !was.includes(g)), kept = x.g.filter(g => was.includes(g));
  rk('.r-has').innerHTML = `<ul class="r-new" aria-label="מה חדש ב${x.t}">${adds.map(perk).join('')}</ul>${kept.length ? `<ul class="r-old" aria-label="וגם">${kept.map((g, k) => perk(g, k + adds.length)).join('')}</ul>` : ''}<p class="r-how">צוברים בכל קנייה בכרטיס FlyAll. <b>כל נקודה שווה שקל, בכל מעמד.</b></p>`;
};
const openRank = () => {
  const me = rankAt();
  rk('.r-route').innerHTML = `<i class="r-line" aria-hidden="true"><u></u><b><svg viewBox="0 0 24 24"><path d="M21 15.500v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0v5l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-6z"/></svg></b></i>${RANKS.map((x, i) => `<button type="button" class="r-stop" data-i="${i}"><b>${x.t}</b><small></small></button>`).reverse().join('')}`;
  rank.showModal(); rank.scrollTop = 0; sky.to(Math.max(0, me - .9)); rankSee(me, 2600); sky.start();
};
PTS.forEach(p => { p.onclick = openRank; }); rank.addEventListener('close', () => sky.stop());
rank.onclick = e => {
  const b = e.target.closest('.r-stop');
  if (b) rankSee(+b.dataset.i, 1300 + 350 * Math.abs(+b.dataset.i - rkAt));
  else if (e.target.closest('.r-shade')) { const w = rk('.r-win'), o_ = w.style.getPropertyValue('--open'); w.style.setProperty('--open', .8); clearTimeout(peekT); peekT = setTimeout(() => w.style.setProperty('--open', o_), 1700); }      /* a peek under the shade */
  else if (e.target === rank || e.target.closest('.c-x')) rank.close();
  else if (e.target.closest('.rk-go')) { rank.close(); if (ver === 'c') go('hotels'); else if (O.hidden) { tab = ''; drawSearch(); scrollTo({ top: 0 }); idea.click(); } else { scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); } }
};
/* what someone is into, said by them, turns the page: the cover, the season row, the first shelf and the first places (Mor, 17.12.2026). Always a way back */
const setFan = on => { fan = on; tab = ''; const c = $('#sf'); c.value = on ? 'fashion' : ''; c.dispatchEvent(new Event('change', { bubbles: true })); toast(on ? 'הדף מותאם לאופנה' : 'חזרנו לדף הרגיל'); };
$('.fan-off').onclick = () => setFan(false);
const head = () => {
  const sub = lead(); nightCard();
  o('h1').innerHTML = 'החופשה הבאה <b>מתחילה כאן</b>'; o('.lead').textContent = sub; o('.lead').hidden = !sub;   /* one headline for everyone; only the line under it is personal */
  const k = PLACES.filter(lit).length; o('.sum label').innerHTML = `${nest || calm && folded ? `<b>${k === 1 ? 'יעד אחד' : k ? k + ' יעדים' : 'אין יעדים'}</b> ${nest && add.value === add.max ? 'בכל מחיר' : `עד ${ils(money())}`}` : 'מה התקציב?'}<small>ללילה לאדם ${room()}, בלי טיסה</small>`;
};
/* the globe opens with three places at most: the cheapest it can show, each in another country and apart from the others.
   The rest light up one by one once the person scrolls or turns it. */
/* the months each place is good in (0 is December). A chosen month turns the globe to where it is worth going then */
const GOOD = { 'מילאנו': [3, 4, 5, 9, 10], 'אתונה': [3, 4, 5, 9, 10], 'כרתים': [4, 5, 6, 7, 8, 9, 10], 'סנטוריני': [5, 6, 7, 8, 9], 'בוקרשט': [0, 5, 6, 9], 'בודפשט': [0, 4, 5, 6, 9], 'פראג': [0, 5, 6, 7, 8, 9], 'וינה': [0, 5, 6, 9], 'רומא': [2, 3, 4, 5, 9, 10], 'פריז': [4, 5, 6, 9], 'לונדון': [5, 6, 7, 8], 'ליסבון': [3, 4, 5, 6, 7, 8, 9, 10], 'טביליסי': [4, 5, 6, 9, 10], 'דובאי': [0, 1, 2, 3, 11], 'בנגקוק': [0, 1, 2, 11], 'פוקט': [0, 1, 2, 3, 11], 'קראבי': [0, 1, 2, 3, 11], 'קוסמוי': [1, 2, 3, 7, 8], 'באלי': [4, 5, 6, 7, 8, 9, 10], 'זנזיבר': [1, 2, 6, 7, 8, 9], 'טוקיו': [3, 4, 10, 11], 'ניו יורק': [4, 5, 6, 9, 10] };
let base = REST, sway = 0, y0 = 0;
const pickFirst = () => {
  if (month !== null) {
    FIRST = []; [...PLACES].filter(p => !p.pack && (GOOD[p.t] || []).includes(month)).sort((a, b) => lit(b) - lit(a) || bill(a).due - bill(b).due).forEach(p => { if (FIRST.length < 3 && FIRST.every(q => { const k = q.v.reduce((s, x, i) => s + x * p.v[i], 0); return q.c !== p.c && k < .985 && k > .2; })) FIRST.push(p); });
    if (FIRST.length) return;
  }
  const at = globe.vec(REST.lon, REST.lat), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0); FIRST = [];
  [...PLACES].filter(p => fits(p) && !p.pack && dot(p.v, at) > .5).sort((a, b) => lit(b) - lit(a) || bill(a).due - bill(b).due).forEach(p => { if (FIRST.length < 3 && FIRST.every(q => q.c !== p.c && dot(q.v, p.v) < .97)) FIRST.push(p); });
};
const out_ = (p, i, now) => group || pick || FIRST.includes(p) || woke && now - woke > i * 45;
const price = () => {                                   /* every number on the globe, in the list and in the panel comes from bill() */
  const v = money(), open = PLACES.filter(lit).length; head();
  add.style.setProperty('--p', `calc(11px + (100% - 22px) * ${add.value / add.max})`);      /* the colour ends under the middle of the knob, wherever the knob is */
  add.setAttribute('aria-valuetext', ils(v));
  o('.sum output').innerHTML = 'עד ' + ils(v);
  o('.lot').innerHTML = open ? `<b>${open === 1 ? 'יעד אחד' : open + ' יעדים'}</b> בתקציב` : '<b>אין יעדים</b> בתקציב';
  if (!woke) pickFirst();
  PLACES.forEach(p => { $('em', p.el).innerHTML = each(p) + ` <u>${p.pack ? 'לאדם' : 'ללילה'}</u>`; $('small', p.el).innerHTML = `<bdi>${asked() && !p.pack ? `<bdi dir="ltr">${brief(p)}</bdi>` : about(p)}</bdi>`; const im = $('img', p.el), src = pic(p); if (p.xi && im.getAttribute('src') !== src) im.src = src; p.el.classList.toggle('hot', bill(p).off > 0); p.el.classList.toggle('lit', group ? group.of.includes(p) : lit(p)); p.w0 = 0; });
};
const asked = () => trip && (trip.n || trip.day), about = p => p.pack ? p.d : asked() ? when(p) : 'ב' + MON[mo(p)][1];   /* a stay nobody asked for is never written: just the month the price is in */
const naming = p => {                                   /* over the photo; a long name shrinks to stay inside the globe */
  const h = o('.lens h2'); h.textContent = p.t; h.style.fontSize = ''; const r = document.createRange(); r.selectNodeContents(h); const w = r.getBoundingClientRect().width, max = globe.R * 1.62; if (w > max) h.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(h).fontSize) * max / w)}px`;
  o('.lens p').textContent = p.pack ? `${p.c}, ${p.d}` : p.c;
};
const row = (a, b, c = '') => `<div class="${c}"><dt>${a}</dt><dd>${b}</dd></div>`;
const panel = () => {
  world.classList.toggle('xmas', winter()); document.body.classList.toggle('is-chic', chic() && !O.hidden || fan && ver === 'a'); drawRow(); o(two ? '.p-row' : '.p-when').hidden = true; o(two ? '.p-when' : '.p-row').hidden = !!talk || (pick ? !!pick.pack || winter() : !!group && (winter() || group.of.every(p => p.pack)));      /* a Christmas market, a match or a show already has its date */
  const mode = pick ? 'place' : talk ? 'sol' : group ? 'set' : 'world'; O.dataset.mode = mode; document.body.classList.toggle('res', (mode === 'sol' || visit !== null) && !O.hidden); o('.p-sol').hidden = mode !== 'sol'; if (visit !== null) talk ? shut() : openMenu();
  const one = calm && folded && mode === 'world'; O.classList.toggle('shut', one); o('.p-one').hidden = !one; o('.p-fold').hidden = !calm || folded || mode !== 'world'; $('.p-one b', O).innerHTML = asks(); if (one) o('.p-row').hidden = o('.p-when').hidden = true;      /* the calm entrance: the budget answers at once with how many places it opens; the rest of the search waits until it is asked for */
  o('.far-in').hidden = mode === 'place' || mode === 'sol' || winter();
  o('.p-world').hidden = mode !== 'world'; o('.p-set').hidden = mode !== 'set'; o('.p-place').hidden = mode !== 'place'; o('.out').hidden = mode === 'world' && globe.view.zoom < 1.3 && !glide;
  if (mode === 'set') {
    o('.p-set h2').textContent = chic() ? 'Fly Fashion' : group.name; o('.p-by').hidden = o('.p-club').hidden = !chic(); o('.cards').innerHTML = order().map(card).join(''); status();
  }
  if (mode === 'place') {
    const p = pick, s = bill(p);
    naming(p);
    o('.p-place dl').innerHTML = row(`המחיר ${per(p)}<small>${p.pack ? p.inc || 'כולל טיסה ומלון' : room()}${!p.pack && !asked() && month === null ? `, ${about(p)}` : ''}</small>`, `${p.pack ? '' : '<small>החל מ־</small>'}${each(p)}`, 'tot') + (p.pack ? row('מתי', p.d) : '')
      + (s.off ? row('מבצע השבוע', 'חצי מחיר', 'cut') : '')
      + (worth(p) ? row(`${who === 'new' ? 'המתנה שלך' : 'הנקודות שלך'}${who !== 'new' && s.rate > 1 ? `<small>שוות כאן פי ${s.rate}</small>` : ''}`, `${ils(worth(p))} הנחה`, 'cut') : '');   /* what they cover is worked out inside, once there are dates */
    o('.p-place .take').textContent = p.inc ? 'להזמנה' : p.pack ? 'לחבילה' : `למלונות ב${p.t}`;
    o('.p-place .fly2').hidden = !!p.pack;
  }
  if (nest) dock(); NOW.setAttribute('aria-pressed', winter());
};
const worth = p => who === 'new' ? GIFT : Math.min(p.inc ? bill(p).due : bill(p).net, Math.floor(BALANCE * bill(p).rate));
/* camera */
const ease = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
const flyTo = (to, ms = 1300, then) => {
  const a = { ...globe.view }; let d = (to.lon - a.lon) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; spin = 0;
  if (still) { Object.assign(globe.view, to); then && then(); return; }
  glide = { t0: performance.now(), ms, f: k => { const e = ease(k); globe.view.lon = a.lon + d * e; globe.view.lat = a.lat + (to.lat - a.lat) * e; globe.view.zoom = a.zoom + (to.zoom - a.zoom) * e - Math.sin(Math.PI * k) * Math.min(.5, Math.abs(d) / 90) * (Math.min(a.zoom, to.zoom) - .9); }, then };
};
const around = of => {
  const m = of.reduce((s, p) => s.map((x, i) => x + p.v[i]), [0, 0, 0]), L = Math.hypot(...m), c = m.map(x => x / L), far = Math.max(...of.map(p => Math.acos(Math.min(1, p.v.reduce((s, x, i) => s + x * c[i], 0)))));
  return { lon: Math.atan2(c[0], c[2]) * 180 / Math.PI, lat: Math.asin(c[1]) * 180 / Math.PI, zoom: Math.max(1, Math.min(3.6, .62 / Math.sin(Math.min(1.4, far + .03)))) };
};
const rest = () => { if (month === null) return REST; pickFirst(); const a = around(FIRST); return { lon: a.lon, lat: Math.max(8, Math.min(34, a.lat - 6)), zoom: REST.zoom }; };
const lens = o('.lens');
/* --- waiting for prices. The places are known at once and only their prices are on the way, so nothing waits for everything:
   a plane leaves Tel Aviv, each price lights its place and card as it lands, and the globe comes closer with every one.
   Sol stays out of it: a question in the middle makes the wait feel longer (Mor). No percentages: nobody knows how long is left.
   A search already made is shown at once. The length is set in the presenter's bar; real times are still to be measured --- */
const LOOK = { [T]: 'בודקים מחירים בתאילנד', [G]: 'בודקים מחירים ביוון', 'הופעות': 'בודקים מחירים להופעות', 'ספורט': 'בודקים מחירים לספורט', [XMAS]: 'בודקים מחירים לשווקי כריסמס' };
let wait = null, slow = 16000; const SEEN = new Set();
const came = p => !wait || wait.g !== group || wait.got.has(p);
const order = () => { return [...group.of].sort((a, b) => bill(a).net / span(a) - bill(b).net / span(b)); };
const card = p => { const on = came(p); return `<button data-i="${PLACES.indexOf(p)}"${on ? '' : ' disabled'}>${pic(p) ? `<img src="${pic(p)}" alt="" style="object-position:${pos_(p)}">` : `<i class="orbit" style="--mx:${(64 - (p.at[0] + 180) / 360 * 1536).toFixed(0)}px;--my:${(39 - (90 - p.at[1]) / 180 * 768).toFixed(0)}px"></i>`}<b>${p.t}</b><small>${about(p)}</small>${on ? `<em>${each(p)}<i>${per(p)}</i></em>` : '<span class="soon" aria-label="המחיר בדרך"></span>'}</button>`; };
const status = () => {                                  /* one quiet line, gone the moment the prices are in */
  const el = o('.p-wait'), w = wait && wait.g === group && !wait.end ? wait : null, late = w && performance.now() - w.t0 > 10500; el.hidden = !w; if (!w) { el.dataset.k = ''; return; }
  const k = group.q + !!late; if (el.dataset.k === k) return; el.dataset.k = k; el.innerHTML = `<span class="think">${late ? 'לוקח קצת יותר מהרגיל. אפשר כבר לבחור ממה שהגיע' : LOOK[group.q]}<i></i><i></i><i></i></span>`;
};
const goal = () => around(group.of);      /* where the camera ends */
const near_ = () => { const A = around([{ v: HOME }, ...group.of]), B = around(group.of), k = wait.got.size / group.of.length; let d = (B.lon - A.lon) % 360; return { lon: A.lon + d * k, lat: A.lat + (B.lat - A.lat) * k, zoom: A.zoom + (B.zoom - A.zoom) * k * k }; };
const beat = () => {
  const w = wait; if (!w) return; if (w.g !== group) { clearInterval(w.timer); wait = null; return; }
  const t = performance.now() - w.t0, here_ = !pick && !w.mine;
  w.due.forEach(([p, at]) => { if (t < at || w.got.has(p)) return; w.got.add(p); const b = o(`.cards [data-i="${PLACES.indexOf(p)}"]`); if (b && !pick) { b.outerHTML = card(p); o(`.cards [data-i="${PLACES.indexOf(p)}"]`).classList.add('in'); } if (here_) flyTo(near_(), 1300); });
  if (!w.end && w.got.size === group.of.length) w.end = performance.now();
  if (w.end && performance.now() - w.end > 700) { clearInterval(w.timer); wait = null; SEEN.add(w.key); if (!pick) { status(); if (!w.mine) flyTo(goal(), 900); } return; }
  if (!pick) status();
};
const seek = () => {                                    /* a search: at once if it was made before, otherwise the way there */
  if (wait) clearInterval(wait.timer); wait = null; const key = [group.q, month, who, thu].join('|');
  if (!slow || SEEN.has(key) || !LOOK[group.q]) { panel(); flyTo(goal(), 1300, panel); return; }
  const line = order(), n_ = Math.max(1, line.length - 1); wait = { g: group, key, t0: performance.now(), got: new Set(), due: line.map((p, i) => [p, 2000 + (slow - 2000) * (line.length === 1 ? 1 : (i / n_) ** 1.15)]) };
  panel(); flyTo(near_(), 1300); wait.timer = setInterval(beat, 120);
};
const framing = p => { const view = $('.pic', lens); view.style.backgroundImage = p.i ? `url("${pic(p)}")` : 'none'; view.style.backgroundPosition = pos_(p) || ''; lens.classList.toggle('bare', !p.i); };
const close = () => { lens.classList.remove('on'); pick = null; if (nest) tipped = null; };
const land = p => { if (nest) { show1(p); return; } if (visit !== null) { if (p.e !== undefined) location.href = toDream(p.e); else toast('באתר האמיתי: נפתח עמוד החבילה'); return; }                                     /* fly there, then the orb itself opens into the place */
  close(); pick = p; touched = true; o('.ask input').blur(); panel();
  framing(p);
  flyTo({ lon: p.at[0], lat: p.at[1] + (p.i ? 0 : 6), zoom: p.i ? 2.2 : 2.6 }, 1500, () => { if (pick === p) lens.classList.add('on'); });
  const y = O.getBoundingClientRect().top + scrollY + (innerWidth < 1024 ? world.offsetTop - 84 : 0); if (Math.abs(scrollY - y) > 60 && innerWidth < 1024) scrollTo({ top: Math.max(0, y), behavior: still ? 'auto' : 'smooth' });
};
const hush = () => { clearTimeout(talk && talk.timer); talk = null; mine(); };      /* back to what was chosen in the card */
const out = () => { close(); hush(); group = null; o('.ask input').value = ''; chips(); price(); panel(); base = rest(); sway = 0; flyTo(base, 1200, panel); };
const chips = () => $$('.chips button[data-q]', O).forEach(b => b.setAttribute('aria-pressed', !talk && (group && CHIPS.some(c => c[1] === group.q) ? group.q : '') === b.dataset.q));      /* hotels is home: lit whenever no other kind is */
const MOODS = { 'רומנטי': ['סנטוריני', 'פריז', 'פראג', 'רומא'], 'בטן גב': ['כרתים', 'פוקט', 'זנזיבר', 'דובאי'], 'אוכל טוב': ['בנגקוק', 'רומא', 'ליסבון', 'טביליסי', 'טוקיו'], 'שקט': ['באלי', 'קראבי', 'כרתים', 'קוסמוי'], 'חיי לילה': ['בודפשט', 'לונדון', 'בנגקוק', 'ניו יורק'], 'עם הילדים': ['דובאי', 'לונדון', 'כרתים', 'טוקיו', 'אתונה', 'בודפשט'] };
const mood = q => Object.keys(MOODS).find(m => m.startsWith(q) || q.length > 3 && m.split(' ').some(x => x.length > 3 && x.startsWith(q)));
const find = q => { const m = mood(q), of = PLACES.filter(p => [p.t, p.c, ...(p.w || '').split(' ')].some(x => x.startsWith(q))); return of.length ? of : m ? PLACES.filter(p => MOODS[m].includes(p.t)) : []; };
const show4 = (q, name) => {
  const of = find(q); if (!of.length) return false;
  close(); hush(); touched = true; group = { q, name: name || (of.length === 1 ? of[0].t : q), of }; chips(); price(); seek(); return true;
};
o('.chips').innerHTML = CHIPS.map(([t, q, i]) => i === 'fly' ? `<a href="${AIR}" target="_blank" rel="noopener" aria-label="טיסות, נפתח באתר הטיסות"><svg class="i" aria-hidden="true"><use href="#c-fly"/></svg>${t}<svg class="i go" aria-hidden="true"><use href="#n-out"/></svg></a>` : `<button type="button" data-q="${q}"><svg class="i" aria-hidden="true"><use href="#c-${i}"/></svg>${t}</button>`).join('');
o('.chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.q ? group && !talk && group.q === b.dataset.q && !pick : !group && !pick) return; if (!b.dataset.q) out(); else { o('.ask input').value = ''; show4(b.dataset.q, b.textContent); } const r = o('.chips'); r.scrollTo({ left: r.scrollLeft + b.getBoundingClientRect().left - r.getBoundingClientRect().left - 20, behavior: still ? 'auto' : 'smooth' }); };
/* --- Sol: a sentence in, three places out, each with its reason. Scripted here; the line about a place and the mood tables are ours --- */
const SAY = { 'מילאנו': 'הדואומו, קניות ואפרטיבו', 'אתונה': 'האקרופוליס, טברנות וים קרוב', 'כרתים': 'חופים וכפרים, בלי למהר', 'סנטוריני': 'שקיעות מעל הים ובתים לבנים על הצוק', 'בוקרשט': 'ארמונות ובתי קפה', 'בודפשט': 'מרחצאות חמים ושיט על הדנובה', 'פראג': 'סמטאות, גשרים וטירה מעל העיר', 'וינה': 'ארמונות, מוזיקה ובתי קפה', 'רומא': 'הקולוסיאום, פסטה וגלידה', 'פריז': 'מוזיאונים, נהר ולילות מוארים', 'לונדון': 'מחזות זמר, פארקים ושווקים', 'ליסבון': 'סמטאות, נוף לנהר ודגים טריים', 'טביליסי': 'אוכל מצוין ועיר עתיקה', 'דובאי': 'חוף, קניות ומלונות עם בריכה', 'בנגקוק': 'מקדשים, שווקים ואוכל רחוב', 'פוקט': 'חופים גדולים ושיט לאיים', 'קראבי': 'מצוקים, מים צלולים ואיים קרובים', 'קוסמוי': 'חופי דקלים וקצב איטי', 'באלי': 'טרסות אורז, מקדשים וספא', 'זנזיבר': 'חול לבן ומים בטורקיז', 'טוקיו': 'מסעדות, שכונות ומקדשים', 'ניו יורק': 'מחזות זמר, מוזיאונים וקו רקיע' };
const KIDS = { 'דובאי': 'פארקי מים, חוף ובריכות', 'לונדון': 'מוזיאון הטבע, פארקים ואוטובוסים אדומים', 'כרתים': 'חופים, אקווריום ונסיעות קצרות', 'טוקיו': 'דיסנילנד ואקווריומים', 'אתונה': 'עתיקות, גן גדול וים קרוב', 'בודפשט': 'גן חיות, מרחצאות ושיט' };
const TRY = ['סופ״ש עם הילדים בפסח, עד 3,000 ש״ח', 'משהו רומנטי בפברואר, עד 500 ש״ח לאדם', 'בטן גב לשבוע, במקום חם', 'הופעה או משחק באירופה'];
const FEEL = [['רומנטי', /רומנט|ירח דבש|יום נישואין/], ['בטן גב', /בטן.?גב|(^|\s)[לב]?ים(\s|,|$)|חוף|חופים/], ['אוכל טוב', /אוכל|מסעד|קולינר/], ['שקט', /שקט|לנוח|רוגע|להירגע|רגוע/], ['חיי לילה', /חיי לילה|מסיב|ברים|לצאת/]];
const hear = (q, t) => {                                /* adds what this sentence says to what is already known */
  const x = q.replace(/["”“]/g, '״').replace(/[־-]/g, ' '); let hit = false; const set = o => { Object.assign(t, o); hit = true; };
  const k = x.match(/(\d+)\s*אלף/), b = k ? k[1] * 1000 : (x.match(/\d{1,3},\d{3}|\d{3,5}/g) || []).map(s => +s.replace(',', '')).find(v => v !== 2026 && v !== 2027) || (/אלפיים/.test(x) ? 2000 : /(^|\s)אלף/.test(x) ? 1000 : 0);
  if (b) set({ max: b, each: /לאדם|לנפש|לכל אחד/.test(x) });
  const feast = /פסח/.test(x) ? ['פסח', 4, 22] : /פורים/.test(x) ? ['פורים', 3, 23] : /סוכות/.test(x) ? ['סוכות', 10, 15] : /ראש השנה/.test(x) ? ['ראש השנה', 10, 1] : /(חג |ב)שבועות/.test(x) ? ['שבועות', 6, 10] : /קיץ/.test(x) ? ['קיץ', 7, 0] : null, m = MON.findIndex(a => x.includes(a[1]));
  if (feast) set({ feast: feast[0], m: feast[1], day: feast[2], far: '' }); else if (m >= 0) set({ m, day: 0, feast: '', far: '' });
  else { const far = x.match(/חנוכה/); if (far) set({ far: far[0], m: null, day: 0, feast: '' }); }
  const r = x.match(/(\d{1,2})(?:\s*(?:עד|–)\s*|\s+)(\d{1,2})\s*ב(\S+)/), rm = r ? MON.findIndex(a => r[3].startsWith(a[1])) : -1; if (rm >= 0 && +r[2] > +r[1]) set({ m: rm, day: +r[1], n: r[2] - r[1], len: '', feast: '', dates: `${r[1]}–${r[2]}.${MON[rm][2]}` });
  if (/תאריך הכי זול|מתי שזול/.test(x)) set({ m: null, day: 0, feast: '', far: '' });
  const n = x.match(/(\d+)\s*(לילות|ימים)/);
  if (/סופ״?ש|סוף שבוע/.test(x)) set({ n: 3, len: 'סופ״ש' }); else if (n) { const c = Math.max(1, Math.min(14, n[1] - (n[2] === 'ימים' ? 1 : 0))); set({ n: c, len: `${c} לילות` }); } else if (/(^|\s)[לב]?שבוע(\s|,|$)/.test(x)) set({ n: 7, len: 'שבוע' });
  const c = x.match(/(\d)\s*ילדים/);
  if (/(בלי|ללא) (ה)?ילדים|זוג/.test(x)) set({ kids: 0 }); else if (/ילד|משפח/.test(x)) set({ kids: c ? Math.min(4, +c[1]) : /ילד אחד/.test(x) ? 1 : 2 });
  FEEL.forEach(([name, r]) => { if (r.test(x)) set({ feel: name }); });
  if (/[כק]ריסמס|חג המולד/.test(x)) set({ xmas: 1 });
  if (/אופנה|שופינג|רייף/.test(x)) set({ fash: 1 });
  if (/הופע|קונצרט/.test(x)) set({ show: 1 }); if (/משחק|כדורגל|ספורט|טניס|פורמולה|מרוץ/.test(x)) set({ game: 1 });
  if (/חם|חמה|שמש/.test(x)) set({ warm: 1 }); if (/קרוב|טיסה קצרה/.test(x)) set({ near: 1 });
  if (/זול|חסכ/.test(x) && !/תאריך/.test(x)) set({ cheap: 1 }); if (/עוד רעיונות|משהו אחר/.test(x)) set({ more: 1 });
  const at = PLACES.filter(p => x.includes(p.t) || !p.pack && x.includes(p.c)); if (at.length) { set({ at: at.map(p => p.t), where: at.length === 1 ? at[0].t : at[0].c }); if (at.every(p => p.pack)) set({ show: 1, game: 1 }); }
  return hit;
};
const sum = p => bill(p).net, room_ = p => trip.max ? trip.max - (trip.each ? bill(p).due : sum(p)) : 0;      /* against the price in money, before any points; below zero is over the budget */
const choose = () => {
  const t = trip;
  if (t.fash) return PLACES.filter(p => p.fash).sort((a, b) => b.pack - a.pack);
  const packs = t.show || t.game, pool = PLACES.filter(p => packs ? p.pack && !p.fash : !p.pack && (!t.warm || p.w.includes('חם')) && (!t.xmas || p.w.includes(XMAS)) && (t.len !== 'סופ״ש' || p.k === 3 || (t.at || []).includes(p.t)));
  const fit = p => ((t.at || []).includes(p.t) ? 20 : 0) + (packs ? (t.show && p.w.includes('הופעה') ? 3 : 0) + (t.game && p.w.includes('ספורט') ? 3 : 0) : 0) + (t.feel && MOODS[t.feel].includes(p.t) ? 4 : 0) + (t.kids && KIDS[p.t] ? 4 : 0) + (t.warm && p.w.includes('חם') ? 4 : 0) + (t.near && p.w.includes('קרוב') ? 4 : 0) + (t.max && room_(p) >= 0 ? 5 : 0);
  const rank = pool.filter(p => !(t.seen || []).includes(p.t)).sort((a, b) => (t.cheap ? sum(a) - sum(b) : 0) || fit(b) - fit(a) || sum(a) - sum(b));
  return rank.slice(0, 3);
};
const COUNT = ['', 'אחד', 'שניים', 'שלושה'], folk = k => k === 1 ? 'ילד אחד' : `${['', '', 'שני', 'שלושה', 'ארבעה'][k]} ילדים`;
const reply = of => {
  const t = trip, ok = of.filter(p => room_(p) >= 0).length, packs = t.show || t.game || t.fash, s = [];
  if (!of.length) return 'אלה כל הרעיונות שיש לי לזה. אפשר לשנות תאריך או תקציב.';
  if (t.max) s.push(ok === of.length ? `${ok === 1 ? 'מצאתי אחד שנכנס' : `מצאתי ${COUNT[ok]} שנכנסים`} בתקציב.` : ok ? `${COUNT[ok]} ${ok === 1 ? 'נכנס' : 'נכנסים'} בתקציב, והשאר מעל.` : 'בתקציב הזה לא מצאתי. אלה הכי קרובים אליו.');
  else s.push(t.cheap ? 'אלה הזולים ביותר.' : t.at ? of.every(p => t.at.includes(p.t)) ? `אלה האפשרויות ל${t.where}.` : `התחלתי מ${t.where}, והוספתי חלופות.` : 'אלה הכי מתאימים למה שביקשת.');
  if (t.far) s.push(`עוד אין לי מחירים ל${t.far}, אז אלה התאריכים הזולים בשנה הקרובה.`);
  if (t.kids) s.push(`חישבתי ל${!t.ad || t.ad === 2 ? 'שני הורים' : t.ad === 1 ? 'הורה אחד' : t.ad + ' מבוגרים'} ו${folk(t.kids)}.`);
  s.push(`${t.fash ? 'זה העולם של Fly Fashion, עם מוטי רייף' : packs ? 'המחיר כולל טיסה ומלון' : 'המחיר הוא למלון, בלי טיסה'}${BALANCE ? '. הנקודות שלך יורידו עוד' : ''}.`); return s.join(' ');
};
const bits = () => { const t = trip; return [['where', t.where], ['xmas', t.xmas && 'שווקי כריסמס'], ['fash', t.fash && 'אופנה'], ['show', t.show && !t.at && 'הופעה'], ['game', t.game && !t.at && 'משחק'], ['len', t.len], ['m', t.dates && `\u2066${t.dates}\u2069` || t.feast || (t.m !== null && t.m !== undefined && MON[t.m][1])], ['kids', t.kids && 'עם הילדים'], ['feel', t.feel], ['warm', t.warm && 'במקום חם'], ['near', t.near && 'קרוב'], ['cheap', t.cheap && 'הכי זול'], ['max', t.max && `עד ${ils(t.max)} ${t.each ? 'לאדם' : 'לכולם'}`]].filter(x => x[1]); };
const DROP = { where: ['where', 'at', 'show', 'game'], len: ['len', 'n'], m: ['m', 'day', 'feast', 'dates'], max: ['max', 'each'] };
const why_ = p => { const left = room_(p), base = p.pack ? `${p.c}, ${p.d}` : trip.kids && KIDS[p.t] || SAY[p.t]; return `${base}.${trip.max ? left >= 0 ? ' <b>בתוך התקציב.</b>' : ' <b class="over">מעל התקציב.</b>' : ''}`; };
const drawTalk = () => {
  const t = talk, el = o('.p-sol'); if (!t) return;
  el.innerHTML = `<p class="me"></p><div class="she"><i class="dot${t.wait ? ' busy' : ''}" aria-hidden="true"></i><p>${t.wait ? '<span class="think">סול בודקת<i></i><i></i><i></i></span>' : t.line}</p></div>` + (t.wait ? '<div class="gots" aria-hidden="true"><i class="got sk"></i><i class="got sk"></i><i class="got sk"></i></div>' :
    (t.lost ? `<div class="next">${TRY.map(x => `<button type="button" data-say="${x}">${x}</button>`).join('')}</div>` :
      `<div class="bits" role="group" aria-label="מה סול הבינה">${bits().map(([k, x]) => `<button type="button" data-drop="${k}" aria-label="להסיר: ${x}">${x}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg></button>`).join('')}</div>` +
      '<div class="gots">' + t.of.map(p => `<button type="button" class="got" data-i="${PLACES.indexOf(p)}"><img src="${pic(p)}" alt="" style="object-position:${pos_(p)}"><span><b>${p.t}</b>${p.pack ? '' : `<small>${about(p)}</small>`}<span class="why">${why_(p)}</span></span><em>${each(p)}<i>${per(p)}</i></em></button>`).join('') + '</div>' +
      `<div class="next">${(t.of.length < 3 ? [] : ['עוד רעיונות']).concat(trip.cheap ? [] : ['יותר זול'], trip.day || trip.m != null ? ['בתאריך הכי זול'] : [], trip.warm || trip.xmas || trip.fash || trip.show || trip.game ? [] : ['במקום חם']).map(x => `<button type="button" data-say="${x}">${x}</button>`).join('')}</div>`));
  $('.me', el).textContent = t.said;
};
const toTalk = () => scrollTo({ top: 0 });
const settle = said => {                                /* think for a moment, then answer on a results page of her own. The globe is for browsing, not for her search (Mor) */
  clearTimeout(talk && talk.timer); close(); touched = true; month = trip.m ?? null; talk = { said, wait: true }; group = null; chips(); price(); drawTalk(); panel(); field.value = ''; field.blur(); toTalk();
  talk.timer = setTimeout(() => {
    const of = choose(); trip.seen = [...(trip.seen || []), ...of.map(p => p.t)]; trip.more = 0; group = of.length ? { q: trip.xmas ? XMAS : 'סול', name: '', of } : null;
    talk = { said, of, line: reply(of) }; price(); drawTalk(); panel(); hintNext();
  }, still ? 300 : 1200);
};
const direct = (p, t) => {                              /* one city in the sentence: nothing to suggest, so straight to the hotels page, for the dates and people she understood */
  const old = trip, m = month; trip = t; month = t.m ?? null; toStay(p); trip = old; month = m; field.value = ''; field.blur();
};
const ask = said => {
  const old = talk ? trip : null, t = old ? { ...old } : { m: month, ...trip }, fresh = !old;      /* dates and people set in the card are known to her too */ if (!hear(said, t)) {
    clearTimeout(talk && talk.timer); close(); group = null; talk = { said, lost: true, line: 'עוד לא הבנתי. אפשר לספר לי מתי, עם מי, באיזה תקציב או איזו אווירה. למשל:' }; chips(); price(); drawTalk(); panel(); field.value = ''; field.blur(); toTalk(); return;
  }
  if (old && t.m !== old.m && t.dates === old.dates) t.dates = ''; const solo = t.at && t.at.length === 1 && hear(said, {}) && PLACES.find(p => p.t === t.at[0] && said.includes(p.t) && !p.pack); if (solo) { direct(solo, t); return; } if (!fresh && !t.more) t.seen = [];
  if (!fresh && /יותר זול/.test(said)) { t.feel = ''; t.warm = t.near = 0; }
  trip = t; settle(said);
};
const menu = o('.menu'), field = o('.ask input');
/* the empty field types example sentences by itself, until it is touched */
const hello = () => who === 'guest' ? 'איזו חופשה לתכנן לכם?' : 'מור, איזו חופשה לתכנן לך?';   /* the greeting comes first and stays longest; the examples follow */
const HINTS = ['', 'לונדון, 20-23 בדצמבר', 'סופ״ש עם הילדים בפסח', 'משהו רומנטי עד 2,500 ש״ח', 'בטן גב לשבוע במרץ', 'הופעה או משחק באירופה']; let hi = 0, hc = 0;
const hintNext = () => { field.placeholder = 'אפשר להמשיך לדייק'; };
const hint = () => {
  if (talk) { hintNext(); setTimeout(hint, 900); return; } if (document.activeElement === field) { field.placeholder = hello(); setTimeout(hint, 500); return; }
  const s = HINTS[hi] || hello(); if (still) { field.placeholder = s; return; } hc++; field.placeholder = s.slice(0, Math.min(hc, s.length)); if (hc > s.length + (hi ? 34 : 80)) { hc = 0; hi = (hi + 1) % HINTS.length; } setTimeout(hint, 62);
};
const suggest = () => {                                 /* empty: whole sentences, one tap each. A place name: straight to it */
  const q = field.value.trim(), of = q.length > 1 ? PLACES.filter(p => p.t.startsWith(q) || p.c.startsWith(q)).slice(0, 4) : [];
  menu.innerHTML = q ? of.map(p => `<button type="button" class="hit" data-i="${PLACES.indexOf(p)}"><img src="${p.i}" alt="" style="object-position:${p.p}"><span><b>${p.t}</b><small>${p.c}, <bdi>${about(p)}</bdi></small></span><em>${each(p)}<i>${per(p)}</i></em></button>`).join('') : talk ? '' : `<p>נעים להכיר, אני סול</p><p class="iam">סוכנת AI שמתכננת איתכם את הנסיעה. ספרו לי מתי, עם מי ובאיזה תקציב, ואמצא לכם לאן כדאי לנסוע.</p><p class="eg">לדוגמה</p>${TRY.map(x => `<button type="button" class="line" data-say="${x}">${x}</button>`).join('')}`;
  return !!menu.innerHTML;
};
const shut = () => { if (visit !== null && !talk) return; menu.hidden = true; field.setAttribute('aria-expanded', 'false'); };
const openMenu = () => { const any = suggest(); menu.hidden = !any; field.setAttribute('aria-expanded', any); };
const face = o('.dot.live video'); if (still) face.removeAttribute('loop'); else { face.muted = true; face.play().catch(() => {}); }
field.addEventListener('focus', () => { if (!still && face.readyState > 1) face.currentTime = 1.5; });   /* she smiles when you turn to her */
field.onfocus = field.onclick = openMenu; field.oninput = openMenu;
field.onkeydown = e => { if (e.key === 'Escape') { shut(); field.blur(); } };
o('.say').addEventListener('focusout', e => { if (!o('.say').contains(e.relatedTarget)) shut(); });
menu.onpointerdown = e => e.preventDefault();
menu.onclick = e => { const b = e.target.closest('button'); if (!b) return; shut(); if (b.dataset.say) { ask(b.dataset.say); return; } const p = PLACES[b.dataset.i]; if (p.pack) { field.value = ''; hush(); group = null; chips(); price(); land(p); } else direct(p, trip || { m: month }); };
o('.ask').onsubmit = e => {
  e.preventDefault(); const q = field.value.trim(); if (!q) { field.focus(); return; } shut();
  const one = talk ? [] : PLACES.filter(p => p.t === q); if (one.length && one[0].pack) { field.value = ''; group = null; chips(); land(one[0]); return; } ask(q);
};
o('.p-sol').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) { const p = PLACES[b.dataset.i]; if (p.e !== undefined) location.href = toDream(p.e); else if (p.pack) toast('באתר האמיתי: נפתח עמוד החבילה'); else toStay(p); return; } if (b.dataset.say) { ask(b.dataset.say); return; }
  const k = b.dataset.drop, name = b.textContent; if (k === 'm' && trip.dates) trip.n = 0; (DROP[k] || [k]).forEach(x => { trip[x] = x === 'm' ? null : 0; }); trip.seen = []; if (!bits().length) { out(); return; } settle(`בלי ״${name}״`);
};
O.addEventListener('click', e => { const b = e.target.closest('.cards button'); if (b) land(PLACES[b.dataset.i]); });
o('.out').onclick = () => { if (pick && group) { close(); panel(); flyTo(around(group.of), 1100, panel); } else out(); };
add.oninput = () => { touched = true; price(); };
const start = () => 200;

/* drag turns it, a tap on a light lands there, a tap on empty ground comes closer */
let grab = null;
world.addEventListener('pointerdown', e => { if (e.target.closest('.out,.far-in,.far-on') || pick) return; if (second(e)) return; grab = { x: e.clientX, y: e.clientY, lon: globe.view.lon, lat: globe.view.lat, far: 0, t: performance.now(), px: e.clientX, v: 0, on: e.target.closest('.pl') }; });
addEventListener('pointermove', e => {
  if (pinch(e) || !grab) return; const dx = e.clientX - grab.x, dy = e.clientY - grab.y, k = 57.3 / (globe.R * globe.view.zoom); grab.far = Math.max(grab.far, Math.hypot(dx, dy)); if (grab.far < 7) return; if (nest && tipped) show1(null);
  touched = true; glide = null; if (wait) wait.mine = true; world.classList.add('drag'); if (roam.on) { pan(e.clientX - grab.px, e.clientY - (grab.py ?? grab.y)); grab.w = .7 * (grab.w || 0) + .3 * (e.clientY - (grab.py ?? grab.y)) * k; grab.py = e.clientY; } else { globe.view.lon = grab.lon - dx * k; if (e.pointerType === 'mouse') globe.view.lat = Math.max(-50, Math.min(65, grab.lat + dy * k)); } grab.v = .7 * grab.v + .3 * (e.clientX - grab.px) * k; grab.px = e.clientX; grab.at = performance.now();
});
const release = e => {
  if (lift(e) || !grab) return; const g = grab; grab = null; if (g.at && performance.now() - g.at > 90) g.v = g.w = 0;      /* it stopped before letting go */
  world.classList.remove('drag'); if (e.type === 'pointercancel') { spin = -g.v; return; }
  if (g.far >= 7) { spin = -g.v; roam.dip = roam.on ? g.w || 0 : 0; return; }
  if (nest && tipped) { unshow(); return; }
  if (g.on) { const p = PLACES[g.on.dataset.i]; if (nest) show1(p); else if (roam.on) leave(() => land(p), p); else land(p); return; }
  const r = world.getBoundingClientRect(), x = (e.clientX - r.left - globe.cx) / globe.R, y = -(e.clientY - r.top - globe.cy) / globe.R; if (Math.hypot(x, y) > globe.disc / globe.R || !roam.on && winter() && globe.view.zoom > 3) return; if (nest) show1(null);
  const k = 57.3 / globe.view.zoom; touched = true; flyTo({ lon: globe.view.lon + x * k / Math.cos(globe.view.lat / 57.3), lat: Math.max(-50, Math.min(65, globe.view.lat + y * k)), zoom: Math.min(winter() && !nest ? 3.6 : MAXZ, globe.view.zoom * 1.9) }, 900, panel); if (winter()) o('.out').hidden = false; else enter();
};
addEventListener('pointerup', release); addEventListener('pointercancel', release);

/* --- exploring (Mor, after Polarsteps): two fingers, a tap or the button open the planet over the whole screen, where it grows under the fingers and turns every way.
   On the page itself one finger up or down still scrolls. A tap on a price closes it and lands there. The snow globe stays as it is --- */
const MAXZ = 5.5, MINZ = .8, roam = { on: false, k: 0, dip: 0, pts: new Map(), two: null, gap: null, low: 0 };
const clampZ = z => Math.max(MINZ, Math.min(MAXZ, z)), tilt = l => Math.max(-78, Math.min(78, l));
const pan = (dx, dy) => { const k = 57.3 / (globe.R * globe.view.zoom); globe.view.lat = tilt(globe.view.lat + dy * k); globe.view.lon -= dx * k / Math.max(.35, Math.cos(globe.view.lat / 57.3)); };
const zoomAt = (f, x, y) => {                           /* what is under the finger stays under it */
  const v = globe.view, to = clampZ(v.zoom * f), g = 1 - v.zoom / to, k = 57.3 / (globe.R * v.zoom) * g, dx = x - globe.cx, dy = y - globe.cy; if (Math.hypot(dx, dy) < globe.disc) { v.lat = tilt(v.lat - dy * k); v.lon += dx * k / Math.max(.35, Math.cos(v.lat / 57.3)); } v.zoom = to; glide = null; zoomed(); spin = roam.dip = 0; touched = true;
};
const stop_ = h => { document.documentElement.style.overflow = h ? 'hidden' : ''; };
const enter = () => {
  if (roam.on || pick || talk || winter()) return; if (!roam.gap) { roam.gap = document.createElement('div'); roam.gap.className = 'world'; roam.gap.style.visibility = 'hidden'; world.after(roam.gap); }
  world.classList.remove('rise'); roam.on = true; touched = true; spin = 0; woke = woke || performance.now(); if (wait) wait.mine = true; stop_(true); document.body.classList.add('is-far'); requestAnimationFrame(() => document.body.classList.add('is-far-on')); roam.then = null; fit();
};
const leave = (then, p) => {
  if (!roam.on) return; if (nest && FlySol.on) FlySol.close(true); if (nest && tipped) show1(null); roam.on = false; roam.pts.clear(); roam.two = null; grab = null; spin = roam.dip = 0; roam.then = then; document.body.classList.remove('is-far-on');
  if (nest) { flyTo({ lon: globe.view.lon, lat: REST.lat, zoom: 1 }, 440); } else if (p) flyTo({ lon: p.at[0], lat: p.at[1], zoom: 2.2 }, 450); else if (group) flyTo(goal(), 600, panel); else { base = rest(); flyTo(base, 700, () => { touched = false; woke = 0; y0 = scrollY; sway = performance.now(); panel(); }); }
};
const gone = () => { document.body.classList.remove('is-far'); roam.gap.remove(); roam.gap = null; stop_(false); if (nest) { nested(); return; } fit(); panel(); const t = roam.then; roam.then = null; if (t) t(); else o('.far-in').focus({ preventScroll: true }); };
const grow = now => {                                   /* from its place on the page to the middle of the screen, and back */
  const dt = Math.min(90, now - (roam.was || now)); roam.was = now; if (!roam.gap) return; const was_ = roam.k; roam.k = Math.max(0, Math.min(1, roam.k + (roam.on ? 1 : -1) * (still ? 1 : dt / 480)));
  const e = ease(roam.k), b = (nest || roam.gap).getBoundingClientRect(), r0 = nest ? b.width / 2 - 1 : Math.min(b.width / 2 - 6, b.height / 2 - 10), low = roam.low += ((nest ? dockH : 0) - roam.low) * (still || !was_ ? 1 : .14), side = roam.side = (roam.side || 0) + ((nest && herH && innerWidth > 1023 ? Math.min(230, W * .17) : 0) - (roam.side || 0)) * (still || !was_ ? 1 : .14), r1 = Math.min(W / 2 - 14, (HT - low) / 2 - (nest ? 56 : 100)), mix = (a, c) => a + (c - a) * e;
  globe.view.grow = e; globe.move(mix(r0, r1), mix(b.left + b.width / 2, W / 2 - side), mix(b.top + b.height / 2, (HT - low) / 2 + (nest ? 14 : 0))); if (nest && tipped) Object.assign(lens.style, { width: `${2 * globe.R}px`, height: `${2 * globe.R}px`, left: `${globe.cx - globe.R}px`, top: `${globe.cy - globe.R}px` });
  if (!roam.k && was_ && !roam.on) gone();
};
const gapOf = () => { const [a, b] = [...roam.pts.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
const second = e => { if (e.pointerType === 'mouse') return false; if (e.isPrimary) roam.pts.clear(); roam.pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (roam.pts.size !== 2 || winter() && !nest) return false; grab = null; world.classList.remove('drag'); enter(); roam.two = gapOf(); return true; };
const pinch = e => {
  const p = roam.pts.get(e.pointerId); if (p) { p.x = e.clientX; p.y = e.clientY; } if (!roam.two || !p || roam.pts.size < 2) return !!roam.two;
  const a = roam.two, b = gapOf(), r = world.getBoundingClientRect(); pan(b.x - a.x, b.y - a.y); zoomAt(b.d / a.d, b.x - r.left, b.y - r.top); roam.two = b; return true;
};
const lift = e => {                                     /* one finger up: the other goes on turning it */
  roam.pts.delete(e.pointerId); if (!roam.two) return false; roam.two = null; const [p] = roam.pts.values(); grab = p && roam.on ? { x: p.x, y: p.y, lon: globe.view.lon, lat: globe.view.lat, far: 99, t: 0, px: p.x, py: p.y, v: 0, on: null } : null; return true;
};
world.addEventListener('touchmove', e => { if (e.target.closest('.dock')) return; if (roam.gap || e.touches.length > 1 && !pick && !winter()) e.preventDefault(); }, { passive: false });
world.addEventListener('wheel', e => { if (e.target.closest('.dock') || pick || winter() && !nest || talk || !roam.on && !e.ctrlKey) return; e.preventDefault(); enter(); const r = world.getBoundingClientRect(); zoomAt(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * (e.ctrlKey ? .012 : .004)), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
let pinchS = 1; ['gesturestart', 'gesturechange'].forEach(t => world.addEventListener(t, e => { if (pick || winter() && !nest || talk) return; e.preventDefault(); if (roam.pts.size) return; if (t === 'gesturestart') { pinchS = 1; enter(); return; } const r = world.getBoundingClientRect(); zoomAt(e.scale / pinchS, e.clientX - r.left, e.clientY - r.top); pinchS = e.scale; }));      /* a trackpad in Safari */
o('.far-in').onclick = () => { enter(); o('.far-on [data-z=x]').focus({ preventScroll: true }); };
o('.far-on').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) { openSt(b.dataset.k); return; } if (b.dataset.i) { show1(PLACES[b.dataset.i]); return; } if (b.dataset.z === 'back') { unshow(); return; } if (b.dataset.z === 'x') { leave(); return; } if (b.dataset.z === 'roll') { roll(); return; } if (b.dataset.z === 'go') { const p = tipped; if (p.e !== undefined) location.href = toDream(p.e); else if (p.pack) toast('לא פעיל באב־הטיפוס'); else toStay(p); return; } roam.dip = 0; zoomed(); flyTo({ ...globe.view, zoom: clampZ(globe.view.zoom * (b.dataset.z === 'in' ? 1.7 : 1 / 1.7)) }, 450); };
addEventListener('keydown', e => { if (e.key === 'Escape' && roam.on && !searching.open && !FlySol.on) leave(); }); addEventListener('resize', () => { if (roam.gap) fit(); });
/* --- "no idea": the small planet in the destination field of the shelves. A tap and it grows out of the field over the whole screen, every place with its price.
   There: tap a place, or "surprise me" spins the planet and stops on one. Either way a card with the price and the way to its hotels.
   The search goes on from there, as on version B's globe (Mor, 17.12.2026): the card at the bottom holds where, when, who and the budget, opens the same search sheet, and the globe answers.
   Dates and people are the form's own (S), so they are there before and after. Closing sends it back into the field --- */
const NC = $('canvas', idea), tiny = makeGlobe(NC, 'photos/land.png', 'photos/earth.jpg'), RP = o('.roll'), TP = o('.tip'), DK = o('.dock'), PW = o('.p-world'), SET = o('.w-set'); let nest = null, tipped = null, been = new Set(), near = true, dockH = 0;
let herH = 0; const docked = () => { dockH = herH ? innerWidth > 1023 ? 24 : herH + 4 : DK.offsetHeight ? DK.offsetHeight + 16 : dockH; world.style.setProperty('--dock', dockH + 'px'); }; new ResizeObserver(docked).observe(DK);
const dock = () => {                                    /* one thing at a time under the row: the budget, the cities of a country, or the place */
  world.classList.toggle('seen', !!tipped); const set = !tipped && group; TP.hidden = !tipped; $('.w-sum', DK).hidden = !!(tipped || set); PW.hidden = false; SET.hidden = !set; drawRow();
  if (set) SET.innerHTML = order().map(p => `<button type="button" data-i="${PLACES.indexOf(p)}"><img src="${pic(p)}" alt="" style="object-position:${pos_(p) || ''}"><span><b>${p.t}</b><small>${each(p)} ללילה</small></span></button>`).join('');
  if (tipped) tipCard(tipped);
};
Object.assign(tiny.view, { lon: 20, lat: REST.lat, zoom: 1 });
/* a place, chosen by a tap on its price, in the search or by the spin: the planet turns to it and opens into its photo, as on version B (Mor, 17.12.2026). A tap on the photo, a drag or the button under it goes back to the planet */
const show1 = p => { if (p && FlySol.on) FlySol.close(true);
  const was_ = tipped; tipped = p; dock(); if (p !== was_ || !p) lens.classList.remove('on'); if (!p || !roam.on) return;
  naming(p); framing(p); flyTo({ lon: p.at[0], lat: p.at[1] - 4, zoom: 1 }, 800, () => { if (nest && tipped === p) lens.classList.add('on'); });
};
const unshow = () => { show1(null); flyTo(group ? goal() : { ...globe.view, zoom: 1 }, 700); };
const tipCard = p => {
  TP.innerHTML = `<p><small>החל מ־</small><strong>${each(p)}</strong><small>${per(p)}, ${p.pack ? p.d : about(p)}</small></p><button type="button" class="go" data-z="go">${p.pack ? 'לחבילה' : `למלונות ב${p.t}`}</button>${group ? '' : '<button type="button" class="more" data-z="roll">הפתיעו אותי</button>'}`;
};
const roll = () => {                                    /* once around and it slows down onto a place nobody has seen yet */
  let of = PLACES.filter(p => lit(p) && p.i && !been.has(p)); if (!of.length) { been.clear(); of = PLACES.filter(p => lit(p) && p.i && p !== tipped); }
  const p = of[Math.floor(Math.random() * of.length)], a = { ...globe.view }, d = ((p.at[0] - a.lon) % 360 + 360) % 360 + 360; been.add(p); show1(null); touched = true; spin = roam.dip = 0;
  if (still) { Object.assign(globe.view, { lon: p.at[0], lat: p.at[1] - 4, zoom: 1.6 }); show1(p); return; }
  RP.disabled = true; const on = () => { RP.disabled = false; };
  glide = { t0: performance.now(), ms: 2400, f: k => { const e = 1 - (1 - k) ** 3.2; globe.view.lon = a.lon + d * e; globe.view.lat = a.lat + (p.at[1] - 4 - a.lat) * e; globe.view.zoom = a.zoom + (1.6 - a.zoom) * e - Math.sin(Math.PI * k) * .25; }, then: () => { on(); if (nest && roam.on) show1(p); } };
  setTimeout(on, 2600);
};
/* what the world is for right now, on the globe itself (Mor, 17.12.2026: not a row under the form). Christmas until the end of December: a tap and it snows, only the market cities stay, and a tap again brings the whole world back. For someone who is into fashion it is Milan */
const NOW = o('.now1'), market = () => PLACES.filter(p => !p.pack && p.w.includes(XMAS));
const TREE = '<svg class="xm" viewBox="0 0 24 24" aria-hidden="true"><path fill="#FFD66B" d="M12 1.6l.9 1.9 2 .3-1.45 1.4.35 2L12 6.25 10.2 7.2l.35-2L9.1 3.8l2-.3z"/><path fill="#fff" d="M12 7.6 8 12.4h2.4L6.6 17h3L6 21h12l-3.6-4h3l-3.8-4.6H16z"/><rect x="11" y="21" width="2" height="2" rx=".5" fill="#FFD66B"/><circle cx="10.4" cy="15.2" r=".9" fill="#E0384F"/><circle cx="13.8" cy="18.4" r=".9" fill="#FFD66B"/><circle cx="13.2" cy="11.8" r=".8" fill="#FFD66B"/></svg>';
const now1 = () => { NOW.classList.toggle('xmas', !fan); if (!fan) { NOW.setAttribute('aria-label', 'שווקי כריסמס'); NOW.innerHTML = `${TREE}<span class="xm-t">שווקי כריסמס</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>`; return; } NOW.removeAttribute('aria-label'); const p = fan ? PLACES.find(x => x.t === 'מילאנו' && !x.pack) : PLACES.find(x => x.t === 'פראג'); NOW.innerHTML = `<img src="${!fan && p.xi || p.i}" alt="" style="object-position:${!fan && p.xp || p.p}">${fan ? 'מילאנו' : 'שווקי כריסמס'}<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>`; };
NOW.onclick = e => {
  e.stopPropagation(); if (!nest || !roam.on) return; if (fan) { show1(PLACES.find(x => x.t === 'מילאנו' && !x.pack)); return; }
  const on = !winter(); tipped = null; lens.classList.remove('on'); touched = true; group = on ? { q: XMAS, name: 'שווקי כריסמס', of: market() } : null; price(); panel(); flyTo(on ? goal() : { lon: globe.view.lon, lat: REST.lat, zoom: 1 }, 1100);
};
idea.onclick = () => {
  if (nest || roam.gap) return; if (FlySol.on) FlySol.close(true); nest = NC; $('.w-sum', DK).prepend(PW); close(); [month, trip] = chosen(); group = null; sides = null; glide = null; grab = null; born = -1e5; woke = performance.now(); onscreen = true; add.value = add.max;
  Object.assign(globe.view, { lon: tiny.view.lon, lat: tiny.view.lat, zoom: 1, look: +$('#sg').value }); document.body.classList.add('peek'); O.hidden = false; price(); panel(); show1(null); enter(); if (roam.on) roam.was = performance.now(); idea.classList.add('gone'); now1();
  flyTo({ lon: REST.lon, lat: REST.lat, zoom: 1 }, 1100, comeNear); o('.far-on [data-z=x]').focus({ preventScroll: true });
};
/* "לגלות חוויות" (Mor, 20.12.2026): the same button in the packages form. The globe opens on the experiences alone; a tap on one opens its card, and the card leads to the Dream Store */
{ const open_ = idea.onclick; idea.onclick = () => { const packs_ = tab === PACKS && O.hidden; open_(); if (!packs_ || !nest) return; group = { q: '@חוויות', name: 'חוויות', of: PLACES.filter(x => x.pack && x.e !== undefined) }; touched = true; price(); panel(); flyTo(goal(), still ? 10 : 1200); }; }
/* that the planet can be made bigger (Mor, 17.12.2026): a row under it says so, and until the person has done it once, the planet comes closer by itself on the way in, two fingers opening over it. A touch stops it */
const ZP = o('.far-on>span'), TW = o('.fing'); let hinting = null;
const unhint = () => { if (!hinting) return; hinting.forEach(a => a.cancel()); hinting = null; glide = null; };
const zoomed = () => { unhint(); if (nest && tipped) show1(null); if (nest) ZP.classList.add('did'); };
const comeNear = () => {
  if (still || !nest || !roam.on || tipped || group || searching.open || ZP.classList.contains('did')) return;
  const a = { ...globe.view }, ms = 2600, wave = k => k < .5 ? ease(k * 2) : 1 - ease(k * 2 - 1); TW.style.cssText = `left:${globe.cx}px;top:${globe.cy}px`; TW.style.display = matchMedia('(pointer:fine)').matches ? '' : 'block';
  hinting = [-1, 1].map((s, i) => TW.children[i].animate([[.0, 24, 0], [.12, 24, 1], [.5, 92, 1], [.62, 92, 0], [1, 92, 0]].map(([offset, r, opacity]) => ({ offset, opacity, transform: `translate(${s * r * .7}px,${-s * r * .7}px)`, easing: 'ease-in-out' })), { duration: ms }));
  glide = { t0: performance.now(), ms, f: k => { globe.view.zoom = a.zoom + .55 * wave(k); }, then: () => { hinting = null; } };
};
world.addEventListener('pointerdown', unhint, true);
const nested = () => { tiny.view.lon = globe.view.lon; nest = null; tipped = group = null; glide = null; month = trip = null; o('.p-sol').before(PW); O.hidden = true; document.body.classList.remove('peek'); idea.classList.remove('gone'); if (!tab || tab === PACKS) drawSearch(); tinyNow(0); idea.focus({ preventScroll: true }); };
const tinyFit = () => { const s = NC.clientWidth; if (s) tiny.size(s, s, s / 2 - 1, s / 2, s / 2); };
const tinyNow = step_ => { tiny.view.look = globe.view.look; tiny.view.lon += step_; tiny.draw(performance.now() / 1000); };
let tinyWas = 0; const tinyRun = now => { requestAnimationFrame(tinyRun); const dt = Math.min(60, now - tinyWas); tinyWas = now; if (nest || !near || !NC.clientWidth) return; if (NC.width !== Math.round(NC.clientWidth * Math.min(2, devicePixelRatio || 1))) tinyFit(); tinyNow(still ? 0 : dt * .012); };
new IntersectionObserver(es => { near = es[es.length - 1].isIntersecting; }).observe(idea); requestAnimationFrame(tinyRun);
/* countries by name, the big ones first and more as it comes closer. [name, lon, lat, the zoom it shows from] */
const NAMES = [['רוסיה', 95, 62, .9], ['סין', 103, 35, .9], ['ארצות הברית', -99, 39, .9], ['קנדה', -106, 57, .9], ['ברזיל', -52, -10, .9], ['אוסטרליה', 134, -25, .9], ['הודו', 79, 22, .9], ['קזחסטן', 67, 48, 1.3], ['מונגוליה', 103, 46.500, 1.5], ['ארגנטינה', -65, -35, 1.2], ['סעודיה', 45, 24, 1.3], ['איראן', 54, 32.500, 1.5], ['אלג׳יריה', 3, 28, 1.4], ['סודן', 30, 15.500, 1.6], ['קונגו', 23, -3, 1.6], ['מצרים', 29.500, 26.500, 1.6], ['לוב', 17, 27, 1.7], ['ניגריה', 8, 9.500, 1.8], ['אתיופיה', 39.500, 8.500, 1.8], ['דרום אפריקה', 24, -30, 1.4], ['מדגסקר', 46.700, -19.500, 1.8], ['קניה', 38, .5, 2.1], ['טנזניה', 34.700, -6.500, 2], ['נמיביה', 17, -22, 2], ['מרוקו', -6.500, 32, 1.9], ['תוניסיה', 9.400, 34, 2.8], ['מקסיקו', -102, 23.500, 1.4], ['פרו', -75, -10, 1.7], ['קולומביה', -73, 4, 1.8], ['צ׳ילה', -71, -30, 1.9], ['קובה', -79, 21.800, 2.4], ['גרינלנד', -41, 73, 1.1], ['איסלנד', -18.600, 64.900, 1.8], ['אירלנד', -8, 53.200, 2.6], ['אנגליה', -1.600, 52.700, 2.2], ['סקוטלנד', -4.300, 57, 3.2], ['צרפת', 2.500, 46.700, 1.9], ['ספרד', -3.700, 40, 1.8], ['פורטוגל', -8.100, 39.700, 2.7], ['גרמניה', 10.300, 51, 2], ['איטליה', 12.600, 42.900, 2.1], ['שווייץ', 8.200, 46.800, 3.6], ['אוסטריה', 14.300, 47.500, 3.2], ['הולנד', 5.500, 52.300, 3.8], ['בלגיה', 4.600, 50.600, 4.2], ['פולין', 19.300, 52, 2.1], ['צ׳כיה', 15.400, 49.800, 3.4], ['הונגריה', 19.300, 47.100, 3.2], ['רומניה', 25, 45.900, 2.6], ['בולגריה', 25.200, 42.700, 3.2], ['סרביה', 20.900, 44, 3.6], ['קרואטיה', 16, 45.500, 4], ['אלבניה', 20, 41, 4.2], ['יוון', 22, 39.500, 2.7], ['טורקיה', 34.500, 39, 1.8], ['קפריסין', 33.200, 35.050, 3.6], ['ישראל', 34.900, 31.200, 2.4], ['ירדן', 36.600, 30.900, 3.2], ['אוקראינה', 31.500, 49, 2], ['שוודיה', 15.500, 62, 1.9], ['נורווגיה', 9, 61.200, 2.1], ['פינלנד', 26, 63.500, 2.1], ['דנמרק', 9.300, 56.100, 3.4], ['גאורגיה', 43.600, 42.200, 3], ['ארמניה', 44.900, 40.300, 4], ['אזרבייג׳ן', 47.800, 40.400, 3.6], ['עיראק', 43.500, 33, 2.2], ['איחוד האמירויות', 54.300, 23.700, 2.8], ['עומאן', 57, 21, 2.6], ['תימן', 47.500, 15.600, 2.6], ['פקיסטן', 68.500, 29, 2], ['אפגניסטן', 66, 33.800, 2.3], ['אוזבקיסטן', 63.500, 41.700, 2.3], ['נפאל', 84, 28.300, 2.8], ['סרי לנקה', 80.700, 7.700, 2.4], ['מיאנמר', 96, 21.500, 2.2], ['תאילנד', 101.500, 15.800, 2], ['לאוס', 103.500, 18.800, 3.2], ['קמבודיה', 105, 12.700, 3], ['וייטנאם', 108, 14.500, 2.4], ['מלזיה', 102.300, 4, 2.6], ['אינדונזיה', 113.500, -1, 1.5], ['הפיליפינים', 122.500, 12.500, 1.9], ['טאיוואן', 121, 23.700, 2.8], ['דרום קוריאה', 127.900, 36.400, 2.6], ['יפן', 138, 36.800, 1.7], ['פפואה גינאה החדשה', 143.500, -6.500, 2.1], ['ניו זילנד', 171.500, -43.500, 1.6], ['המלדיביים', 73.300, 3.500, 2.6]].map(([t, lon, lat, z]) => ({ t, z, v: globe.vec(lon, lat) })).sort((a, b) => a.z - b.z);
const FACE = getComputedStyle(document.body).getPropertyValue('--pf') || 'sans-serif';
const nameLands = boxes => {
  if (!roam.k) return; const z = globe.view.zoom; ZP.children[0].ariaDisabled = z > MAXZ - .02; ZP.children[1].ariaDisabled = z < MINZ + .02; const taken = [...boxes]; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl'; ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,8,30,.75)'; ctx.shadowBlur = 5;
  NAMES.forEach(n_ => {
    if (z < n_.z * .95) return; const P = globe.project(n_.v); if (P.z < .3 || P.r > 1 || P.x < -40 || P.x > W + 40 || P.y < -10 || P.y > HT + 10) return; const px = Math.round(Math.min(19, 12.5 + 1.5 * (z - n_.z))), wd = n_.t.length * px * .56 + 8;
    if (taken.some(c => Math.abs(P.x - c[0]) < (wd + c[2]) / 2 && Math.abs(P.y - c[1]) < (c[3] || 46) / 2 + px * .7)) return; taken.push([P.x, P.y, wd, px * 1.4]);
    ctx.globalAlpha = roam.k * Math.min(1, (z / n_.z - .95) * 8) * Math.min(1, (P.z - .3) * 5) * .92; ctx.font = `600 ${px}px ${FACE}`; ctx.fillText(n_.t, P.x, P.y);
  });
  ctx.restore();
};

/* the frame: lights, names that don't overlap, and the way there */
let W = 0, HT = 0; const searching = $('.st');      /* the globe rests under the open search */
const fit = () => {
  W = world.clientWidth; HT = world.clientHeight; if (!W) return; const r = Math.min(W / 2 - 6, HT / 2 - 10); if (!roam.gap) { globe.view.grow = 0; roam.k = 0; }
  globe.size(W, HT, r, W / 2, HT / 2); const d = Math.min(2, devicePixelRatio || 1); air.width = W * d; air.height = HT * d; ctx.setTransform(d, 0, 0, d, 0, 0); snow.width = W * d; snow.height = HT * d; sx.setTransform(d, 0, 0, d, 0, 0);
  lens.style.cssText = `width:${2 * r}px;height:${2 * r}px;left:${W / 2 - r}px;top:${HT / 2 - r}px`; PLACES.forEach(p => { p.w0 = 0; });
};
const PLANE = new Path2D('M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0v5l-8 5v2l8-2.5V19l-2 1.5V22l3.500-1 3.500 1v-1.500L13 19v-6z');
const flight = now => {                                 /* it slows as it gets near and lands only when the last price does */
  const w = wait; if (!w || w.g !== group || pick) return; const m = group.of.reduce((s, p) => s.map((x, i) => x + p.v[i]), [0, 0, 0]), L = Math.hypot(...m), a = HOME, b = m.map(x => x / L);
  const om = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), s = Math.sin(om) || 1, t = now - w.t0, cruise = x => .9 * (1 - Math.exp(-Math.max(0, x) / 4200)), k = still ? .55 : w.end ? cruise(w.end - w.t0) + (1 - cruise(w.end - w.t0)) * Math.min(1, (now - w.end) / 600) : cruise(t);
  const at = u => { const q = Math.sin((1 - u) * om) / s, r = Math.sin(u * om) / s; return globe.project([0, 1, 2].map(i => a[i] * q + b[i] * r), 1 + Math.sin(Math.PI * u) * Math.max(.05, om * .14)); };
  const draw = (from, to) => { let on = false; ctx.beginPath(); for (let i = 0; i <= 50; i++) { const P = at(from + (to - from) * i / 50); if (P.z < -.05) { on = false; continue; } on ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); on = true; } ctx.stroke(); };
  ctx.save(); ctx.globalAlpha = w.end ? Math.max(0, 1 - (now - w.end) / 700) : Math.min(1, t / 400); ctx.strokeStyle = '#fff'; ctx.lineCap = 'round';
  ctx.save(); ctx.beginPath(); ctx.arc(globe.cx, globe.cy, globe.disc, 0, 7); ctx.clip(); ctx.lineWidth = 2; ctx.setLineDash([1, 8]); draw(k, 1); ctx.setLineDash([]); ctx.lineWidth = 3; draw(0, k); ctx.restore();
  const H = at(0); if (H.z > 0 && Math.hypot(H.x - globe.cx, H.y - globe.cy) < globe.disc) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(H.x, H.y, 4.5, 0, 7); ctx.fill(); }
  const P = at(k), Q = at(Math.min(1, k + .02)), R = at(Math.max(0, k - .02)); if (P.z > -.05) { ctx.translate(P.x, P.y); ctx.rotate(Math.atan2(Q.y - R.y, Q.x - R.x) + Math.PI / 2); ctx.shadowColor = 'rgba(40,16,110,.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; ctx.scale(1.5, 1.5); ctx.translate(-11.5, -12); ctx.fillStyle = '#fff'; ctx.fill(PLANE); }
  ctx.restore();
};
const path = () => {
  ctx.clearRect(0, 0, W, HT); flight(performance.now()); if (!pick || lens.classList.contains('on') && pick.i) return;
  const a = HOME, b = pick.v, om = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), k = glide ? Math.min(1, (performance.now() - glide.t0) / glide.ms) : 1, S = 60; let last = null;
  ctx.save(); ctx.beginPath(); ctx.arc(globe.cx, globe.cy, globe.R, 0, 7); ctx.clip(); ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.strokeStyle = '#fff'; ctx.beginPath();
  for (let i = 0; i <= S * ease(k); i++) { const t = i / S, s = Math.sin(om), q = Math.sin((1 - t) * om) / s, r = Math.sin(t * om) / s, P = globe.project([0, 1, 2].map(j => a[j] * q + b[j] * r), 1 + Math.sin(Math.PI * t) * om * .12); if (P.z < 0) { last = null; continue; } last ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); last = P; }
  ctx.stroke(); if (last && k < 1) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(last.x, last.y, 6, 0, 7); ctx.fill(); } ctx.restore();
};
/* Christmas: snow inside the glass, a drift with firs at the bottom, and a string of lights from market to market.
   A fresh search, a drag or a flight shakes it. */
const snow = o('.snow'), sx = snow.getContext('2d'); let tick = 0, cold = 0, gust = 0, lon0 = 0;
const FLAKES = Array.from({ length: 150 }, (_, i) => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, vx: 0, vy: 0, s: .5 + (i % 5) / 4, a: Math.random() * 7 }));
const BULBS = ['#FFD36B', '#FF5A5F', '#FFD36B', '#4FD08A'];
const fir = (x, y, h) => {
  sx.fillStyle = '#1F6B57'; for (let i = 0; i < 3; i++) { const t = y - h * (.28 + i * .24), b = y - h * (.08 + i * .24), w = h * (.36 - i * .085); sx.beginPath(); sx.moveTo(x, t - h * .22); sx.lineTo(x + w, b); sx.lineTo(x - w, b); sx.fill(); }
  sx.fillStyle = '#FFD36B'; sx.beginPath(); sx.arc(x, y - h * .99, h * .055, 0, 7); sx.fill();
};
const bulb = (c, x, y, r, i, now) => { const k = still ? 1 : .62 + .38 * Math.sin(now / 420 + i * 2.1); c.globalAlpha = k * .42 * cold; c.fillStyle = BULBS[i % 4]; c.beginPath(); c.arc(x, y, r * 2.7, 0, 7); c.fill(); c.globalAlpha = cold; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const lightsOn = now => {                              /* on the layer under the names */
  if (cold < .02 || pick || !group) return; const P = [...group.of].sort((a, b) => a.at[0] - b.at[0]).map(p => globe.project(p.v)); let i = 0;
  ctx.save(); ctx.beginPath(); ctx.arc(globe.cx, globe.cy, globe.R, 0, 7); ctx.clip();
  const A = { x: globe.cx - globe.R, y: globe.cy - globe.R * .5 }, B = { x: globe.cx + globe.R, y: globe.cy - globe.R * .42 };
  [A, ...P].forEach((a, n) => {
    const b = P[n] || B, len = Math.hypot(b.x - a.x, b.y - a.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + len * .3, m = Math.max(2, Math.round(len / 17));
    ctx.globalAlpha = .55 * cold; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx, my, b.x, b.y); ctx.stroke();
    for (let k = 1; k < m; k++) { const t = k / m, u = 1 - t; bulb(ctx, u * u * a.x + 2 * u * t * mx + t * t * b.x, u * u * a.y + 2 * u * t * my + t * t * b.y + 3, 3.6, i++, now); }
  });
  ctx.restore();
};
const snowfall = now => {
  const on = winter(); if (on && cold < .02) gust = 1; cold += ((on ? 1 : 0) - cold) * (still ? 1 : .045); globe.view.cold = cold;
  sx.clearRect(0, 0, W, HT); if (cold < .02) { cold = on ? cold : 0; lon0 = globe.view.lon; return; }
  const turn = Math.max(-3, Math.min(3, globe.view.lon - lon0)); lon0 = globe.view.lon; gust = Math.max(gust * .985, Math.min(1, Math.abs(turn) * .5));
  const { R, cx, cy } = nest ? { R: Math.hypot(W, HT) / 2, cx: W / 2, cy: HT / 2 } : globe; sx.save(); sx.beginPath(); sx.arc(cx, cy, R - 1, 0, 7); sx.clip(); sx.globalAlpha = cold;      /* on the whole screen it snows everywhere, with no ground */
  const floor = x => .79 + .035 * Math.sin(x * 4.2 + .6) + .02 * Math.sin(x * 9), drift = (dy, c) => { sx.fillStyle = c; sx.beginPath(); sx.moveTo(cx - R, cy + R); for (let x = -1; x <= 1.001; x += .05) sx.lineTo(cx + x * R, cy + (floor(x + dy) + dy + (1 - cold) * .3) * R); sx.lineTo(cx + R, cy + R); sx.fill(); };
  const low = (1 - cold) * .3; if (!nest) { drift(-.045, '#C9D6FF'); fir(cx - R * .5, cy + R * (.8 + low), R * .25); fir(cx - R * .37, cy + R * (.83 + low), R * .17); fir(cx + R * .48, cy + R * (.8 + low), R * .21); drift(0, '#fff'); }
  sx.fillStyle = '#fff';
  FLAKES.forEach(f => {
    if (!still) {
      f.vx += (-turn * .0016 + (-f.y * .0011 + Math.sin(now / 700 + f.a) * .0009) * gust + Math.sin(now / 1500 + f.a) * .00005); f.vy += f.x * .0011 * gust + (Math.cos(now / 600 + f.a * 2) * .0009) * gust + (.0022 * (.5 + f.s) * (1 - gust * .7) - f.vy) * .04;
      f.vx *= .965; f.x += f.vx; f.y += f.vy; const r = Math.hypot(f.x, f.y);
      if (f.y > floor(f.x)) { if (gust > .25) f.vy = -.02 * gust; else { f.y = -Math.sqrt(Math.max(0, 1 - f.x * f.x)); f.x = Math.random() * 1.7 - .85; f.vx = f.vy = 0; } } else if (r > 1.02) { f.x *= .98 / r; f.y *= .98 / r; f.vx *= -.4; }
    }
    sx.globalAlpha = cold * (.55 + .1 * f.s * 3); sx.beginPath(); sx.arc(cx + f.x * R, cy + f.y * R, .8 + f.s * 1.5, 0, 7); sx.fill();
  });
  sx.restore();
};
/* a group's names get their sides once, for the view the camera ends in: worked out on the way there, a name jumped from side to side with every price that landed */
let sides = null;
const spotsOf = (p, P) => { const wd = p.w0, x = Math.max(wd / 2 + 4, Math.min(W - wd / 2 - 4, P.x)); return [[x, P.y - 32], [x, P.y + 32], [P.x - wd / 2 - 14, P.y], [P.x + wd / 2 + 14, P.y], ...(group ? [[x, P.y + 80], [x, P.y - 80]] : calm && !woke ? [1, -1].flatMap(s => { const u = Math.max(wd / 2 + 4, Math.min(W - wd / 2 - 4, P.x + s * (wd / 2 - 22))); return [[u, P.y + 32], [u, P.y - 32]]; }) : [])]; };      /* on a short phone the first three still find room: a name may lean to one side of its light */
const fits_ = (wd, boxes, gap = 4) => ([x, y]) => x - wd / 2 > 2 && x + wd / 2 < W - 2 && y > 22 && y < HT - (nest ? dockH + 30 : 36) && !boxes.some(c => Math.abs(x - c[0]) < (wd + c[2]) / 2 + gap && Math.abs(y - c[1]) < 46 + gap);
const plan = rank => {
  if (!group || pick) { sides = null; return; }
  const key = [W, HT, !!talk, ...group.of.map(p => p.t + p.w0)].join(); if (sides && sides.g === group && sides.key === key) return;
  const v = { ...globe.view }, boxes = []; Object.assign(globe.view, goal()); sides = { g: group, key, at: new Map() };
  const line = [...group.of].sort((a, b) => rank(a) - rank(b)), all = line.map(p => spotsOf(p, globe.project(p.v))), now_ = []; let best = null, left = 20000;      /* as many names as fit, the cheapest first */
  const tryAt = (i, n_, cost_) => {
    if (left-- < 0 || best && n_ + line.length - i < best.n) return; if (i === line.length) { if (!best || n_ > best.n || cost_ < best.cost) best = { n: n_, cost: cost_, s: [...now_] }; return; }
    const free = fits_(line[i].w0, boxes); all[i].forEach((xy, s) => { if (!free(xy)) return; boxes.push([...xy, line[i].w0]); now_[i] = s; tryAt(i + 1, n_ + 1, cost_ + s); boxes.pop(); }); now_[i] = -1; tryAt(i + 1, n_, cost_ + 9 * (line.length - i));
  };
  tryAt(0, 0, 0); line.forEach((p, i) => sides.at.set(p, best ? best.s[i] : -1));
  Object.assign(globe.view, v);
};
const frame = now => {
  requestAnimationFrame(frame); if (O.hidden || !onscreen || !W || searching.open) return;
  if (glide) { const g = glide, k = Math.min(1, (now - g.t0) / g.ms); g.f(Math.max(0, k)); if (k === 1) { glide = null; g.then && g.then(); } }
  else if (Math.abs(spin) > .01 || Math.abs(roam.dip) > .01) { globe.view.lon += spin; spin *= .94; if (roam.on) globe.view.lat = tilt(globe.view.lat + roam.dip); roam.dip *= .94; }
  else if (!touched && !still) globe.view.lon = base.lon + Math.sin((now - (sway || born)) / 4200) * 9;
  grow(now);
  if (!woke && (touched || Math.abs(scrollY - y0) > 24)) woke = now;
  O.classList.toggle('asleep', calm && !woke);
  PLACES.forEach((p, i) => {
    p.out = out_(p, i, now); const want = pick ? (p === pick ? 1 : 0) : group ? (group.of.includes(p) && came(p) ? 1 : 0) : lit(p) && p.out ? 1 : 0, held = now - born < 1500 + bill(p).due * .4 && !touched; p.g += ((held ? 0 : want) - p.g) * (still ? 1 : .07); globe.lights.set([...p.v, p.g], i * 4);
  });
  snowfall(now); globe.draw(now / 1000); path(); lightsOn(now);
  tick++; const boxes = nest ? [[W - 40, 44, 56], [W / 2, HT - dockH - 40, 110]] : roam.gap ? [[W / 2, HT - 46, group ? 0 : 170], [W - 40, 44, 56], [40, HT - 46, 56], [40, HT - 100, 56]] : group || pick ? [] : [...calm && folded ? [] : [[o('.lot').offsetLeft + 78, HT - 44, 156]], ...calm && !woke ? [] : [[o('.far-in').offsetLeft + 22, HT - 42, 44]]],      /* the count and the button keep their places free, once they show */
    rank = p => talk && group ? (group.of.includes(p) ? -p.at[1] : 1e5) : (group && group.of.includes(p) ? 0 : 1e5) + (p.el.classList.contains('lit') ? 0 : 1e4) + bill(p).due - (p.on && !group ? 260 : 0) - (p === tipped ? 1e6 : 0);
  PLACES.forEach(p => { if (!p.w0 || tick % 20 === 0) p.w0 = $('.tag', p.el).offsetWidth; }); plan(rank);
  let names = 0; const most = nest && !group ? globe.view.zoom < 1.3 ? 5 : globe.view.zoom < 1.9 ? 8 : 99 : 99;      /* on the whole screen: five names, and more as it comes closer (Mor, 17.12.2026) */
  [...PLACES].sort((a, b) => rank(a) - rank(b)).forEach(p => {
    const P = globe.project(p.v), el = p.el, seen = P.z > .12 && P.r < (p.on ? .997 : .97) && !pick && !(nest && tipped) && (!roam.k || P.x > 0 && P.x < W && P.y > 0 && P.y < HT) && (group ? group.of.includes(p) && came(p) : fits(p) && p.out); el.classList.toggle('off', !seen); if (!seen) { p.on = false; return; }
    const hot = lit(p) || group; ctx.globalAlpha = hot ? 1 : .7; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(P.x, P.y, hot ? 5 : 4, 0, 7); ctx.fill(); if (hot) { ctx.globalAlpha = .28; ctx.beginPath(); ctx.arc(P.x, P.y, 9.5, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    const wd = p.w0, spots = spotsOf(p, P), free = fits_(wd, boxes), was_ = p.on;      /* a name sits above its light, or below, or beside it: whichever is free */
    let s = !hot ? -1 : sides ? (sides.at.get(p) >= 0 && !(p.cut === sides && (glide || wait)) && (was_ ? fits_(wd, boxes, -8) : free)(spots[sides.at.get(p)]) ? sides.at.get(p) : -1) : was_ && spots[p.spot] && fits_(wd, boxes, -4)(spots[p.spot]) ? p.spot : spots.findIndex(free);
    if (sides && was_ && s < 0) p.cut = sides;      /* no room on the way: it comes back once every price is in and the camera rests */
    if (names >= most) s = -1; p.on = s >= 0; if (p.on) {
      names++;
      const [x, y] = spots[s], k = was_ && !still ? .16 : 1; p.spot = s; boxes.push([x, y, wd]);      /* a name that has to change sides slides there */
      p.ox = k === 1 ? x - P.x : p.ox + (x - P.x - p.ox) * k; p.oy = k === 1 ? y - P.y : p.oy + (y - P.y - p.oy) * k; el.style.setProperty('--x', p.ox.toFixed(1) + 'px'); el.style.setProperty('--y', p.oy.toFixed(1) + 'px');
    }
    el.classList.toggle('mini', !p.on); el.style.transform = `translate(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px)`;
  });
  nameLands(boxes);
};
new IntersectionObserver(es => { onscreen = es[0].isIntersecting; }, { rootMargin: '80px' }).observe(world);
requestAnimationFrame(frame);
const drawWorld = () => { hi = hc = 0;
  close(); wipe_(); hush(); group = null; touched = false; woke = 0; folded = calm; O.classList.toggle('asleep', calm); base = REST; sway = 0; y0 = 0; spin = 0; glide = null; Object.assign(globe.view, REST); add.value = spot_(start());
  o('.ask input').value = ''; chips(); fit(); price(); panel(); born = performance.now(); world.classList.remove('rise'); void world.offsetWidth; world.classList.add('rise');
};

/* --- "the house went crazy": the week's one subsidised deal, changed every Monday. The same price shows on the globe --- */
const HOT = PLACES.find(p => p.deal), mad = $('.crazy');
/* points where the decision is (Mor, 18.12.2026, option B): the tier is a ring on the avatar, and the balance is inside each price, not a block over the search. The pill stays in the presenter's bar */
let ptsWay = (() => { try { return sessionStorage.getItem('flyall-pts') || 'av'; } catch { return 'av'; } })();
const afterPts = p => { if (!BALANCE || ptsWay !== 'av') return ''; const s = bill(p), left = s.net - worth(p); return left <= 0 ? 'מכוסה בנקודות שלך' : `${ils(Math.ceil(left / span(p)))} אחרי הנקודות שלך`; };      /* the whole stay, for the people on the price, spread back over a person and a night */
const ringAv = () => { const me = RANKS[rankAt()], on = ptsWay === 'av' && who !== 'guest'; $$('.av,.fa-dh__avatar').forEach(a => { const mob = a.classList.contains('av'), base_ = mob ? 'החשבון שלי והתפריט' : 'האזור שלי'; a.classList.toggle('tier-av', on); if (on) a.dataset.t = me.k; else delete a.dataset.t; const m = $('.av-mark', a); if (m) m.remove(); if (on) a.insertAdjacentHTML('beforeend', `<i class="av-mark" aria-hidden="true">${ETCH(me.k)}</i>`); a.setAttribute('aria-label', on ? `${base_}, מעמד ${me.t}` : base_); }); document.body.classList.toggle('pts-av', ptsWay === 'av'); $$('.fa-points,.fa-dh__points').forEach(x => { x.classList.toggle('pts-go', on); x.classList.toggle('tier-av', on); if (on) x.dataset.t = me.k; else delete x.dataset.t; const c_ = $('.pts-coin', x); if (c_) c_.remove(); if (on) x.insertAdjacentHTML('afterbegin', `<i class="pts-coin" aria-hidden="true">${ETCH(me.k)}</i>`); if (on && !$('.pts-chev', x)) x.insertAdjacentHTML('beforeend', '<svg class="pts-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>'); if (on) x.setAttribute('aria-label', `מעמד ${me.t}, ${n(BALANCE)} נקודות. לכל המעמדות`); else x.removeAttribute('aria-label'); }); };
const inPts = v => BALANCE ? `או ${n(Math.ceil(Math.round(v) / (thu ? NIGHT : 1)))} נק׳` : '';      /* whoever has points sees every price in points too (Mor, 17.12.2026) */
const drawHot = () => {
  const m = month; month = null; const s = bill(HOT); month = m;
  $('.dates', mad).textContent = `${MON[HOT.m][0]} עד ${MON[HOT.m][0] + HOT.k} ב${MON[HOT.m][1]}`;
  $('s', mad).textContent = ils(s.full / 2 / HOT.k); $('.cost strong', mad).textContent = ils(s.net / 2 / HOT.k);
  const w = $('.in-pts', mad), k = ptsWay === 'av' ? (() => { const m_ = month; month = null; const t_ = afterPts(HOT); month = m_; return t_; })() : inPts(s.net / 2 / HOT.k); w.hidden = !k; w.textContent = k;
};
const tillMonday = () => {
  const a = new Date(), b = new Date(a); b.setHours(0, 0, 0, 0); b.setDate(b.getDate() + ((8 - b.getDay()) % 7 || 7));
  const s = Math.max(0, Math.floor((b - a) / 1000)), d = Math.floor(s / 86400), two = x => String(x).padStart(2, '0');
  $('[role=timer]', mad).innerHTML = `${d ? (d === 1 ? 'יום ו־' : `${d} ימים ו־`) : ''}<bdi dir="ltr">${two(Math.floor(s / 3600) % 24)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}</bdi>`;
};
tillMonday(); setInterval(tillMonday, 1000);

/* --- Sol's stories: she in a place, then the place and its price (Anat's idea). Her clips are cut from the live site's film; nothing here puts her
   somewhere the film does not. On the page one big picture goes from place to place, silent, until someone picks a name or stops it; inside, a tap goes on, a hold stops --- */
const TALES = [                                        /* a clip name is Sol there; [from, to] is a slow pan over the place's own photo */
  { at: 'בנגקוק', s: 'אוכל רחוב ומקדשים מוארים', f: [['food', 'ארוחת ערב? ישר מהדוכן.'], [[34, 62], 'ובערב, המקדשים נדלקים.']] },
  { at: 'סנטוריני', s: 'בתים לבנים ושקיעה מעל הים', f: [['alley', 'בתים לבנים, סמטאות, ואפס תוכניות.'], ['boat', 'יוצאים לשיט.'], ['sunset', 'ואז מגיעה השקיעה.']] },
  { at: 'אתונה', s: 'האקרופוליס, סמטאות ואוכל יווני', f: [[[80, 68], 'האקרופוליס, מעל כל העיר.'], [[68, 92], 'ולמטה מחכה ארוחה יוונית ארוכה.']] },
  { at: 'זנזיבר', s: 'חול לבן וים חם', f: [[[20, 46], 'חול לבן, ואף אחד לא ממהר.'], [[88, 62], 'והים חם גם בפברואר.']] },
  { at: 'רומא', s: 'הקולוסיאום, פסטה וגלידה', f: [[[18, 44], 'הקולוסיאום, כשהאורות נדלקים.'], [[86, 58], 'ואחרי זה פסטה. וגלידה.']] },
  { at: 'טביליסי', s: 'עיר עתיקה ואוכל מצוין', f: [[[30, 56], 'עיר עתיקה, ונהר באמצע.'], [[86, 64], 'ושולחן מלא באוכל.']] },
];
const tale = $('.tale'), tBox = $('.t-box', tale), dRow = $('.d-row'); let tk = 0, fk = 0, held = false, run = 0, left_ = 0, raf_ = 0;
const spot = s => PLACES.find(p => p.t === s.at), from = p => `<small class="nb">החל מ־</small>${each(p)} <small>${per(p)}</small>`;
const drawTales = () => {
  $('.fash-row').innerHTML = PLACES.filter(p => p.fash).map(p => `<button type="button" class="fz" data-demo><img src="${p.i}" alt="" loading="lazy" style="object-position:${p.p}"><span><b>${p.t}</b><small>${p.c}, ${p.d}</small><em>${each(p)} ${per(p)}</em></span></button>`).join('');
  dRow.innerHTML = TALES.map((s, i) => { const p = spot(s), v = typeof s.f[0][0] === 'string' && s.f[0][0];
    return `<button type="button" class="d-card" data-i="${i}" aria-haspopup="dialog">${v ? `<video muted playsinline preload="none" poster="sol/story/${v}.jpg" data-src="sol/story/${v}.mp4"></video>` : `<img src="${p.i}" alt="" loading="lazy" style="object-position:${p.p}">`}<span class="d-say"><b>${s.at}</b><span>${s.s}</span><span class="d-cost">${from(p)}</span>${split && afterPts(p) ? `<span class="d-pts">${afterPts(p)}</span>` : ''}</span><i class="d-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></i></button>`; }).join('');
  eye_.disconnect(); seen_.clear(); $$('video', dRow).forEach(v => eye_.observe(v));
};
const seen_ = new Set(), eye_ = new IntersectionObserver(es => { es.forEach(e => seen_[e.isIntersecting ? 'add' : 'delete'](e.target)); rollT(); }, { threshold: .5 });
const rollT = () => $$('video', dRow).forEach(v => { if (seen_.has(v) && !still && !tale.open) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); });   /* a card moves only while it is in view */
const turn = (t, f, side = 1) => {
  if (t < 0) { t = 0; f = 0; } if (t >= TALES.length) { tale.close(); return; }
  const moved = t !== tk || !$('.t-media', tale).children.length; tk = t; const s = TALES[t], p = spot(s), fs = s.f; fk = f < 0 ? fs.length - 1 : f; const [m, say] = fs[fk], clip = typeof m === 'string', by = clip ? null : CREDITS.find(x => x[0] === p.t);
  if (moved) { $('.t-head b', tale).textContent = p.t; $('.t-head small', tale).textContent = p.c; $('.t-cost', tale).innerHTML = from(p); $('.t-stay', tale).textContent = `למלונות ב${p.t}`; }
  $('.t-bars', tale).innerHTML = fs.map((_, i) => `<i><b style="transform:scaleX(${i < fk ? 1 : 0})"></b></i>`).join('');
  left_ = 4600; run = 0;
  $('.t-media', tale).innerHTML = clip ? `<video muted playsinline ${still ? '' : 'autoplay'} poster="sol/story/${m}.jpg" src="sol/story/${m}.mp4"></video>` : `<img src="${p.i}" alt="" class="pan_" style="--a:${m[0]}%;--b:${m[1]}%">`;
  $('.t-say', tale).innerHTML = `<h3>${say}</h3>`; $('.t-foot cite', tale).innerHTML = clip ? 'הסרטון נוצר ב־AI' : by ? `צילום: <bdi>${by[1]}, ${by[2]}</bdi>` : '';
  if (moved && !still) { tBox.classList.remove('in-a', 'in-z'); void tBox.offsetWidth; tBox.classList.add(side > 0 ? 'in-z' : 'in-a'); }
  hold_(false);
  const nx = fs[fk + 1]; if (nx && typeof nx[0] === 'string') { const v = document.createElement('video'); v.preload = 'auto'; v.src = `sol/story/${nx[0]}.mp4`; }
};
const hop = d => { const n_ = TALES[tk].f.length; if (fk + d >= 0 && fk + d < n_) turn(tk, fk + d); else if (d > 0) turn(tk + 1, 0, 1); else if (tk) turn(tk - 1, -1, -1); else turn(0, 0); };
const hold_ = on => { held = on; tale.classList.toggle('held', on); $('.t-hold', tale).setAttribute('aria-label', on ? 'הפעלה' : 'השהיה'); const v = $('.t-media video', tale); if (v) on || still ? v.pause() : v.play().catch(() => {}); };
let was = 0; const clock = now => { if (!tale.open) return; raf_ = requestAnimationFrame(clock); const dt = Math.min(80, now - was); was = now; if (held || still) return; run += dt; const b = $$('.t-bars b', tale)[fk]; if (b) b.style.transform = `scaleX(${Math.min(1, run / left_)})`; if (run >= left_) hop(1); };
const openTale = (i, card) => {
  const go = () => { tale.showModal(); turn(i, 0); tBox.classList.remove('in-a', 'in-z'); rollT(); was = performance.now(); cancelAnimationFrame(raf_); raf_ = requestAnimationFrame(clock); $('.t-hold', tale).focus({ preventScroll: true }); };
  if (still || !document.startViewTransition) { go(); return; }
  card.style.viewTransitionName = 'tale'; const v = document.startViewTransition(() => { card.style.viewTransitionName = ''; tBox.style.viewTransitionName = 'tale'; go(); }); v.finished.finally(() => { tBox.style.viewTransitionName = ''; });   /* the card itself grows into the story */
};
dRow.onclick = e => { const b = e.target.closest('.d-card'); if (b) openTale(+b.dataset.i, b); };
tale.onclose = () => { $('.t-media', tale).innerHTML = ''; rollT(); if (tale.gone) { tale.gone = false; return; } const b = dRow.children[tk]; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
tale.onclick = e => {
  if (e.target === tale || e.target.closest('.t-x')) { tale.close(); return; } if (e.target.closest('.t-hold')) { hold_(!held); return; }
  if (e.target.closest('.t-fly')) { toFly(TALES[tk].at); return; }
  if (e.target.closest('.t-stay')) { const p = spot(TALES[tk]); tale.gone = true; tale.close(); toStay(p); return; }     /* straight to the hotels page, with the place already filled in */
  const t = e.target.closest('.t-hit'); if (t && !tale.drag) hop(t.classList.contains('z') ? 1 : -1);
};
tale.onkeydown = e => { if (e.key === 'ArrowLeft') hop(1); else if (e.key === 'ArrowRight') hop(-1); };
let hd = null;                                          /* hold to stop, swipe sideways for the next story, down to leave */
tBox.addEventListener('pointerdown', e => { if (!e.target.closest('.t-hit')) return; tale.drag = false; hd = { x: e.clientX, y: e.clientY, was: held, t: setTimeout(() => { tale.drag = true; hold_(true); }, 260) }; });
addEventListener('pointerup', e => { if (!hd) return; const g = hd, dx = e.clientX - g.x, dy = e.clientY - g.y; hd = null; clearTimeout(g.t); if (!tale.open) return; const far = Math.hypot(dx, dy) > 50; if (tale.drag) hold_(g.was); if (far) { tale.drag = true; if (dy > 80 && dy > Math.abs(dx)) tale.close(); else if (Math.abs(dx) > 50) dx > 0 ? turn(tk + 1, 0, 1) : turn(tk - 1, 0, -1); } setTimeout(() => { tale.drag = false; }, 0); });
addEventListener('pointercancel', () => { if (hd) { clearTimeout(hd.t); if (tale.drag) hold_(hd.was); hd = null; } });

/* --- a flight to a place Air Haifa flies to: FlyAll's own search is the main button, their flight is offered under it. Nobody is asked when there are no points to use --- */
const HFA = ['אתונה', 'לרנקה', 'פאפוס', 'סלוניקי', 'סופיה', 'אילת'];   /* on airhaifa.com, 15.12.2026. Crete, Mykonos and Karpathos are summer only */
const hfa = $('.hfa'), toFly = to => {
  if (!HFA.includes(to) || who === 'new') { tale.close(); go('flights'); return; }
  if (tale.open) hold_(true); const guest = who === 'guest';
  $('h2', hfa).innerHTML = `טסים <b>ל${to}</b>`;
  $('.hfa-p', hfa).innerHTML = guest ? 'יש לך כרטיס FlyAll? הנקודות שלך הופכות לקרדיט לטיסות של אייר חיפה.' : `יש לך <b>${n(BALANCE)} נקודות</b>. הן שוות ${ils(BALANCE)} לטיסה של אייר חיפה.`;
  $('.hfa-go', hfa).textContent = guest ? 'לראות כמה נקודות יש לי' : 'לטוס עם אייר חיפה';
  hfa.showModal(); hfa.scrollTop = 0;
};
o('.p-place .fly2').onclick = () => toFly(pick.t);
o('.p-place .take').onclick = e => { if (pick.e !== undefined) { e.stopPropagation(); location.href = toDream(pick.e); return; } if (pick.pack) return; e.stopPropagation(); toStay(pick); };
hfa.onclose = () => { if (tale.open) hold_(false); };
hfa.onclick = e => { if (e.target === hfa || e.target.closest('.c-x,.hfa-go')) hfa.close(); else if (e.target.closest('.hfa-on')) { hfa.close(); tale.close(); go('flights'); } };

const filmBox = $('.film'), filmV = $('video', filmBox), watch = () => { filmBox.showModal(); filmV.currentTime = 0; filmV.play().catch(() => {}); };
o('.ask .dot').onclick = () => { shut(); watch(); };    /* her face in the field opens the whole film */
$('#solband .face').onclick = watch; document.body.append(filmBox);      /* out of its shelf, which version A hides */
{ const see = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on && !still) v.play().catch(() => {}); else v.pause(); })); $$('.call video,.band video').forEach(v => { v.muted = true; see.observe(v); }); }      /* she moves in both circles, only while they are on the screen */
filmBox.onclose = () => filmV.pause(); filmBox.onclick = e => { if (e.target === filmBox || e.target.closest('button')) { filmV.pause(); filmBox.close(); } };

/* --- the header stays, on glass once the page moves under it; Sol stays one tap away --- */
const bar = $('.fa-header'), call = $('.call');
const wave = () => call.classList.toggle('off', O.hidden ? ver === 'a' && (FlySol.way === 'field' && $('#widget').getBoundingClientRect().bottom > 80 || [$('#solband'), $('.ft')].some(x => { const r = x.getBoundingClientRect(); return r.height && r.top < innerHeight - 90 && r.bottom > 80; })) : scrollY < 120 || o('.ask').getBoundingClientRect().bottom > 60);   /* only on the scroll: in once her own field is out of sight, away when it is back. On the shelves the circle is always there (Mor), but not next to her own shelf, and not over the footer's buttons */
const steer = () => { const y = Math.max(0, scrollY); bar.classList.toggle('glass', y > 12); wave(); };
addEventListener('scroll', steer, { passive: true });
call.onclick = () => {
  if (ver === 'a') { herAt(); return; }
  if (O.hidden && ver === 'b') show(); O.hidden ? meet() : toSol();
};
const meet = said => {                                  /* from the shelves: the circle opens her page empty, her shelf's field opens it with the question already asked */
  const y = scrollY; $('.top').hidden = true; O.hidden = false; drawWorld(); visit = y; document.body.classList.add('visit'); panel(); scrollTo({ top: 0 }); said ? ask(said) : field.focus({ preventScroll: true });
};
/* under the trip, the three things that suit it most, each one tap into the cart (Mor, 20.12.2026: "מה עוד חסר לטיול?" was a question nobody would tap) */
/* under the trip card, its own card: one row per thing, a verb, a line icon, a quiet arrow. As Qantas ("Consider for your trip"), Delta ("Add To Your Trip") and Agoda do (Mor, 20.12.2026) */
const TK_ROWS = [
  ['הסעה לשדה ובחזרה', '<path d="M5 16v-4l2-5h10l2 5v4H5zM5 16v2.5M19 16v2.5M5 12h14"/><circle cx="8.5" cy="14" r=".6"/><circle cx="15.5" cy="14" r=".6"/>'],
  ['טרקלין בנתב״ג', '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3.5v2.5M12 3.5v2.5"/>'],
  ['eSIM לגלישה בצרפת', '<rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M10 7h4M9.5 12h5v5h-5z"/>'],
];
{ const box = $('.tk-add');
  box.innerHTML = `<h3>להוסיף לטיול לפריז</h3><ul>${TK_ROWS.map(([t, d]) => `<li><button type="button"><svg class="tk-ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${t}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button></li>`).join('')}</ul>`;
  box.addEventListener('click', e => { if (e.target.closest('button')) $('#extras').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); });
}
$('.b-ask').onclick = e => { const b = e.target.closest('button'); if (b) herAt(b.textContent); };
$('#solband form').onsubmit = e => { e.preventDefault(); const i = $('#solband input'), said = i.value.trim() || i.placeholder; i.value = ''; ver === 'a' ? herAt(said) : meet(said); };

/* --- the menu. Hotels opens the search by dates (version A's first screen stands in for that page); the logo goes back --- */
const mn = FlyMenu.el;      /* menu.js */
const here = id => $$('.fa-dh__end a').forEach(a => a.dataset.go === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
/* the Dream Store is the team's own prototype, next door: it opens as the same customer with the same points, and its logo leads back here as it was left */
const toDream = x => {
  const u = new URL(typeof x === 'number' ? `../allstars/pov-all-v2.html#e=${x}` : x, location.href); u.searchParams.set('who', who === 'guest' ? 'guest' : 'user');
  try { sessionStorage.setItem('flyall-left', BALANCE); sessionStorage.setItem('flyall-home', location.hash); } catch { } return u.href;
};
document.addEventListener('click', e => { const a = e.target.closest('a[href*="/pov-"]'); if (a) a.href = toDream(a.href); }, true);
document.addEventListener('click', e => { const a = e.target.closest('.mine'); if (a) { if (who === 'guest') { e.preventDefault(); mn.close(); toast('באתר האמיתי: קודם מתחברים'); } else a.href = `my.html${HOMEX ? '?home=' + HOMEX : ''}#${ver}-${who}${way_()}${fan ? '-fashion' : ''}${calm ? '' : '-full'}${mix ? '-mix' : clean ? '-clean' : white ? '-white' : soft ? '-soft' : ''}${split ? '' : '-old'}`; } }, true);      /* my orders are a page of their own; the way back keeps the look and the person */
const stayUrl = p => {                                  /* the hotels page (hotels.html), on the dates behind the price they tapped, for the people who are going */
  const kids = trip && trip.kids || 0, from = new Date(Date.UTC(mo(p) ? 2027 : 2026, MON[mo(p)][2] - 1, day1(p))), to = new Date(+from + nights(p) * 864e5), iso = d => d.toISOString().slice(0, 10);
  const q = new URLSearchParams({ city: p.t, country: p.c, from: iso(from), to: iso(to), adults: trip && trip.ad || 2, children: kids, night: night(p), img: p.i, pos: p.p || '', x: bill(p).rate });
  if (S.wish && S.wish.trim()) q.set('sol', S.wish.trim()); if (HOMEX) q.set('via', 'x-' + HOMEX); return `hotels.html?${q}${location.hash}`; }, toStay = p => { const u = stayUrl(p); addRecent(stayRec(p, u)); location.href = u; };
const go = (id, now) => {
  if (mn.open) mn.close();
  if (FlyAsk.on && id !== 'flights' && id !== 'home') { if (id === 'hotels') openSt('where'); else if (id === 'ask') FlyAsk.open(); else if (id === 'points') openRank(); else FlyAsk.full(); if (/^(hotels|ask|points)$/.test(id)) return; }      /* version C: they all happen on the globe */
  const up = () => scrollTo({ top: 0, behavior: still || now ? 'auto' : 'smooth' });
  if (id === 'flights') Object.assign(document.createElement('a'), { href: AIR, target: '_blank', rel: 'noopener' }).click();
  else if (id === 'home') { show(); up(); }
  else if (id === 'hotels') { tab = ''; drawSearch(); $('.top').hidden = false; O.hidden = true; here('hotels'); up(); }
  else if (id === 'ask') call.click();
  else if (id === 'earn') { const d = $$('#faq details')[2]; d.open = true; d.scrollIntoView({ behavior: still || now ? 'auto' : 'smooth', block: 'center' }); }
  else if (id === 'points') openRank();      /* the balance in the header opens the same sheet as the one over the search */
  else document.getElementById(id).scrollIntoView({ behavior: still || now ? 'auto' : 'smooth' });
};

/* --- which shelves, in which order: the whole personalization layer is this table --- */
const MEMBER = ['deals', 'dream', 'sol', 'why', 'extras', 'solband', 'faq'];      /* Allstars before "בואו לראות איך זה שם" (Mor, 21.12.2026), "זול יותר מ־Booking" after it (Mor, 22.12.2026) */
const ORDER = {
  guest: ['deals', 'card', 'dream', 'sol', 'why', 'extras', 'solband', 'faq'],
  new: MEMBER, member: MEMBER, trip: ['deals', 'trip', ...MEMBER.filter(x => x !== 'deals')],      /* someone who has bought: the trip comes right after the deals, on every version (Mor, 17.12.2026), and the rest as for everyone: the extras near the end, then Sol (Mor). Never hide the extras */
};
/* two home pages (Mor, 22.12.2026: one for a guest, one for a member, and both are for booking a hotel first). The page since 22.12.2026 (Mor); the arrangement before it is kept, by `-old` in the address.
   A guest: why here (cheaper than Booking), the card, then the deals. A member: the searches they left first. Someone with a trip gets one line about it under the search (.glance, as Airbnb does), so the deals stay on the first screen; it leads to their order, and the full trip card is further down (Mor, 22.12.2026). The recent searches leave the deals for a shelf of their own (#again), and Sol's band goes: Sol is in the search and in the corner */
let split = true;
const ORDER2 = {      /* "בואו לראות איך זה שם" always sits right under the Dream Store (Mor, 22.12.2026) */
  guest: ['why', 'card', 'deals', 'again', 'dream', 'sol', 'extras', 'solband', 'faq'],
  member: ['deals', 'again', 'dream', 'sol', 'why', 'extras', 'solband', 'faq'],
  trip: ['deals', 'again', 'trip', 'dream', 'sol', 'why', 'extras', 'solband', 'faq'],
};
/* from the feedback page (Mor, 23.12.2026): once Allstars is live it comes right after the search, before the deals. A switch beside the phone, or ?allstars=live */
let STAR = /[?&]allstars=live/.test(location.search), MOVE = /[?&]move=1/.test(location.search);      /* a touch of movement: move.css */
const HAS = { guest: 0, new: 0, basic: 120, mid: 320, high: 1340, plat: 4200 }, BUYER = { high: 1, plat: 1 };
{ let q = 0; const row = $('.d-row'), sway = () => { q = 0; if (!MOVE) return; const w = innerWidth, L = $$('.d-card', row).map(c => { const r = c.getBoundingClientRect(); return [c, Math.max(-1, Math.min(1, (r.left + r.width / 2 - w / 2) / 300))]; }); L.forEach(([c, d]) => { c.style.setProperty('--d', d.toFixed(3)); c.style.setProperty('--a', Math.abs(d).toFixed(3)); }); }, soon = () => { q = q || requestAnimationFrame(sway); };
  row.addEventListener('scroll', soon, { passive: true }); addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); }      /* move.css: the destination in the middle is the big one */
let booked = true;
let ver = 'a';
const way_ = () => booked === !!BUYER[who] ? '' : booked ? '-trip' : '-notrip';
const show = () => {
  visit = null; document.body.classList.remove('visit');
  const look = mix ? 'mix' : clean ? 'clean' : thin ? 'thin' : white ? 'white' : soft ? 'soft' : ''; document.body.classList.toggle('is-white', look === 'white' || look === 'thin'); document.body.classList.toggle('is-thin', look === 'thin'); document.body.classList.toggle('is-soft', look === 'soft'); document.body.classList.toggle('is-clean', clean || mix); document.body.classList.toggle('is-mix', mix);
  if ($('#sc').dataset.k !== look) { $('#sc').value = $('#sc').dataset.k = look; $('#sg').value = look === 'clean' || look === 'soft' ? 2 : 1; $('#sg').onchange(); }      /* the quiet look gets the planet as it is */
  if (parent !== self) parent.postMessage({ clean, soft, who, split, promo: PROMO, deals: DEALS.map(d => d.hot ? 'בעל הבית השתגע' : d.t), view: VIEW, short: SHORT, star: STAR, move: MOVE }, '*'); paintView(); document.body.classList.toggle('is-move', MOVE);
  const b = ver === 'b', c = ver === 'c', host = $('#shelves'); BALANCE = HAS[who]; if (who === 'guest' || who === 'new') booked = false;
  document.body.classList.toggle('is-guest', who === 'guest'); document.body.classList.toggle('is-trip', booked); here('');
  FlyMenu.paint(who, BALANCE);
  $$('.fa-points,.fa-dh__points').forEach(p => { const x = $$('b,span', p).filter(e => !e.children.length && /[\d,]{1,}/.test(e.textContent)).pop(); if (x) x.textContent = x.textContent.replace(/[\d,]+/, n(BALANCE)); });
  $('.top').hidden = b || c; O.hidden = !b; document.body.classList.toggle('is-fan', fan && ver === 'a'); if (!b) document.body.classList.toggle('is-chic', fan && ver === 'a'); if (talk && !b) out(); document.body.classList.toggle('res', !!talk && b);
  $$('#shelves > section').forEach(s => { s.hidden = true; });
  const O2 = split && ver === 'a', of_ = O2 ? ORDER2 : ORDER, line_ = window.FlyX && ver === 'a' ? FlyX.order(who === 'guest', booked) : of_[booked ? 'trip' : of_[who] ? who : 'member']; document.body.classList.toggle('is-split', O2); $(O2 ? '#again' : '#deals').append($('.recent')); $('#sr').value = split ? 'split' : ''; $('#sr').disabled = ver !== 'a'; { const up = O2 && STAR ? ['dream', ...line_.filter(x => x !== 'dream')] : line_; document.body.classList.toggle('is-star', O2 && STAR); (fan && ver === 'a' ? ['fash', ...up] : up).forEach(id => { const s = document.getElementById(id); s.hidden = id === 'solband' && (b || c); host.append(s); }); }
  $('.b-ask').innerHTML = (BALANCE ? [PTS_ASK, 'סופ״ש זוגי עד 2,000 ש״ח'] : ['סופ״ש זוגי עד 2,000 ש״ח', 'הופעה או משחק באירופה']).map(t => `<button type="button">${t}</button>`).join('');
  FlyAsk.turnOn(c);
  hiA(); fanCard(); nightCard(); drawPts(c || ptsWay === 'av' && !b ? null : $(b ? '.say .pts' : '.top .pts')); ringAv(); $('#sp').hidden = ver !== 'a'; $('#sp').value = ptsWay; if (!b) drawSearch(); drawMe(); drawLess(); drawCart(); lay(pos); drawHot(); if (b) drawWorld(); drawTales();
  document.body.classList.toggle('is-calm', calm); $('#se').value = calm ? 'calm' : ''; $('#se').disabled = !b; document.body.classList.toggle('is-two', two); $('#sq').value = two ? 'two' : ''; $('#sq').disabled = !b;
  $('#sv').value = ver; ['#sv', '#se', '#sq'].forEach(q => { $(q).hidden = ver === 'a'; });      /* the shelves are the chosen version (Mor, 17.12.2026). B and C are kept, by their address (#b-high, #c-high) */
  $('#so').hidden = ver !== 'a'; $('#so').value = FlySol.way; document.body.classList.toggle('way-field', FlySol.way === 'field' && ver === 'a'); if (ver !== 'a') FlySol.close(true);
  $('#sw').value = who; $('#sb').value = booked ? 'yes' : ''; $('#sb').disabled = who === 'guest' || who === 'new'; $('#sf').value = fan ? 'fashion' : ''; $('#sf').disabled = ver !== 'a'; $('#sd').value = thu ? 'thu' : ''; $('#sd').disabled = c || who === 'new' || who === 'guest';
  steer(); if (window.FlyX) FlyX.paint();
};
const fromHash = () => { const m = location.hash.replace('-member', '-high').match(/^#(a|b|c)-(guest|new|basic|mid|high|plat|trip)(-thu)?(-two)?(-trip|-notrip)?(-fashion)?(-calm|-full)?(-clean|-mix|-thin|-white|-soft|-color)?(-split|-old)?$/); if (m) { split = m[9] !== '-old'; ver = m[1]; who = m[2] === 'trip' ? 'high' : m[2]; thu = !!m[3]; two = !!m[4]; booked = m[5] ? m[5] === '-trip' : !!BUYER[who]; fan = !!m[6]; calm = m[7] !== '-full'; clean = m[8] === '-clean'; mix = m[8] === '-mix'; thin = m[8] === '-thin' || !m[8]; white = m[8] === '-white'; soft = m[8] === '-soft'; } show(); };
$('.demo').addEventListener('change', e => {
  ver = $('#sv').value; split = $('#sr').value === 'split'; booked = who !== $('#sw').value ? !!BUYER[$('#sw').value] : $('#sb').value === 'yes'; who = $('#sw').value; thu = $('#sd').value === 'thu'; fan = $('#sf').value === 'fashion'; two = $('#sq').value === 'two'; calm = $('#se').value === 'calm'; clean = $('#sc').value === 'clean'; mix = $('#sc').value === 'mix'; thin = $('#sc').value === 'thin'; white = $('#sc').value === 'white'; soft = $('#sc').value === 'soft';
  history.replaceState(null, '', `#${ver}-${who}${thu ? '-thu' : ''}${two ? '-two' : ''}${way_()}${fan ? '-fashion' : ''}${calm ? '' : '-full'}${mix ? '-mix' : clean ? '-clean' : thin ? '' : white ? '-white' : soft ? '-soft' : '-color'}${split ? '' : '-old'}`); scrollTo({ top: 0 });
  show();
});
$$('.mnu').forEach(b => { b.onclick = () => { const m_ = FlyMenu.el; m_.showModal(); m_.scrollTop = 0; b.setAttribute('aria-expanded', true); m_.addEventListener('close', () => b.setAttribute('aria-expanded', false), { once: true }); }; });
$('#sp').onchange = e => { e.stopPropagation(); ptsWay = e.target.value; try { sessionStorage.setItem('flyall-pts', ptsWay); } catch { } show(); };
$('#sk').value = SHORT ? 'short' : ''; $('#sk').onchange = e => { e.stopPropagation(); setShort(e.target.value === 'short'); scrollTo({ top: 0 }); };
$('#sn').onchange = e => { e.stopPropagation(); setView(e.target.value); scrollTo({ top: 0 }); };
$('#so').onchange = e => { e.stopPropagation(); FlySol.way = e.target.value; show(); scrollTo({ top: 0 }); };
$('#dm').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('.demo').classList.toggle('open'));
$('#sl').onchange = e => { slow = +e.target.value; SEEN.clear(); };
$('#nt').onclick = e => e.currentTarget.setAttribute('aria-pressed', document.body.classList.toggle('notes'));
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); return; } if (!O.hidden && e.target.closest('.fa-orb,.fa-dh__orb')) { toSol(); return; } const a = e.target.closest('[data-demo],a[href^="#"],.fa-orb,.fa-dh__orb'); if (a) { e.preventDefault(); if (mn.open) mn.close(); toast('לא פעיל באב־הטיפוס'); } });
addEventListener('hashchange', fromHash);
if (parent !== self) document.documentElement.style.scrollbarWidth = 'none';   /* in mobile.html's phone, as on a real one */
const size = new ResizeObserver(() => { lay(pos); if (!O.hidden && (world.clientWidth !== W || world.clientHeight !== HT)) fit(); }); size.observe(document.body);
/* --- the card under the globe is the search people do alone, and the globe answers every choice: a place, the dates, who is going. Each opens over the blurred page
   and closes by itself. It ends on the hotels page; Sol has no part in it --- */
const own = o('.own'), st = $('.st'), stIn = $('.st-in', st), T0 = new Date(new Date().setHours(0, 0, 0, 0)), DAY = 864e5;
const S = { open: '', p: null, a: null, b: null, m: null, ad: 2, kids: [], set: false }; let dirty = false;      /* the place is not here: it is the one open on the globe */
const wipe_ = () => (Object.assign(FL, FL0()), Object.assign)(S, { p: null, a: null, b: null, m: null, ad: 2, kids: [], set: false });      /* set: the person chose who is going. Until then the form asks, and two adults are only where the counter starts (Mor, 20.12.2026) */
const chosen = () => { const k = nts(), m = k ? MON.findIndex(x => x[2] === S.a.getMonth() + 1) : S.m; return [m, k || S.ad !== 2 || S.kids.length ? { m, day: k ? S.a.getDate() : 0, n: k, dates: k ? span_() : '', ad: S.ad, kids: S.kids.length, ages: [...S.kids] } : null]; };
const mine = () => { [month, trip] = two ? [S.m, null] : chosen(); };      /* in the second version the globe knows only its own month */
const open_ = () => { const p = pick || nest && tipped; return p && !p.pack ? p : null; };      /* the place that is open, on the page or in the world over it */
const placed = () => open_() ? open_().t : group && group.name || 'לכל מקום';
const drawRow = () => { const n_ = S.ad + S.kids.length, v = { where: placed(), when: nts() ? `<bdi>${span_()}</bdi>` : S.m !== null ? MON[S.m][1] : winter() ? 'דצמבר' : 'הכי זול', who: n_ === 1 ? 'אורח אחד' : `${n_} אורחים` }; $$('.p-row button,.w-row button', O).forEach(b => { $('b', b).innerHTML = v[b.dataset.k]; });
  o('.p-when select').value = S.m === null ? '' : S.m; own.setAttribute('aria-label', ['חיפוש מלון', S.p && S.p.t, nts() && span_()].filter(Boolean).join(', ')); };      /* the search remembers what they chose */
const MINUS = ic('<path d="M6 12h12"/>'), PLUS = ic('<path d="M12 6v12M6 12h12"/>'), LENS = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.200 16.200 21 21"/></svg>';
const POP = ['לונדון', 'רומא', 'פריז', 'אתונה', 'בודפשט', 'דובאי', 'בנגקוק'];
const nts = () => S.a && S.b ? Math.round((S.b - S.a) / DAY) : 0, dm = d => `${d.getDate()}.${d.getMonth() + 1}`, span_ = () => `${S.a.getMonth() === S.b.getMonth() ? S.a.getDate() : dm(S.a)}–${dm(S.b)}`;
const stay = () => `<bdi>${span_()}</bdi>, ${nts() === 1 ? 'לילה אחד' : nts() + ' לילות'}`;
const crew = () => (S.ad === 1 ? 'מבוגר אחד' : `${S.ad} מבוגרים`) + (S.kids.length ? `, ${S.kids.length === 1 ? 'ילד אחד' : S.kids.length + ' ילדים'}` : '');
const hits = q => { const all = PLACES.filter(p => !p.pack && !(fl() && S.open === 'where' && p.t === FL.from)); return q ? all.filter(p => [p.t, p.c, ...p.c.split(' ')].some(x => x.startsWith(q))) : POP.map(t => all.find(p => p.t === t)).filter(Boolean); };
/* a country is an answer too: all its places on the globe, side by side. Only on the globe: the hotels page is asked for a city */
const LANDS = () => [...new Set(PLACES.filter(p => !p.pack).map(p => p.c))].map(c => ({ c, of: PLACES.filter(p => !p.pack && p.c === c) })).sort((a, b) => b.of.length - a.of.length);
const names_ = of => of.length === 1 ? of[0].t : `${of.slice(0, -1).map(p => p.t).join(', ')} ו${of[of.length - 1].t}`;
const solo = () => !nest && (two || O.hidden);      /* the search is for a hotel and ends on its page: the one field of the second version, and the shelves' form */
const stays = () => { const was_ = [month, trip]; [month, trip] = chosen(); toStay(S.p); [month, trip] = was_; };
const landRows = q => solo() || !q ? '' : LANDS().filter(l => [l.c, ...l.c.split(' ')].some(x => x.startsWith(q))).map(l => `<button type="button" data-s="land" data-c="${l.c}"><img src="${l.of[l.of.length - 1].i}" alt="" style="object-position:${l.of[l.of.length - 1].p}"><span><b>${l.c}</b><small>${names_(l.of)}</small></span></button>`).join('');
const landPills = q => solo() || q ? '' : `<p>מדינות</p><div class="st-mo">${LANDS().map(l => `<button type="button" data-s="land" data-c="${l.c}" aria-pressed="${!!group && group.q === '@' + l.c}">${l.c}</button>`).join('')}</div><p>ערים פופולריות</p>`;
const drawHits = q => { const of = hits(q); $('.st-hits', st).innerHTML = (q ? '' : solo() ? '<p>יעדים פופולריים</p>' : '<button type="button" data-s="any"><i class="st-orb" aria-hidden="true"></i><span><b>לכל מקום</b><small>כל היעדים שבתקציב, על הגלובוס</small></span></button>') + landPills(q) + landRows(q) + (of.length ? of.map(p => `<button type="button" data-s="to" data-i="${PLACES.indexOf(p)}"><img src="${p.i}" alt="" style="object-position:${p.p}"><span><b>${p.t}</b><small>${p.c}</small></span></button>`).join('') : '<p>היעד הזה עוד לא באב־הטיפוס. אפשר לנסות לונדון, יוון או תאילנד.</p>'); };
const monthly = i => { const f = new Date(T0.getFullYear(), T0.getMonth() + i, 1), y = f.getFullYear(), m = f.getMonth(), end = new Date(y, m + 1, 0).getDate(), from_ = i ? 1 : T0.getDate() - T0.getDay(); let s = '<i></i>'.repeat(i ? f.getDay() : Math.max(0, 1 - from_));
  for (let d = Math.max(1, from_); d <= end; d++) { const x = new Date(y, m, d), low = x >= T0 && x.getDay() < 3; s += `<button type="button" data-s="day" data-d="${+x}"${x < T0 ? ' disabled' : ''}${low ? ' class="low"' : ''} aria-label="${x.toLocaleDateString('he-IL', { day: 'numeric', month: 'long' })}${low ? ', מחיר נמוך יחסית' : ''}"><span>${d}</span></button>`; }
  return `<h4>${f.toLocaleDateString('he-IL', { month: 'long', year: 'numeric' })}</h4><div class="st-cal">${s}</div>`; };
const markDays = () => $$('.st-cal button', stIn).forEach(b => { const d = +b.dataset.d, A = S.a && d === +S.a, B = S.b && d === +S.b; b.classList.toggle('is-a', !!A); b.classList.toggle('is-b', !!B); b.classList.toggle('is-go', !!(A && S.b)); b.classList.toggle('is-mid', !!(S.b && d > S.a && d < S.b)); b.setAttribute('aria-pressed', !!(A || B)); });
const tip = () => { if (fl()) { $('.st-tip', stIn).innerHTML = !S.a ? 'בוחרים תאריך הלוך' : flDated() ? `<bdi>${flDates()}</bdi>` : 'ועכשיו תאריך חזור'; return; } $('.st-tip', stIn).innerHTML = !S.a ? solo() ? 'בוחרים תאריך כניסה' : 'בוחרים תאריך כניסה, או חודש גמיש' : !S.b ? 'ועכשיו תאריך יציאה' : stay(); };
const many = (k, t, s, v, lo, top_) => `<div class="st-row"><span><b>${t}</b><small>${s}</small></span><div><button type="button" data-s="less" data-k="${k}" aria-label="פחות ${t}"${v <= lo ? ' disabled' : ''}>${MINUS}</button><output aria-live="polite">${v}</output><button type="button" data-s="more" data-k="${k}" aria-label="עוד ${t}"${v >= top_ ? ' disabled' : ''}>${PLUS}</button></div></div>`;
const LINE = { where: ['לאן?', () => solo() ? S.p ? S.p.t : 'לבחירה' : placed()], when: ['מתי?', () => nts() ? stay() : solo() ? 'לבחירה' : S.m !== null ? `ב${MON[S.m][1]}` : 'בתאריך הכי זול'], who: ['מי?', () => solo() && !S.set ? 'לבחירה' : crew()] };
const BODY = {
  where: ['לאן נוסעים?', () => `<label class="st-find">${LENS}<input type="text" autocomplete="off" aria-label="יעד" placeholder="עיר או מדינה" enterkeyhint="search"></label><div class="st-hits st-roll"></div>`],
  when: ['מתי נוסעים?', () => `<p class="st-tip" aria-live="polite"></p>${solo() ? '' : `<div class="st-mo">${[['', 'הכי זול'], ...MON.map((x, i) => [i, x[1]])].map(([i, x]) => `<button type="button" data-s="month" data-m="${i}" aria-pressed="${!nts() && (i === '' ? S.m === null : S.m === i)}">${x}</button>`).join('')}</div>`}<div class="st-wd" aria-hidden="true">${'אבגדהוש'.split('').map(x => `<span>${x}׳</span>`).join('')}</div><div class="st-roll">${Array.from({ length: 12 }, (_, i) => monthly(i)).join('')}</div><p class="st-low">מחיר נמוך יחסית</p>`],
  who: ['מי נוסע?', () => `<div class="st-roll">${many('ad', 'מבוגרים', 'מגיל 18', S.ad, 1, 6)}${many('kids', 'ילדים', 'עד גיל 17', S.kids.length, 0, 4)}${S.kids.length ? `<div class="st-age">${S.kids.map((a, i) => `<label>${S.kids.length > 1 ? `גיל ילד ${i + 1}` : 'גיל הילד'}<select data-age="${i}">${Array.from({ length: 18 }, (_, y) => `<option${y === a ? ' selected' : ''}>${y}</option>`).join('')}</select></label>`).join('')}</div>` : ''}</div>${solo() && !pk() ? '<button type="button" class="st-next" data-s="next">המשך</button>' : ''}`],      /* closes the travellers and goes on to Sol's field (Mor, 22.12.2026) */
};
/* Sol in the hotel search (Mor, 20.12.2026): free text she takes into the search. It goes to the hotels page with the rest, and she applies it there */
const wishLine = () => `<label class="st-sol"><span class="st-sol-face" aria-hidden="true"><img src="sol/smile.jpg" alt=""></span><span class="st-sol-in"><small><b>סול, סוכנת ה־AI,</b> תתחשב במה שחשוב לך</small><input type="text" autocomplete="off" enterkeyhint="search" aria-label="משהו שחשוב לך, בשביל סול, סוכנת ה־AI" placeholder="בריכה, ארוחת בוקר, קרוב למרכז…"></span><span class="st-ai" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M10 1c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z"/></svg>AI</span></label>`      /* she is an AI agent, and the field says so (Mor, 22.12.2026) */;
/* packages as a form, like the hotels' (Mor, 20.12.2026): what, when and who open the same sheet, and the button lands in the Dream Store on the chosen world,
   or on the event itself. The events, months and worlds are the Dream Store prototype's own (`CATS` in its pages). Who is going is shared with the hotels' form */
const FLINE = { from: ['מאיפה?', () => FL.from], where: ['לאן?', () => S.p ? S.p.t : 'לבחירה'], when: ['מתי?', () => flDated() ? `<bdi>${flDates()}</bdi>${FL.one ? ', כיוון אחד' : ''}` : 'לבחירה'], who: ['מי?', () => FL.set ? flCrew() : 'לבחירה'], more: ['מחלקה', () => FCLS[FL.cls] + (FL.direct ? ', ישירות' : '')] };
const flMany = (k, t, s_, v) => many(k, t, s_, v, flN() - v > 0 ? 0 : 1, 9), flAges = (k, t, a, b) => FL[k].length ? `<div class="st-age">${FL[k].map((x, i) => `<label>${FL[k].length > 1 ? `גיל ${t} ${i + 1}` : `גיל ה${t}`}<select data-fl-age="${k}" data-n="${i}">${Array.from({ length: b - a + 1 }, (_, y) => `<option${y + a === x ? ' selected' : ''}>${y + a}</option>`).join('')}</select></label>`).join('')}</div>` : '';
const flSw = (k, t, s_ = '') => `<button type="button" class="st-sw" role="switch" aria-checked="${FL[k]}" data-s="fl-sw" data-k="${k}"><span><b>${t}</b>${s_ ? `<small>${s_}</small>` : ''}</span><i aria-hidden="true"></i></button>`;
const flSeg = (k, of) => `<div class="st-seg" role="group">${of.map(([v, t]) => `<button type="button" data-s="${k}" data-v="${v}" aria-pressed="${+FL[k.slice(3)] === v}">${t}</button>`).join('')}</div>`;
const FBODY = {
  from: ['מאיפה טסים?', () => BODY.where[1]().replace('aria-label="יעד"', 'aria-label="מוצא"')],
  where: ['לאן טסים?', () => BODY.where[1]()],
  when: ['מתי טסים?', () => flSeg('fl-one', [[0, 'הלוך ושוב'], [1, 'כיוון אחד']]) + BODY.when[1]().replace('<p class="st-low">מחיר נמוך יחסית</p>', '').replaceAll(' class="low"', '').replaceAll(', מחיר נמוך יחסית', '')],      /* the low price dots are the hotels': no flight price can be shown here */
  who: ['מי טס?', () => `<div class="st-roll">${flMany('ad', 'מבוגרים', 'גיל 24 עד 64', FL.ad)}${flMany('yo', 'צעירים', 'גיל 12 עד 23', FL.yo.length)}${flAges('yo', 'צעיר', 12, 23)}${flMany('ch', 'ילדים', 'גיל 2 עד 11', FL.ch.length)}${flAges('ch', 'ילד', 2, 11)}${flMany('ba', 'תינוקות', 'עד גיל שנתיים', FL.ba)}${flMany('se', 'פנסיונרים', 'גיל 65 ומעלה', FL.se)}</div>`],
  more: ['איזו מחלקה?', () => flSeg('fl-cls', FCLS.map((t, i) => [i, t])) + flSw('direct', 'טיסות ישירות בלבד') + (FL.one || innerWidth < 768 ? '' : flSw('flex', 'חיפוש גמיש', '3 ימים לפה ולשם'))],      /* flexible dates only on a wide screen and only there and back, as on the live site: Issta's mobile site fails on it */
};
const drawFrom = q => { const il = FIL.filter(([t, a]) => !q || t.startsWith(q) || a.startsWith(q)), of = q ? hits(q).filter(p => p !== S.p) : [];
  $('.st-hits', st).innerHTML = il.map(([t, a]) => `<button type="button" data-s="fl-from" data-t="${t}" aria-pressed="${FL.from === t}"><i class="st-air"><svg class="i" aria-hidden="true"><use href="#c-fly"/></svg></i><span><b>${t}</b><small>${a}</small></span></button>`).join('') + of.map(p => `<button type="button" data-s="fl-from" data-t="${p.t}" aria-pressed="${FL.from === p.t}"><img src="${p.i}" alt="" style="object-position:${p.p}"><span><b>${p.t}</b><small>${p.c}</small></span></button>`).join('') || '<p>שדה התעופה הזה עוד לא באב־הטיפוס. אפשר לנסות חיפה או לונדון.</p>'; };
/* two short lines share a row while both are closed, so all five fields fit and the open one still has room */
const flLines = moved => { const L_ = k => `<button type="button" class="st-line" data-s="edit" data-k="${k}"><span>${FLINE[k][0]}</span><b>${FLINE[k][1]()}</b></button>`, C_ = k => `<section class="st-card${moved ? ' grow' : ''}" data-c="${k}"><h3 tabindex="-1">${FBODY[k][0]}</h3>${FBODY[k][1]()}</section>`;
  return [['from', 'where'], ['when'], ['who', 'more']].map(g => g.length === 2 && !g.includes(S.open) ? `<div class="st-pair">${g.map(L_).join('')}</div>` : g.map(k => k === S.open ? C_(k) : L_(k)).join('')).join(''); };
const PK = { k: null, e: null, m: null }, PCAT = [['shows', 'הופעות', 0], ['sport', 'ספורט', 1], ['fest', 'פסטיבלים', 2]];
const PEV = [
  ['sport', 0, 'אל קלאסיקו', 'מדריד', '9 במאי 2027', 202705, ['barcelona', 'real-madrid']], ['sport', 1, 'גמר ליגת האלופות', 'מדריד', '5 ביוני 2027', 202706, ['champions-league']],
  ['sport', 2, 'צ׳לסי – מנצ׳סטר סיטי', 'לונדון', 'אפריל 2027', 202704, []], ['sport', 3, 'רולאן גארוס', 'פריז', 'מאי–יוני 2027', 202705, []], ['sport', 4, 'פורמולה 1', 'מונזה', '3–5 בספטמבר 2027', 202709, []],
  ['shows', 0, 'סלין דיון', 'פריז', 'מאי 2027', 202705, ['celine-dion']], ['shows', 1, 'אואזיס', 'בריטניה ואירופה', 'מאי–ספטמבר 2027', 202705, []],
  ['fest', 0, 'Tomorrowland Winter', 'אלפ ד׳ואז', '20–27 במרץ 2027', 202703, ['tomorrowland']], ['fest', 1, 'Tomorrowland', 'בלגיה', 'יולי 2027', 202707, ['tomorrowland']],
].map(([k, i, t, c, d, m, l]) => ({ k, i, t, c, d, m, l }));
const pk = () => tab === PACKS && O.hidden, catOf = k => PCAT.find(c => c[0] === k), evOn = () => PK.e === null ? null : PEV.find(x => x.k === PK.k && x.i === PK.e);
const monName = m => new Date(Math.floor(m / 100), m % 100 - 1, 1).toLocaleDateString('he-IL', { month: 'long', year: 'numeric' });
const PMON = [...new Set(PEV.map(x => x.m))].sort();
const packForm = () => {
  const ev = evOn(), g = S.ad + S.kids.length, who_ = !S.set ? 'מי נוסע?' : g === 1 ? 'אורח אחד' : `${g} אורחים`, nx = !PK.k ? '' : !ev && !PK.m ? 'when' : !S.set ? 'who' : '',
    f = (key, icon, text, on, name) => `<button type="button" class="fld${on ? ' dark' : ''}${key === nx ? ' is-next' : ''}" data-f="${key}" aria-haspopup="dialog" aria-label="${name}">${icon}<span class="pk-t">${text}</span></button>`,
    what = ev ? ev.t : PK.k ? catOf(PK.k)[1] : 'איזו חוויה?', when = ev ? ev.d : PK.m ? monName(PK.m) : 'מתי?';
  return `<div class="fld to${PK.k ? ' dark' : ''}"><button type="button" data-f="what" aria-haspopup="dialog" aria-label="${PK.k ? `איזו חוויה, ${what}` : 'בחירת חוויה'}"><svg class="i" aria-hidden="true"><use href="#c-pack"/></svg><span class="pk-t">${what}</span></button></div>`
    + f('when', CAL, when, !!(ev || PK.m), ev || PK.m ? `מתי, ${when}` : 'בחירת חודש')
    + f('who', PPL, who_, S.set, S.set ? `מי נוסע, ${who_}` : 'בחירת אורחים')
    + wishLine().replace('class="st-sol"', 'class="st-sol wish"').replace(/placeholder="[^"]*"/, 'placeholder="מה חשוב לך? סול תתחשב בזה"')      /* Sol here too (Mor, 20.12.2026), the same line and text as the hotels' */
    + '<button type="button" class="ds-btn ds-btn--primary" data-f="go">חיפוש חבילה</button>';
};
const evRows = () => { const of = PEV.filter(x => (!PK.k || x.k === PK.k) && (!PK.m || x.m === PK.m)); return of.length ? of.map(x => `<button type="button" data-s="pk-ev" data-k="${x.k}" data-i="${x.i}" aria-pressed="${PK.k === x.k && PK.e === x.i}">${x.l.length ? `<img class="pk-logo" src="${DS}logos/${x.l[0]}.png" alt="">` : `<img src="${DS + TASTE[catOf(x.k)[2]][2]}" alt="">`}<span><b dir="auto">${x.t}</b><small>${x.c} · ${x.d}</small></span></button>`).join('') : '<p>אין חוויה בחודש הזה. אפשר לבחור חודש אחר.</p>'; };
const PLINE = { what: ['מה?', () => evOn() ? evOn().t : PK.k ? catOf(PK.k)[1] : 'לבחירה'], when: ['מתי?', () => evOn() ? evOn().d : PK.m ? monName(PK.m) : 'כל החודשים'], who: LINE.who };
const PBODY = {
  what: ['איזו חוויה?', () => `<div class="st-mo">${PCAT.map(([k, t]) => `<button type="button" data-s="pk-cat" data-k="${k}" aria-pressed="${PK.k === k}">${t}</button>`).join('')}</div><div class="st-hits st-roll"><p>${PK.k ? `כל ה${catOf(PK.k)[1]}` : 'כל החוויות'}${PK.m ? ` ב${monName(PK.m)}` : ''}</p>${evRows()}</div>`],
  when: ['מתי?', () => `<div class="st-mo"><button type="button" data-s="pk-m" data-m="" aria-pressed="${!PK.m}">כל החודשים</button>${PMON.map(m => `<button type="button" data-s="pk-m" data-m="${m}" aria-pressed="${PK.m === m}">${monName(m)}</button>`).join('')}</div>`],
  who: BODY.who,
};
const goPack = () => { const w = (S.wish || '').trim(); location.href = toDream(`../allstars/pov-category-v2.html?c=${PK.k}${w ? `&sol=${encodeURIComponent(w)}` : ''}${PK.e === null ? '' : `#e=${PK.e}`}`); };      /* sol=: the Dream Store does not read it yet */
const drawSt = moved => {                               /* moved: a card opens, not the same one again */
  const L_ = pk() ? PLINE : LINE, B_ = pk() ? PBODY : BODY, y_ = moved ? 0 : ($('.st-roll', stIn) || {}).scrollTop || 0;
  stIn.innerHTML = fl() ? flLines(moved) : Object.entries(L_).map(([k, [t, v]]) => k === S.open ? `<section class="st-card${moved ? ' grow' : ''}" data-c="${k}"><h3 tabindex="-1">${B_[k][0]}</h3>${B_[k][1]()}</section>` : `<button type="button" class="st-line" data-s="edit" data-k="${k}"><span>${t}</span><b>${v()}</b></button>`).join('') + (solo() && !pk() ? wishLine() : ''); if (y_ && S.open === 'who') $('.st-roll', stIn).scrollTop = y_;
  const w_ = $('.st-sol input', stIn); if (w_) { w_.value = S.wish || ''; w_.oninput = () => { S.wish = w_.value.slice(0, 120); }; w_.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('.st-go', st).click(); } }; }
  if (S.open === 'from') drawFrom(''); if (!pk() && S.open === 'where') drawHits(''); if (!pk() && S.open === 'when') { markDays(); tip(); const a_ = $('.is-a', stIn); if (a_) { const r = $('.st-roll', stIn); r.scrollTop += a_.getBoundingClientRect().top - r.getBoundingClientRect().top - 60; } }
  if (moved) { const h3 = $('h3[tabindex]', stIn); if (h3) h3.focus({ preventScroll: true }); } $('.st-go', st).textContent = fl() ? 'חיפוש טיסה' : pk() ? 'חיפוש חבילה' : solo() ? 'חיפוש' : open_() ? `למלונות ב${open_().t}` : 'להראות על הגלובוס';
};
const toCard = k => { S.open = k; drawSt(true); }, again = sel => { const el = $(sel, stIn); if (el && !el.disabled) el.focus({ preventScroll: true }); };
const missing = () => fl() ? !S.p ? 'where' : !flDated() ? 'when' : !FL.set ? 'who' : '' : pk() ? PK.k ? '' : 'what' : !S.p ? 'where' : !nts() ? 'when' : !S.set ? 'who' : '';
const openSt = k => { S.open = k; dirty = false; const t_ = pk() ? 'חיפוש חבילה' : fl() ? 'חיפוש טיסה' : solo() ? 'חיפוש מלון' : 'לאן, מתי ומי'; $('.st-top b', st).textContent = t_; st.setAttribute('aria-label', t_); st.showModal(); drawSt(true); };
const react = () => {                                   /* the world answers: prices for these dates and people, turned to where it is good then */
  mine(); price(); if (nest) { panel(); if (!tipped && !group) flyTo({ ...rest(), zoom: 1 }, 1100); return; } if (pick) { panel(); return; } if (group) { touched = true; seek(); return; }
  touched = false; woke = 0; y0 = scrollY; panel(); base = rest(); sway = 0; flyTo(base, 1500, () => { sway = performance.now(); panel(); });
};
const endSt = then => {
  if (S.a && !S.b && !(fl() && FL.one)) S.a = null; if (S.open === 'who') (fl() ? FL : S).set = true; const end = () => { st.close(); st.classList.remove('bye'); if (then) then(); else if (solo()) { drawRow(); if (O.hidden && (!tab || tab === PACKS || tab === 'fly')) { drawSearch(); const el = $$(`#widget [data-f=${S.open || 'go'}]`).find(x => x.offsetParent) || (SHORT && $('#widget .one button')); if (el) el.focus({ preventScroll: true }); } } else if (dirty) react(); }; if (still) { end(); return; } st.classList.add('bye'); setTimeout(end, 220); };
st.addEventListener('click', e => {
  if (e.target === st || e.target === stIn) { endSt(); return; } const b = e.target.closest('[data-s]'); if (!b || b.disabled) return; const s = b.dataset.s, k = b.dataset.k;
  if (pk() && /^(pk-|go$|clear$)/.test(s)) {
    if (s === 'pk-cat') { PK.k = PK.k === k ? null : k; PK.e = null; drawSt(false); again(`[data-s=pk-cat][data-k=${k}]`); }
    else if (s === 'pk-ev') { PK.k = k; PK.e = +b.dataset.i; PK.m = evOn().m; S.set ? endSt() : toCard('who'); }
    else if (s === 'pk-m') { PK.m = b.dataset.m ? +b.dataset.m : null; if (evOn() && PK.m && evOn().m !== PK.m) PK.e = null; PK.k ? S.set ? endSt() : toCard('who') : toCard('what'); }
    else if (s === 'go') { if (S.open === 'who') S.set = true; if (!PK.k) { toCard('what'); return; } st.close(); goPack(); }
    else if (s === 'clear') { Object.assign(PK, { k: null, e: null, m: null }); Object.assign(S, { ad: 2, kids: [], set: false }); toCard('what'); }
    return;
  }
  if (fl() && (/^(fl-|to$|day$|less$|more$|clear$|go$)/.test(s) || s === 'edit')) {
    const nx_ = () => toCard(missing() || (FL.cls || FL.direct ? '' : 'more'));
    if (s === 'edit') { if (S.a && !S.b && !FL.one) S.a = null; if (S.open === 'who') FL.set = true; toCard(k); }
    else if (s === 'fl-from') { FL.from = b.dataset.t; toCard(missing()); }
    else if (s === 'to') { S.p = PLACES[b.dataset.i]; toCard(missing()); }
    else if (s === 'fl-one') { FL.one = b.dataset.v === '1'; if (FL.one) S.b = null; drawSt(false); again(`[data-s=fl-one][data-v="${b.dataset.v}"]`); }
    else if (s === 'fl-cls') { FL.cls = +b.dataset.v; drawSt(false); again(`[data-s=fl-cls][data-v="${FL.cls}"]`); }
    else if (s === 'fl-sw') { FL[k] = !FL[k]; drawSt(false); again(`[data-s=fl-sw][data-k=${k}]`); }
    else if (s === 'day') { const d = new Date(+b.dataset.d); if (FL.one) { S.a = d; S.b = null; } else if (!S.a || S.b || d < S.a) { S.a = d; S.b = null; } else S.b = d; markDays(); tip(); if (flDated()) setTimeout(() => { if (st.open && S.open === 'when' && flDated()) nx_(); }, 700); }
    else if (s === 'less' || s === 'more') { const d = s === 'more' ? 1 : -1; FL.set = true; if (Array.isArray(FL[k])) d > 0 ? FL[k].push(k === 'yo' ? 12 : 2) : FL[k].pop(); else FL[k] += d; drawSt(false); again(`[data-s=${s}][data-k=${k}]`); }
    else if (s === 'clear') { wipe_(); toCard('where'); }
    else { if (S.open === 'who') FL.set = true; const m = missing(); if (m) { toCard(m); return; } endSt(() => { drawSearch(); flyTry(); }); }
    return;
  }
  if (s === 'close') endSt(); else if (s === 'edit') { if (S.a && !S.b) S.a = null; toCard(k); }
  else if (solo() && s === 'to') { S.p = PLACES[b.dataset.i]; toCard(nts() ? '' : 'when'); }
  else if (solo() && s === 'clear') { const m = S.m; wipe_(); S.m = m; toCard('where'); }
  else if (s === 'next') { S.set = true; const k_ = missing(); toCard(k_ || 'sol'); if (!k_) $('.st-sol input', stIn).focus({ preventScroll: true }); }
  else if (solo() && s === 'go') { if (S.open === 'who') S.set = true; const k_ = missing(); if (k_) { toCard(k_); return; } stays(); endSt(); }
  else if (s === 'to') { const p = PLACES[b.dataset.i]; endSt(() => { mine(); if (group && !group.of.includes(p)) group = null; chips(); price(); land(p); }); }
  else if (s === 'land') { const l = LANDS().find(x => x.c === b.dataset.c); endSt(() => { close(); hush(); mine(); touched = true; if (nest && l.of.length === 1) { group = null; price(); land(l.of[0]); return; } group = { name: l.c, q: '@' + l.c, of: l.of }; chips(); price(); seek(); }); }
  else if (s === 'any') endSt(out);
  else if (s === 'month') { S.a = S.b = null; S.m = b.dataset.m === '' ? null : +b.dataset.m; dirty = true; endSt(); }
  else if (s === 'day') { const d = new Date(+b.dataset.d); if (!S.a || S.b || d <= S.a) { S.a = d; S.b = null; } else S.b = d; if (!solo()) S.m = null; dirty = true; markDays(); tip(); $$('.st-mo button', stIn).forEach(x => x.setAttribute('aria-pressed', false));
    if (S.b) setTimeout(() => { if (st.open && S.open === 'when' && S.b) solo() ? toCard('who') : endSt(); }, 700); }                 /* the range is seen first, then the globe answers */
  else if (s === 'less' || s === 'more') { const d = s === 'more' ? 1 : -1; dirty = true; S.set = true; if (k === 'kids') d > 0 ? S.kids.push(8) : S.kids.pop(); else S.ad += d; drawSt(false); again(`[data-s=${s}][data-k=${k}]`); }
  else if (s === 'clear') { wipe_(); endSt(out); }
  else if (s === 'go') { if (open_()) { mine(); price(); toStay(open_()); } endSt(); }
});
st.addEventListener('input', e => { if (S.open === 'from' && e.target.matches('input')) { drawFrom(e.target.value.trim()); return; } if (S.open === 'where' && e.target.matches('input')) drawHits(e.target.value.trim()); });
st.addEventListener('change', e => { if (e.target.dataset.flAge) { FL[e.target.dataset.flAge][e.target.dataset.n] = +e.target.value; return; } if (e.target.dataset.age) { S.kids[e.target.dataset.age] = +e.target.value; dirty = true; } });
st.addEventListener('cancel', e => { e.preventDefault(); endSt(); });
st.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.st-find input')) { const f = $('.st-hits :is([data-i],[data-c],[data-t])', st); if (f) f.click(); } });
o('.p-club button').onclick = e => { const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'הצטרפת' : 'להצטרף'; fan = on; sub = on ? 'אופנה' : ''; if (on) toast('באתר האמיתי: נרשמים לקהילה, ומסומנים כמתעניינים באופנה'); };
own.onclick = () => openSt(missing());
o('.p-when select').innerHTML = `<option value="">הכי זול</option>${MON.map((x, i) => `<option value="${i}">${x[1]}</option>`).join('')}`; o('.p-when select').onchange = e => { S.m = e.target.value === '' ? null : +e.target.value; react(); };
o('.p-row').onclick = e => { const b = e.target.closest('button'); if (b) openSt(b.dataset.k); }; o('.back').onclick = () => { const y = visit; if (y !== null) { visit = null; out(); show(); call.focus({ preventScroll: true }); } else out(); scrollTo({ top: y || 0 }); };
const unfold = () => { folded = false; woke = woke || performance.now(); price(); panel(); };
o('.p-one').onclick = () => {
  unfold(); const b = $$('.p-row button,.p-when select', O).find(x => x.offsetParent); if (b) b.focus({ preventScroll: true });
  const more = o('.pan').getBoundingClientRect().bottom + 16 - innerHeight; if (more > 0) scrollBy({ top: more, behavior: still ? 'auto' : 'smooth' });
};
const asks = () => { const n_ = S.ad + S.kids.length; return nts() ? `<bdi>${span_()}</bdi>` : S.m !== null ? MON[S.m][1] : n_ !== 2 ? n_ === 1 ? 'אורח אחד' : `${n_} אורחים` : two ? 'מתי?' : 'לאן ומתי?'; };      /* closed again, it says what was chosen */
o('.p-fold').onclick = () => { folded = true; price(); panel(); o('.p-one').focus({ preventScroll: true }); scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); };
const toSol = () => { scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); field.focus({ preventScroll: true }); };
let FlyAskAs; FlyAsk.init({ PLACES, CHIPS, SAY, KIDS, GOOD, MON, TRY, NAMES, XMAS, still, n, ils, hear, choose, reply, why_, bill, night, each, per, from, about, when, worth, find, around, toStay, toDream, toast, openSt, missing, flights, S, st, who: () => who, bal: () => BALANCE, look: () => +$('#sg').value, globe: c => makeGlobe(c, 'photos/land.png', 'photos/earth.jpg'),
  as: FlyAskAs = (t, f) => { const k = [trip, month, group, talk]; trip = t; month = t && t.m != null ? t.m : null; group = talk = null; try { return f(); } finally { [trip, month, group, talk] = k; } } });      /* ask.js: version C. as() prices something for dates and people that are not the ones on the page */
/* --- Sol as a layer over the shelves and the planet (sol.js). What she understands also fills the search and turns the planet, and one tap takes it back --- */
const herAt = said => { if (FlySol.way === 'field' && !nest) { if (tab) { tab = ''; drawSearch(); } scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); } FlySol.open(said); };
const herSlots = ['#widget', '.dock'].map(s => { const d = document.createElement('div'); d.className = 'sl-slot'; $(s).append(d); return d; });
$$('.slg.round').forEach(b => { b.onclick = e => { e.stopPropagation(); FlySol.open(); }; });
/* on the globe Sol's line behaves as it does in the form outside (Mor, 20.12.2026): one text, typed here or there, that goes along to the hotels page. Enter hands it to her, and she shows it on the globe */
{ const gl = $('.far-on .slg.line input'); if (gl) {
  idea.addEventListener('click', () => { gl.value = S.wish || ''; });
  gl.onfocus = () => { gl.value = S.wish || ''; }; gl.oninput = () => { S.wish = gl.value.slice(0, 120); };
  gl.onkeydown = e => { if (e.key !== 'Enter') return; e.preventDefault(); const t = gl.value.trim(); if (!t) return; gl.blur(); FlySol.open(t); };
} }
const toWorld = (of, know) => {
  const was_ = { group, month, trip }; tipped = null; lens.classList.remove('on'); touched = true; unhint(); trip = know; month = know && know.m != null ? know.m : null; group = { q: '@סול', name: 'סול מציעה', of }; price(); panel(); flyTo(goal(), still ? 10 : 1200);
  return () => { if (!nest) return; tipped = null; lens.classList.remove('on'); ({ group, month, trip } = was_); price(); panel(); flyTo(group ? goal() : { lon: globe.view.lon, lat: REST.lat, zoom: 1 }, 900); };
};
const fillIn = (know, p) => {                            /* only what was said, and only what the form can show */
  const was_ = { ...S, kids: [...S.kids] }, did = []; if (p) { S.p = p; did.push(p.t); }
  if (know.m != null && know.day && know.n) { const y = know.m ? 2027 : 2026; S.a = new Date(y, MON[know.m][2] - 1, know.day); S.b = new Date(+S.a); S.b.setDate(S.b.getDate() + know.n); S.m = null; did.push(span_()); }
  const ad = know.ad || S.ad, k = know.kids; if (k !== undefined && k !== S.kids.length || ad !== S.ad || (know.ad || k !== undefined) && !S.set) { S.ad = ad; S.kids = Array(k || 0).fill(8); S.set = true; did.push(crew()); }
  if (!did.length) return {}; const draw_ = keys => { if (!tab) { drawSearch(); keys.forEach(x => $$(`#widget [data-f=${x}]`).forEach(b => (b.closest('.fld') || b).classList.add('filled'))); } if (nest) drawRow(); };
  draw_([p && 'where', S.a !== was_.a && 'when', (k !== undefined && k !== was_.kids.length || ad !== was_.ad) && 'who'].filter(Boolean)); if (!nest && !tab && FlySol.way === 'drawer' && innerWidth < 1024) { FlySol.small(); scrollTo({ top: $('#widget .search').getBoundingClientRect().top + scrollY - 76, behavior: still ? 'auto' : 'smooth' }); }      /* the form is seen filling, above her */
  return { did: `מילאתי בחיפוש: ${did.join(', ')}`, undo: () => { Object.assign(S, was_); draw_([]); } };
};
const cards3 = (of, know) => FlyAskAs(know, () => of.map(p => ({ t: p.t, img: pic(p) || '', pos: pos_(p) || '', price: `${p.pack ? '' : 'החל מ־'}${ils(night(p))}${nest ? ' ללילה' : ''}`, sub: nest ? about(p) : p.pack ? `לאדם, ${p.d}` : `לאדם ללילה, ${about(p)}`, href: p.pack ? p.e !== undefined ? toDream(p.e) : '#' : stayUrl(p) })));
/* what the points give, asked in one tap (the feedback page: "מה אני יכול לקנות בנקודות שלי?"): what they are worth, hotels they cover in full, and the add-ons they cover */
const PTS_ASK = 'מה אני יכול לקנות בנקודות שלי?', FULL = 'מכוסה בנקודות שלך';
const ptsBuy = () => {
  FlyAsk.forget(); const next = ['סופ״ש זוגי עד 2,000 ש״ח', 'בטן גב לשבוע, במקום חם']; if (!BALANCE) return { line: 'עוד אין לך נקודות. כל קנייה בכרטיס FlyAll צוברת נקודות לחופשה.', next };
  const all = PLACES.filter(p => !p.pack && p.i), full = all.filter(p => afterPts(p) === FULL), of = (full.length ? full : all).slice(0, 3), adds = SHOP.filter(x => x.p <= BALANCE).slice(0, 3).map(x => x.t);
  return { line: `יש לך <b>${n(BALANCE)} נקודות</b>, ששוות <b>${ils(BALANCE)}</b>. ${full.length ? 'הן מכסות מלון שלם ביעדים האלה' : 'הן מורידות מהמחיר של כל מלון, למשל'}${adds.length ? `, או תוספות כמו ${adds.slice(0, -1).join(', ')}${adds.length > 1 ? /^[א-ת]/.test(adds[adds.length - 1]) ? ' ו' : ' ו־' : ''}${adds[adds.length - 1]}` : ''}.`, cards: cards3(of, null), next };
};
FlySol.init({
  get page() { return nest ? 'world' : 'home'; }, head: () => nest ? 'לאן בא לכם?' : 'איזו חופשה מחפשים?', slot: () => herSlots[nest ? 1 : 0], opener: () => nest ? $$('.slg').find(b => b.offsetParent) : FlySol.way === 'field' ? herPill : call,
  asks: () => nest ? ['איפה חם בפברואר?', 'משהו קרוב וזול', 'עיר רומנטית לסופ״ש'] : booked ? [...(BALANCE ? [PTS_ASK] : []), 'מה חסר לטיול בפריז?', 'סופ״ש זוגי עד 2,000 ש״ח', 'בטן גב לשבוע, במקום חם'] : [...(BALANCE ? [PTS_ASK] : []), 'סופ״ש זוגי עד 2,000 ש״ח', 'בטן גב לשבוע, במקום חם', 'הופעה או משחק באירופה'],
  size: h => { herH = h; docked(); }, opened: () => steer(), mind: () => FlyAsk.mind(), recall: m => FlyAsk.recall(m), forget: () => FlyAsk.forget(),
  think: said => {
    if (!nest && /לקנות בנקודות|לקבל בנקודות/.test(said)) return ptsBuy();
    if (booked && !nest && /חסר|לפני הטיסה|להזמין לטיול|טרקלין|העברה|e-?sim|איסים/i.test(said)) { $('#extras').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); return { line: 'הטיסה והמלון כבר מסודרים. נשאר להוסיף <b>eSIM, העברה לשדה או טרקלין</b>. הבאתי אתכם אליהם, כאן מאחור.', next: ['סופ״ש זוגי עד 2,000 ש״ח', 'בטן גב לשבוע, במקום חם'] }; }
    if (/^איפה/.test(said) || FlySol.starts(said)) FlyAsk.forget();      /* a new question, not more about the last one */
    const a = FlyAsk.think(said), of = (a.of || []).filter(Boolean), told = {}; hear(said, told); const know = a.know ? { ...a.know, ...told } : null; if (of.length === 1 && !of[0].pack && told.where && (told.dates || told.kids || told.m != null) && !/\?|מתי|מתאים|כדאי/.test(said)) { a.line = `הכנתי את החיפוש ל<b>${of[0].t}</b>. ${SAY[of[0].t]}.`; a.next = ['מתי הכי זול?', 'מה עושים שם?']; }      /* told, not asked: a search, not a question about the place */
    const out = { line: a.line, next: a.next, cards: of.length ? cards3(of, know) : null }, spots_ = of.filter(p => !p.pack);
    if (nest) { if (spots_.length) { out.undo = toWorld(spots_, know); out.did = spots_.length === 1 ? `הגלובוס על ${spots_[0].t}` : `${spots_.length} יעדים על הגלובוס`; } return out; }
    if (know) Object.assign(out, fillIn(know, of.length === 1 && !of[0].pack ? of[0] : null));
    if (spots_.length > 1) out.more = { t: 'להראות על הגלובוס', of: spots_.map(p => PLACES.indexOf(p)), know }; return out;
  },
  more: m => {                                           /* from the shelves to the planet, and the conversation comes along */
    FlySol.close(true); if (tab) { tab = ''; drawSearch(); } idea.click(); setTimeout(() => { if (!nest) return; toWorld(m.of.map(i => PLACES[i]), m.know); FlySol.open(); }, still ? 50 : 900);
  },
});
drawSearch(); fromHash(); hint();
{ const g = new URLSearchParams(location.search).get('go'); if (g && /^(home|hotels|ask|deals|dream|points|earn)$/.test(g)) { history.replaceState(null, '', location.pathname + location.hash); setTimeout(() => go(g, true), 350); } }      /* sent here from the menu of another page */
/* --- the buttons beside the phone switch the segment (Mor, 20.12.2026). No popup on the way in: plain cards, full-screen stories and a popup with Sol were all tried that day and all dropped --- */
addEventListener('message', e => {
  if (e.source !== parent || !e.data) return; if (/^(\d|1[01])$/.test(e.data.view)) { setView(e.data.view); scrollTo({ top: 0 }); return; } if (cards[e.data.promo]) { promo(e.data.promo); show(); $('#deals').scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); return; } if (typeof e.data.move === 'boolean') { MOVE = e.data.move; show(); scrollTo({ top: 0 }); return; } if (typeof e.data.star === 'boolean') { STAR = e.data.star; show(); scrollTo({ top: 0 }); return; } if (typeof e.data.short === 'boolean') { setShort(e.data.short); scrollTo({ top: 0 }); return; } if (typeof e.data.split === 'boolean') { const sr = $('#sr'), v = e.data.split ? 'split' : ''; if (sr.value !== v) { sr.value = v; sr.dispatchEvent(new Event('change', { bubbles: true })); } scrollTo({ top: 0 }); return; }
  if (!e.data.seg) return; const w = e.data.seg, sw = $('#sw');
  if (sw.value !== w) { sw.value = w; sw.dispatchEvent(new Event('change', { bubbles: true })); }
  scrollTo({ top: 0 });
});
document.addEventListener('click', e => { if (e.target.closest('.t-soon')) toast('השכרת רכב תגיע בקרוב'); });
/* a guest taps "בלעדי למחזיקי כרטיס FlyAll", or a deal only the card opens: one line on what the card does there, and the way to it (Mor, 21.12.2026) */
{ const sh = $('.only-sheet');
  const open = why => { $('.os-p', sh).textContent = why; sh.showModal(); };
  document.addEventListener('click', e => {
    if (who !== 'guest') return;
    const dl = e.target.closest('.deal'), t = e.target.closest('.only[data-why],.f-hfa[data-why]') || (dl && dl.tabIndex === 0 ? dl.querySelector('.only[data-why]') : null);
    if (!t || moved) return; e.preventDefault(); e.stopPropagation(); open(t.dataset.why);
  }, true);
  document.addEventListener('keydown', e => { const t = e.target.closest?.('.only[data-why]'); if (t && who === 'guest' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(t.dataset.why); } });
  $('.c-x', sh).onclick = () => sh.close(); sh.addEventListener('click', e => { if (e.target === sh) sh.close(); });
  $('.os-go', sh).onclick = e => { e.preventDefault(); sh.close(); go('card'); };
  /* a guest's "כניסה" opens the sign-in, and the card is its second line: Everyday Rewards, Marriott, Crate & Barrel, Air NZ (Mobbin, 21.12.2026). One button in the header (Mor) */
  const si = $('.sign-sheet');
  document.addEventListener('click', e => { if (who !== 'guest' || !e.target.closest('.fa-join,.fa-dh__in')) return; e.preventDefault(); e.stopPropagation(); si.showModal(); }, true);
  $('.c-x', si).onclick = () => si.close(); si.addEventListener('click', e => { if (e.target === si) si.close(); });
  $('.ss-in', si).onclick = () => { si.close(); toast('באתר האמיתי: כניסה עם קוד לטלפון'); };
  $('.ss-get', si).onclick = e => { e.preventDefault(); si.close(); go('card'); };
}


/* the trip and the points at the top were tried and removed (Mor, 22.12.2026). What is left of drawMe draws the recent searches */
function drawMe() { drawRecent(); }

/* --- the user's recent searches, under the search (Mor, 22.12.2026). Demo searches, and any flight searched here comes first --- */
function recent0() { return [
  { k: 'stay', t: 'מלונות ברומא', s: '14–18 בינואר · 2 אורחים', i: 'photos/rome.jpg', to: 'רומא', q: { from: '2027-01-14', to: '2027-01-18', night: 389 }, p: 'מ־₪389 לאדם ללילה', d: 'ירד ב־₪40' },
  { k: 'fly', t: 'טיסה לאתונה', s: 'הלוך ושוב · 2 נוסעים', i: 'photos/athens.jpg', p: 'מ־₪612 לנוסע' },
  { k: 'pack', t: 'Tomorrowland', s: 'בלגיה · יולי 2027', i: '../assets/posters/0_Festival_Music_Festival_720x1280.jpg', p: 'נשארו 6 חבילות', hot: 1, at: ['fest', 1] },
  { k: 'stay', t: 'מלונות בבודפשט', s: '5–8 בפברואר · 2 אורחים', i: 'photos/budapest.jpg', to: 'בודפשט', q: { from: '2027-02-05', to: '2027-02-08', night: 274 }, p: 'מ־₪274 לאדם ללילה' },
]; }
/* a hotels page that was opened is a search to come back to, with its own dates, guests and price */
function stayRec(p, url) {
  const q = Object.fromEntries(new URL(url, location.href).searchParams), a = new Date(q.from), b = new Date(q.to), day = d => d.getUTCDate(), mon = d => d.toLocaleDateString('he-IL', { month: 'long', timeZone: 'UTC' }), g = +q.adults + +q.children;
  return { k: 'stay', t: `מלונות ב${p.t}`, s: `${mon(a) === mon(b) ? `${day(a)}–${day(b)}` : `${day(a)} ב${mon(a)} – ${day(b)}`} ב${mon(b)} · ${g === 1 ? 'אורח אחד' : `${g} אורחים`}`, i: p.i, to: p.t, q: { from: q.from, to: q.to, night: +q.night, adults: +q.adults, children: +q.children }, p: `מ־${ils(+q.night)} לאדם ללילה` };
}
/* the card opens exactly what is written on it (Mor, 22.12.2026) */
function openStay(r) {
  const p = PLACES.find(x => x.t === r.to) || PLACES[0], q = new URLSearchParams({ city: p.t, country: p.c, adults: 2, children: 0, img: p.i, pos: p.p || '', x: bill(p).rate, ...r.q, ...(HOMEX && { via: 'x-' + HOMEX }) }); location.href = `hotels.html?${q}${location.hash}`;
}
function addRecent(r) { if (who === 'guest') return; /* a guest is not signed in, so there is nothing to go on from (Mor, 22.12.2026) */ let mine = []; try { mine = JSON.parse(sessionStorage.flyRecent || '[]'); } catch (e) {} mine = [r, ...mine.filter(x => x.t !== r.t)].slice(0, 4); try { sessionStorage.flyRecent = JSON.stringify(mine); } catch (e) {} drawRecent(); }
/* Mor, 22.12.2026: the small chips felt tiny next to the rest of the page. Now "continue where you left off" cards, as KAYAK, Booking and Expedia do: a photo, what was searched, the price now and what changed, and one button to pick it up again */
function drawRecent() {
  const box = document.querySelector('.recent'); if (!box) return; let mine = []; try { mine = JSON.parse(sessionStorage.flyRecent || '[]'); } catch (e) {}
  const all = who === 'guest' ? [] : [...mine, ...(who === 'new' ? [] : recent0())].filter((r, i, a) => a.findIndex(x => x.t === r.t) === i).slice(0, 4); box.hidden = !all.length; if (!all.length) return;
  all.forEach(r => { if (!r.i) { const pl = PLACES.find(p => r.t.endsWith(p.t)); if (pl) r.i = pl.i; } });
  const KIND = { stay: 'מלון', fly: 'טיסה', pack: 'חבילת חוויה' };
  const ICO = { stay: '<path d="M3 19v-8m0 4h18m0 4v-6a3 3 0 0 0-3-3h-8v5M6.5 11.5a1.5 1.5 0 1 0 0-.01"/>', fly: '<path d="M10.5 13.5 4 12l-1 1 6 3 3 6 1-1-1.5-6.5L17 9.5c1.3-1.3 2-3 1.5-4-1-.5-2.7.2-4 1.5z"/>', pack: '<path d="M4 8a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4zM10 6v12"/>' };
  const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
  box.innerHTML = `<h2>להמשיך <b>מאיפה שעצרת</b></h2><p class="sub">החיפושים האחרונים שלך, במחיר של עכשיו</p><div class="rc-row">${all.map((r, i) => `<button type="button" class="rc" data-r="${i}">
    <span class="rc-ph">${r.i ? `<img src="${r.i}" alt="" loading="lazy">` : `<i class="rc-blank">${ic(r.k)}</i>`}<em class="rc-k">${ic(r.k)}${KIND[r.k]}</em>${r.d ? `<em class="rc-d">↓ ${r.d}</em>` : ''}</span>
    <span class="rc-tx"><b>${r.t}</b><small>${r.s || 'עוד בלי תאריכים'}</small>${r.p ? `<span class="rc-p${r.hot ? ' hot' : ''}">${r.p}</span>` : ''}<span class="rc-go">להמשיך לחפש<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></span></span></button>`).join('')}</div>`;
  box.onclick = e => { const b = e.target.closest('.rc'); if (!b) return; const r = all[b.dataset.r];
    if (r.k === 'stay') openStay(r); else if (r.k === 'fly') window.open(AIR, '_blank', 'noopener'); else location.href = toDream(r.at ? `../allstars/pov-category-v2.html?c=${r.at[0]}#e=${r.at[1]}` : '../allstars/pov-all-v2.html'); };
}
drawMe();
/* the price falls when the card comes into view, once */
/* what the other home pages (home-x.js, Mor, 23.12.2026) need from this one: the same places, prices, search and Sol */
window.FlyHome = { PLACES, SAY, HFA, show, night, toStay, toDream, toast, go, openRank, AIR, ils, sol: t => herAt(t), get guest() { return who === 'guest'; }, get trip() { return booked; }, get points() { return BALANCE; }, covered: p => afterPts(p) === FULL,
  search: (k, p) => { tab = k; if (p) S.p = p; drawSearch(); const m = missing(); if (m) openSt(m); } };
{ const v = $('.vs'), see = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.classList.add('on'); see.disconnect(); } }, { threshold: .6 }); see.observe(v); }

}
