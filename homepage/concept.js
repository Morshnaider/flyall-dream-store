/* shared by the two concept pages: icons, money, a toast, and who is looking (signed in or a guest), told by concepts.html */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const P = {
  bed: '<path d="M3 19V6M3 15h18v4M21 15v-2.500a3 3 0 0 0-3-3h-7V15"/><circle cx="7" cy="11.500" r="1.800"/>',
  fly: '<path d="M21 3 3 10.500l6.500 3L12.500 20z"/><path d="M21 3 9.500 13.500"/>',
  show: '<path d="M4 7h16v3.500a1.800 1.800 0 0 0 0 3.500V17H4v-3a1.800 1.800 0 0 0 0-3.500z"/><path d="M14 7.500v9" stroke-dasharray="1.500 2.500"/>',
  car: '<path d="M5 17v-5l2-5h10l2 5v5H5zM5 17v2M19 17v2M5 12h14"/><circle cx="8.500" cy="14.500" r=".6"/><circle cx="15.500" cy="14.500" r=".6"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', down: '<path d="M6 9l6 6 6-6"/>',
  heart: '<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/>',
  pass: '<rect x="5" y="3" width="14" height="18" rx="2.500"/><circle cx="12" cy="10.500" r="3.300"/><path d="M9 17.500h6"/>', cal: '<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>',
  who: '<circle cx="9.500" cy="8.500" r="3.300"/><path d="M3.500 19.500c.4-3.600 2.600-5.500 6-5.500s5.600 1.900 6 5.500M15.500 5.500a3.200 3.200 0 0 1 0 6M17.500 14.500c2 .8 3 2.500 3.200 5"/>', pin: '<path d="M12 21s-6.500-5.700-6.500-11a6.500 6.500 0 0 1 13 0c0 5.300-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.7-4 3.500-6 7.500-6s6.800 2 7.500 6"/>',
};
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`, num = v => Math.round(v).toLocaleString('en-US'), ils = v => `₪${num(v)}`;
const DS = '../assets/', FILM = '../POV%20Videos/';
let toastT; const toast = t => { let b = $('.toast'); if (!b) { b = document.createElement('div'); b.className = 'toast'; b.setAttribute('role', 'status'); document.body.append(b); } b.textContent = t; b.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => b.classList.remove('on'), 2200); };
let guest = /guest/.test(location.hash);
const onWho = f => { addEventListener('message', e => { if (e.source === parent && e.data && e.data.seg) { guest = e.data.seg === 'guest'; f(); } }); addEventListener('hashchange', () => { guest = /guest/.test(location.hash); f(); }); };
/* a film plays only while it is on the screen */
const films = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on && !still) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .25 });
const filmsIn = r => $$('video[data-src]', r).forEach(v => { v.muted = true; films.observe(v); });
