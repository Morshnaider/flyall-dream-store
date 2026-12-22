/* the side menu, one copy for every page (Mor's design): a drawer from the right. A page that knows how to act on data-go does it itself;
   any other page sends the visitor home with ?go= */
(() => {
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    bed: ic('<path d="M3.500 11V6.500A1.500 1.500 0 0 1 5 5h14a1.500 1.500 0 0 1 1.500 1.500V11M2.500 19v-6A2 2 0 0 1 4.500 11h15a2 2 0 0 1 2 2v6M2.500 16h19M7 11V9.500A1 1 0 0 1 8 8.500h3a1 1 0 0 1 1 1V11M12 11V9.500a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V11"/>'),
    fly: ic('<path d="M17.800 19.200 16 11l3.500-3.500C21 6 21.500 4 21 3c-1-.5-3 0-4.500 1.500L13 8 4.800 6.200c-.5-.1-.9.1-1.100.5l-.3.5c-.2.5-.1 1 .3 1.300L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.500 5.300c.3.4.8.5 1.300.3l.5-.2c.4-.3.6-.7.5-1.200z"/>'),
    tick: ic('<path d="M3 9V6.500A1.500 1.500 0 0 1 4.500 5h15A1.500 1.500 0 0 1 21 6.500V9a3 3 0 0 0 0 6v2.500a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500V15a3 3 0 0 0 0-6zM12 5v2.500M12 10.700v2.600M12 16.500V19"/>'),
    car: ic('<path d="M4.800 17H3.500A1.500 1.500 0 0 1 2 15.500V13a3 3 0 0 1 2.300-2.900L6 9.700l2.200-2.900A2 2 0 0 1 9.800 6h4.400a3 3 0 0 1 2.300 1.100l2 2.400 1.300.3A2.900 2.900 0 0 1 22 12.600v2.900a1.500 1.500 0 0 1-1.500 1.500h-1.300M9.200 17h5.600"/><circle cx="7" cy="17" r="2.200"/><circle cx="17" cy="17" r="2.200"/>'),
    coin: ic('<ellipse cx="9" cy="6" rx="6" ry="2.700"/><path d="M3 6v4.500c0 1.500 2.700 2.700 6 2.700M3 10.500V15c0 1.200 1.800 2.300 4.300 2.600M15 6v3"/><ellipse cx="15" cy="13.500" rx="6" ry="2.700"/><path d="M9 13.500V18c0 1.500 2.700 2.700 6 2.700s6-1.200 6-2.700v-4.500"/>'),
    star: ic('<path d="m12 3 2.700 5.700 6.200.8-4.500 4.300 1.100 6.200L12 17l-5.500 3 1.100-6.200L3.100 9.500l6.200-.8z"/>'),
    card: ic('<rect x="2.500" y="5" width="19" height="14" rx="2.500"/><path d="M2.500 9.700h19M6 15h3"/>'),
    tag: ic('<path d="M11.700 3H4.500A1.500 1.500 0 0 0 3 4.500v7.200a2 2 0 0 0 .6 1.400l7.800 7.800a1.800 1.800 0 0 0 2.500 0l7-7a1.800 1.800 0 0 0 0-2.500l-7.800-7.800A2 2 0 0 0 11.700 3z"/><circle cx="7.800" cy="7.800" r="1.200"/>'),
    bag: ic('<path d="M5 7.500h14l1 13H4zM8.500 10V6.500a3.500 3.500 0 0 1 7 0V10"/>'),
    help: ic('<path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5.500A1.500 1.500 0 0 1 4 18.500zM20 14h-3v6h1.500a1.500 1.500 0 0 0 1.500-1.500z"/>'),
    me: ic('<circle cx="12" cy="8.300" r="3.800"/><path d="M4.800 20c.7-3.900 3.600-6 7.200-6s6.500 2.100 7.200 6"/>'),
  };
  const row = ([i, t, at, more = '']) => `<a ${at}>${I[i]}<span>${t}</span>${more}</a>`;
  const part = (t, of) => `<nav aria-label="${t}"><h2>${t}</h2>${of.map(row).join('')}</nav>`;
  const mn = document.createElement('dialog'); mn.className = 'mn'; mn.setAttribute('aria-label', 'תפריט');
  mn.innerHTML = `<div class="mn_"><div class="mn-who"><a class="mn-acc"><i class="mn-av"></i><span><b></b><small></small></span></a><button class="mn-x" type="button" aria-label="סגירת התפריט">${ic('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div>`
    + part('מה מזמינים', [['bed', 'מלונות', 'href="#hotels" data-go="hotels"'], ['fly', 'טיסות', 'href="#flights" data-go="flights"'], ['tick', 'חבילות חוויה', 'href="../allstars/pov-all-v2.html"'], ['car', 'השכרת רכב', 'href="#car" data-demo', '<em>חדש</em>']])
    + part('המועדון', [['coin', 'הנקודות שלי', 'href="#points" data-go="points"'], ['star', 'החלומות', 'href="../allstars/pov-reels-v2.html"'], ['card', 'איך צוברים', 'href="#faq" data-go="earn"']])
    + part('עוד', [['tag', 'כל המבצעים', 'href="#deals" data-go="deals"'], ['bag', 'ההזמנות שלי', 'href="my.html" class="mine"'], ['help', 'שירות לקוחות', 'href="#help" data-demo']])
    + '</div>';
  document.body.append(mn);
  const $ = s => mn.querySelector(s), doors = () => document.querySelectorAll('.av,.fa-dh__avatar'), said = on => doors().forEach(d => d.setAttribute('aria-expanded', on));
  doors().forEach(d => { d.onclick = () => { mn.showModal(); mn.scrollTop = 0; said(true); }; });
  mn.onclose = () => said(false); mn.onclick = e => { if (e.target === mn || e.target.closest('.mn-x')) mn.close(); };
  window.FlyMenu = {
    el: mn, me: I.me,
    /* who: guest or a member's state; points: the balance */
    paint(who, points) {
      const guest = who === 'guest', a = $('.mn-acc');
      $('.mn-av').innerHTML = guest ? I.me : 'מ'; $('.mn-acc b').textContent = guest ? 'כניסה לחשבון' : 'החשבון שלי'; $('.mn-acc small').textContent = guest ? 'לראות את הנקודות שלך' : `${points.toLocaleString('en-US')} נקודות FlyAll`;
      a.href = guest ? '#login' : 'my.html'; a.classList.toggle('mine', !guest); a.toggleAttribute('data-demo', guest);
      document.querySelectorAll('.av,.fa-dh__avatar').forEach(d => { d.innerHTML = guest ? I.me : '<span class="me1">מ</span>'; });
    },
  };
})();
