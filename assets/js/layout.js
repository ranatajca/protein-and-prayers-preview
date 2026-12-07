/* Shared layout: header, bag drawer, footer, cursor, cart. Loaded on every page after products.js. */
(function () {
  const P = window.PP_PRODUCTS || [];
  const FREE_SHIP = 100, BUNDLE_OFF = 0.15;
  const $ = (s, r = document) => r.querySelector(s);
  const money = n => '$' + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0);
  window.ppMoney = money;
  const page = document.body.dataset.page || '';

  /* ---------- cart (localStorage, preview only) ---------- */
  const KEY = 'pp-bag';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const write = b => { localStorage.setItem(KEY, JSON.stringify(b)); renderBag(); };
  window.ppBag = {
    items: read,
    add(id, size = 'M', colour = 0, qty = 1, open = true) {
      const b = read(); const f = b.find(i => i.id === id && i.size === size && i.colour === colour);
      f ? f.qty += qty : b.push({ id, size, colour, qty }); write(b);
      const p = P.find(x => x.id === id); if (window.ppToast) ppToast((p ? p.name : 'Item') + ' · ' + size + ' added');
      if (open) openBag(true);
    },
    set(i, qty) { const b = read(); if (qty <= 0) b.splice(i, 1); else b[i].qty = qty; write(b); },
    totals() {
      const b = read(); let sub = 0, count = 0; b.forEach(i => { const p = P.find(x => x.id === i.id); if (p) { sub += p.price * i.qty; count += i.qty; } });
      const ids = new Set(b.map(i => i.id)); const bundle = ids.size >= 3 ? sub * BUNDLE_OFF : 0;
      const after = sub - bundle; const ship = after >= FREE_SHIP || !count ? 0 : 8;
      return { sub, bundle, ship, total: after + ship, count, toFree: Math.max(0, FREE_SHIP - after), styles: ids.size };
    }
  };
  window.ppAddToBag = (name) => { const p = P.find(x => x.name === name.split(' · ')[0]); ppBag.add(p ? p.id : P[0].id, name.split(' · ')[1] || 'M'); };
  window.ppToast = window.ppToast || ((m) => { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2400); });

  /* ---------- header ---------- */
  const nav = [
    ['Shop all', 'shop.html'], ['Women', 'shop.html?c=women'], ['Men', 'shop.html?c=men'], ['Fit Finder', 'fit-finder.html'], ['Our story', 'story.html'], ['Community', 'community.html']
  ];
  const sample = `<div class="sample-bar">Design preview for Leah<span class="hide-m"> · <b>Sample products &amp; prices</b> · Tap “Leave feedback” to comment on anything</span></div>`;
  const promo = `<div class="promo-bar"><div class="promo-track">${Array(3).fill('<span>Free shipping over $100</span><span>✦</span><span>The Fit Promise: free exchanges if it doesn’t fit</span><span>✦</span><span>Shot on real people. No filters.</span><span>✦</span><span>Buy any 3 styles, save 15%</span><span>✦</span>').join('')}</div></div>`;
  const header = `<header class="site" id="hdr">
    <button class="menu-btn" id="menuBtn" aria-label="Menu">Menu</button>
    <nav>${nav.slice(0, 4).map(([t, h]) => `<a href="${h}" data-cursor="Go">${t}</a>`).join('')}</nav>
    <a class="logo" href="index.html" aria-label="Protein & Prayers home" data-cursor="Home"><img src="assets/logo/horizontal-hunter.png" alt="Protein & Prayers"></a>
    <div class="tools"><a class="hide-m" href="story.html">Our story</a><a class="hide-m" href="community.html">Community</a><a href="#" id="bagBtn" data-cursor="Bag">Bag<span class="bag-count" id="bagc">0</span></a></div>
  </header>
  <div class="mnav" id="mnav">${nav.map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}<a href="faq.html">FAQ</a><a href="contact.html">Contact</a></div>`;
  if (!$('header.site') && !document.body.hasAttribute('data-noheader')) document.body.insertAdjacentHTML('afterbegin', sample + promo + header);

  /* ---------- bag drawer ---------- */
  document.body.insertAdjacentHTML('beforeend', `
  <div class="scrim" id="bagScrim"></div>
  <aside class="bag" id="bag" aria-label="Your bag">
    <div class="bag-h"><b>Your bag</b><button id="bagX" aria-label="Close">×</button></div>
    <div class="ship-meter"><p id="shipMsg"></p><div class="bar"><i id="shipBar"></i></div></div>
    <div class="bag-items" id="bagItems"></div>
    <div class="bag-up" id="bagUp"></div>
    <div class="bag-f">
      <div class="row"><span>Subtotal</span><span id="bSub"></span></div>
      <div class="row save" id="bBundleRow"><span>Set saving (3+ styles)</span><span id="bBundle"></span></div>
      <div class="row"><span>Shipping</span><span id="bShip"></span></div>
      <div class="row tot"><span>Total</span><span id="bTot"></span></div>
      <a class="btn full" href="checkout.html" data-cursor="Checkout">Checkout securely</a>
      <p class="assure">The Fit Promise · Free exchanges · Or 4 payments of <span id="bKl"></span></p>
    </div>
  </aside>
  <div class="toast" id="toast"></div>
  <div class="cursor" id="cursor"><span></span></div>`);

  function renderBag() {
    const b = read(), t = ppBag.totals();
    const c = $('#bagc'); if (c) c.textContent = t.count;
    const box = $('#bagItems'); if (!box) return;
    box.innerHTML = b.length ? b.map((i, k) => { const p = P.find(x => x.id === i.id); if (!p) return '';
      return `<div class="bi"><div class="bi-im"><img src="${p.img}" alt=""></div><div class="bi-t"><b>${p.name}</b><span>${p.colours[i.colour] ? p.colours[i.colour][0] : ''} · ${i.size}</span>
      <div class="qty"><button data-k="${k}" data-d="-1">−</button><em>${i.qty}</em><button data-k="${k}" data-d="1">+</button></div></div><div class="bi-p">${money(p.price * i.qty)}</div></div>`; }).join('')
      : `<div class="bag-empty"><p>Your bag is empty.</p><p class="muted">Everyone starts somewhere. Start with our best seller.</p><a class="btn" href="product.html?p=everyday-legging">Shop the Everyday Legging</a></div>`;
    const pct = Math.min(100, 100 - t.toFree / FREE_SHIP * 100);
    $('#shipMsg').innerHTML = !t.count ? 'Free shipping on orders over <b>$100</b>' : t.toFree > 0 ? `You're <b>${money(t.toFree)}</b> away from free shipping` : '<b>You’ve unlocked free shipping.</b> Nice.';
    $('#shipBar').style.width = (t.count ? pct : 0) + '%';
    $('#bSub').textContent = money(t.sub); $('#bShip').textContent = t.ship ? money(t.ship) : (t.count ? 'Free' : '—');
    $('#bBundleRow').style.display = t.bundle ? '' : 'none'; $('#bBundle').textContent = '−' + money(t.bundle);
    $('#bTot').textContent = money(t.total); $('#bKl').textContent = money(t.total / 4);
    // upsell: complete the set
    const have = new Set(b.map(i => i.id)); const sug = P.filter(p => !have.has(p.id)).slice(0, 2);
    $('#bagUp').innerHTML = b.length && sug.length ? `<p class="label">${t.styles < 3 ? `Add ${3 - t.styles} more style${3 - t.styles > 1 ? 's' : ''} and save 15%` : 'Pairs well with'}</p>` +
      sug.map(p => `<div class="up"><img src="${p.img}" alt=""><div><b>${p.name}</b><span>${money(p.price)}</span></div><button data-add="${p.id}">+ Add</button></div>`).join('') : '';
  }
  function openBag(v) { $('#bag').classList.toggle('open', v); $('#bagScrim').classList.toggle('on', v); document.documentElement.classList.toggle('bag-open', v); }
  window.ppOpenBag = openBag;
  document.addEventListener('click', e => {
    if (e.target.closest('#bagBtn')) { e.preventDefault(); openBag(true); }
    if (e.target.closest('#bagX') || e.target.id === 'bagScrim') openBag(false);
    const q = e.target.closest('.qty button'); if (q) { const b = read(); const k = +q.dataset.k; ppBag.set(k, b[k].qty + +q.dataset.d); }
    const a = e.target.closest('[data-add]'); if (a) ppBag.add(a.dataset.add, 'M', 0, 1, false);
    if (e.target.closest('#menuBtn')) document.body.classList.toggle('mnav-open');
  });
  renderBag();

  /* ---------- footer ---------- */
  if (!$('footer.site') && !document.body.hasAttribute('data-nofooter')) document.body.insertAdjacentHTML('beforeend', `
  <section class="trust">
    <div><b>The Fit Promise</b><span>Doesn’t fit? Free exchange. No forms, no fuss.</span></div>
    <div><b>Shot on real people</b><span>No filters. What you see is what arrives.</span></div>
    <div><b>Still soft at month six</b><span>Fabrics tested for real training, wash after wash.</span></div>
    <div><b>Real people reply</b><span>Ask us anything about fit. We answer within a day.</span></div>
  </section>
  <footer class="site">
    <div class="cols">
      <div><img src="assets/logo/stacked-cream.png" alt="Protein & Prayers"><p class="fnote">Training wear for every body. Built for the lift. Made for calm.</p>
        <form class="fjoin" onsubmit="event.preventDefault();ppToast('Welcome in. Your first training note is on its way.')"><input type="email" placeholder="Join the Saturday Training Club" required><button>Join</button></form></div>
      <div><h4>Shop</h4><ul><li><a href="shop.html?c=women">Women</a></li><li><a href="shop.html?c=men">Men</a></li><li><a href="shop.html">Shop all</a></li><li><a href="fit-finder.html">Fit Finder</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="size-guide.html">Size guide</a></li><li><a href="shipping-returns.html">Shipping &amp; returns</a></li><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h4>Brand</h4><ul><li><a href="story.html">Our story</a></li><li><a href="community.html">Community</a></li><li>Instagram</li><li>hello@proteinandprayers.com</li></ul></div>
    </div>
    <div class="base"><span>© 2026 Protein &amp; Prayers</span><span>Design preview · not a live store</span></div>
  </footer>`);

  /* ---------- custom cursor ---------- */
  const cur = $('#cursor');
  if (matchMedia('(pointer:fine)').matches && cur) {
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => {
      if (document.documentElement.classList.contains('fb-on')) { cur.className = 'cursor hide'; return; }
      const t = e.target.closest('[data-cursor],a,button,.fig,.pcard');
      const label = t ? (t.dataset.cursor || (t.closest('.fig') ? 'Shop' : t.closest('.pcard') ? 'View' : '')) : '';
      cur.className = 'cursor' + (t ? ' big' : '') + (label ? ' label' : ''); cur.firstChild.textContent = label;
    });
  } else if (cur) cur.remove();

  /* ---------- split headlines into letters for reveals ---------- */
  document.querySelectorAll('[data-split]').forEach(el => {
    el.innerHTML = el.innerHTML.split(/(<br>)/).map(part => part === '<br>' ? part : part.split(' ').map(w => `<span class="w">${[...w].map(ch => `<span class="ch">${ch}</span>`).join('')}</span>`).join(' ')).join('');
  });
})();
