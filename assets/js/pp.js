/* Protein & Prayers store v3 — shared layout, bag, cards, page logic. No cursor effects, no blur, no mouse motion. */
(function () {
  const P = window.PP_PRODUCTS || [];
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '$' + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0);
  const IMG = 'https://zevrvzqgkxzqacvjuucy.supabase.co/storage/v1/object/public/pp-assets/hero2/';
  window.PP_IMG = { hero: IMG + 'hero.webp', women: IMG + 'women.webp', men: IMG + 'men.webp' };
  const page = document.body.dataset.page || '';

  /* ---------- merchandising data (sample) ---------- */
  const META = {
    'summit-tee': [4.9, 212, 'Best seller', 'Tops', 'lunge-db', 1], 'everyday-legging': [4.9, 486, 'Most loved', 'Bottoms', 'squat-window', 0],
    'summit-hoodie': [4.8, 158, 'New', 'Layers', 'hoodie-ball', 1], 'grounded-crew': [4.8, 97, '', 'Layers', 'bench-pair', 0],
    'steady-set': [4.9, 131, 'New', 'Sets', 'squat-close', 1], 'heavy-day-tee': [4.9, 74, 'Up to 4XL', 'Tops', 'deadlift', 0],
    'grace-pant': [4.8, 66, 'New', 'Bottoms', 'stretch', 1], 'step-quarter-zip': [4.7, 52, '', 'Layers', 'lunge', 1]
  };
  P.forEach(p => { const m = META[p.id] || [4.8, 40, '', 'Tops', 'lunge', 0]; Object.assign(p, { r: m[0], n: m[1], badge: m[2], cat: m[3], life: 'assets/img/' + m[4] + '.jpg', isNew: m[5] }); });
  const stars = r => '★★★★★'.slice(0, Math.round(r));
  const mark = p => p.mk ? `<img class="mk${p.mk.light ? ' light' : ''}" src="assets/logo/mark-${p.mk.light ? 'cream' : 'hunter'}.png" alt="" style="left:${p.mk.x}%;top:${p.mk.y}%;width:${p.mk.w}%">` : '';
  const fig = p => `<div class="fg"><img class="model" src="${p.img}" alt="${p.name}" loading="lazy">${mark(p)}</div>`;
  window.ppCard = (p, sw) => `<a class="pc" href="product.html?p=${p.id}"><div class="im">${p.badge ? `<span class="tag">${p.badge}</span>` : ''}${fig(p)}<img class="l" src="${p.life}" alt="" loading="lazy"><button class="qa" data-quick="${p.id}">Quick add</button></div>
    <div class="nm"><span>${p.name}</span><span>${money(p.price)}</span></div><div class="rt"><b>${stars(p.r)}</b> ${p.r} (${p.n})</div>${sw ? `<div class="sw">${p.colours.map(c => `<i style="background:${c[1]}"></i>`).join('')}</div>` : ''}</a>`;

  /* ---------- bag (localStorage, preview only) ---------- */
  const KEY = 'pp-bag', FREE = 100;
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const write = b => { try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) {} renderBag(); };
  window.ppBag = {
    items: read,
    add(id, size = 'M', colour = 0, qty = 1, open = true) {
      const b = read(), f = b.find(i => i.id === id && i.size === size && i.colour === colour);
      f ? f.qty += qty : b.push({ id, size, colour, qty }); write(b);
      const p = P.find(x => x.id === id); toast((p ? p.name : 'Item') + ' · ' + size + ' added');
      if (open) openBag(true);
    },
    set(i, q) { const b = read(); if (q <= 0) b.splice(i, 1); else b[i].qty = q; write(b); },
    totals() {
      let sub = 0, count = 0; read().forEach(i => { const p = P.find(x => x.id === i.id); if (p) { sub += p.price * i.qty; count += i.qty; } });
      const ship = !count || sub >= FREE ? 0 : 8; return { sub, ship, total: sub + ship, count, toFree: Math.max(0, FREE - sub) };
    }
  };
  function toast(m) { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); }
  window.ppToast = toast;

  /* ---------- header / footer ---------- */
  const icon = { search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>', user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>', bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>' };
  const nav = [['Women', 'shop.html?c=women'], ['Men', 'shop.html?c=men'], ['New In', 'shop.html?c=new'], ['Our Story', 'story.html']];
  const q = new URLSearchParams(location.search);
  if (!document.body.hasAttribute('data-noheader')) document.body.insertAdjacentHTML('afterbegin', `
    <div class="topbar">Free shipping over $100 · <b>Free exchanges</b></div>
    <header class="site"><button class="menu-btn" id="menuBtn">Menu</button>
      <nav>${nav.map(([t, h]) => `<a href="${h}"${(h.includes(page) && page === 'story') || (page === 'shop' && h.endsWith('c=' + (q.get('c') || ''))) ? ' class="on"' : ''}>${t}</a>`).join('')}</nav>
      <a class="logo" href="index.html" aria-label="Protein & Prayers home"><img src="assets/logo/horizontal-hunter.png" alt="Protein & Prayers"></a>
      <div class="tools"><a class="hide-m" href="shop.html" aria-label="Search">${icon.search}</a><a class="hide-m" href="contact.html" aria-label="Account">${icon.user}</a><a href="#" id="bagBtn" class="bagbtn" aria-label="Bag">${icon.bag}<span class="bag-count" id="bagc">0</span></a></div>
    </header>
    <div class="mnav">${nav.map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}<a href="community.html">Community</a><a href="fit-finder.html">Fit Finder</a><a href="faq.html">Help</a></div>`);

  document.body.insertAdjacentHTML('beforeend', `<div class="scrim" id="scrim"></div>
    <aside class="bag" id="bag"><div class="bag-h"><b>Your bag</b><button id="bagX" aria-label="Close">×</button></div>
      <div class="ship-meter"><p id="shipMsg"></p><div class="bar"><i id="shipBar"></i></div></div>
      <div class="bag-items" id="bagItems"></div><div class="bag-up" id="bagUp"></div>
      <div class="bag-f"><div class="row"><span>Subtotal</span><span id="bSub"></span></div><div class="row"><span>Shipping</span><span id="bShip"></span></div>
      <div class="row tot"><span>Total</span><span id="bTot"></span></div><a class="btn full" href="checkout.html">Checkout</a><p class="assure">Free exchanges · 4 interest-free payments</p></div></aside>
    <div class="toast" id="toast"></div>`);

  if (!document.body.hasAttribute('data-nofooter')) document.body.insertAdjacentHTML('beforeend', `
    <section class="trust">
      <div><svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>Free shipping over $100</div>
      <div><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0114-5l2 2M20 12a8 8 0 01-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/></svg>Free exchanges</div>
      <div><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>Shot on real people</div>
      <div><svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg>Real people reply</div>
    </section>
    <footer class="site"><div class="cols">
      <div><img src="assets/logo/stacked-cream.png" alt="Protein & Prayers"><form class="fjoin" onsubmit="event.preventDefault();ppToast('Welcome in.')"><input type="email" placeholder="Email for early access" required><button>Join</button></form></div>
      <div><h4>Shop</h4><ul><li><a href="shop.html?c=women">Women</a></li><li><a href="shop.html?c=men">Men</a></li><li><a href="shop.html?c=new">New In</a></li><li><a href="fit-finder.html">Fit Finder</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="size-guide.html">Size guide</a></li><li><a href="shipping-returns.html">Shipping &amp; returns</a></li><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h4>Brand</h4><ul><li><a href="story.html">Our story</a></li><li><a href="community.html">Community</a></li><li>Instagram</li></ul></div>
    </div><div class="base"><span>© 2026 Protein &amp; Prayers</span><span>Design preview · sample products</span></div></footer>`);

  function renderBag() {
    const b = read(), t = ppBag.totals(); $('#bagc') && ($('#bagc').textContent = t.count);
    $('#bagItems').innerHTML = b.length ? b.map((i, k) => { const p = P.find(x => x.id === i.id); if (!p) return '';
      return `<div class="bi"><div class="bi-im"><img src="${p.img}" alt=""></div><div class="bi-t"><b>${p.name}</b><span>${p.colours[i.colour] ? p.colours[i.colour][0] : ''} · ${i.size}</span>
        <div class="qty"><button data-k="${k}" data-d="-1">−</button><em>${i.qty}</em><button data-k="${k}" data-d="1">+</button></div></div><div class="bi-p">${money(p.price * i.qty)}</div></div>`; }).join('')
      : `<div class="bag-empty"><p>Your bag is empty.</p><a class="btn" href="shop.html?c=new">Shop New In</a></div>`;
    $('#shipMsg').innerHTML = !t.count ? 'Free shipping over <b>$100</b>' : t.toFree > 0 ? `<b>${money(t.toFree)}</b> away from free shipping` : '<b>Free shipping unlocked</b>';
    $('#shipBar').style.width = (t.count ? Math.min(100, t.sub / FREE * 100) : 0) + '%';
    $('#bSub').textContent = money(t.sub); $('#bShip').textContent = t.ship ? money(t.ship) : (t.count ? 'Free' : '—'); $('#bTot').textContent = money(t.total);
    const have = new Set(b.map(i => i.id)), sug = P.filter(p => !have.has(p.id)).slice(0, 2);
    $('#bagUp').innerHTML = b.length ? '<span class="caps">Pairs well with</span>' + sug.map(p => `<div class="up"><img src="${p.img}" alt=""><div><b>${p.name}</b><span>${money(p.price)}</span></div><button data-add="${p.id}">Add</button></div>`).join('') : '';
  }
  function openBag(v) { $('#bag').classList.toggle('open', v); $('#scrim').classList.toggle('on', v); document.documentElement.classList.toggle('bag-open', v); }
  window.ppOpenBag = openBag;
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('#bagBtn')) { e.preventDefault(); openBag(true); }
    if (t.closest('#bagX') || t.id === 'scrim') openBag(false);
    const qb = t.closest('.qty button'); if (qb) { const b = read(), k = +qb.dataset.k; ppBag.set(k, b[k].qty + +qb.dataset.d); }
    const a = t.closest('[data-add]'); if (a) ppBag.add(a.dataset.add, 'M', 0, 1, false);
    const qa = t.closest('[data-quick]'); if (qa) { e.preventDefault(); ppBag.add(qa.dataset.quick, 'M'); }
    if (t.closest('#menuBtn')) document.body.classList.toggle('mnav-open');
    const rb = t.closest('.rail-btn'); if (rb) { const r = rb.parentElement.querySelector('.rail'); r.scrollBy({ left: (rb.classList.contains('l') ? -1 : 1) * r.clientWidth * .8, behavior: 'smooth' }); }
  });
  renderBag();

  /* ---------- helpers for pages ---------- */
  window.ppRail = (el, list) => { el.innerHTML = `<div class="rail">${list.map(p => ppCard(p)).join('')}</div><button class="rail-btn l" aria-label="Previous">‹</button><button class="rail-btn r" aria-label="Next">›</button>`; };
  window.PP = { P, $, $$, money, stars, fig, mark };

  /* ---------- calm fade-in only ---------- */
  window.ppFade = () => {
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.style.transition = 'opacity .9s ease, transform .9s cubic-bezier(.22,.61,.36,1)'; e.target.style.opacity = 1; e.target.style.transform = 'none'; io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
    $$('.fade').forEach(el => io ? io.observe(el) : (el.style.opacity = 1, el.style.transform = 'none'));
  };
  document.addEventListener('DOMContentLoaded', () => window.ppFade());
  if (document.readyState !== 'loading') setTimeout(() => window.ppFade(), 0);
})();
