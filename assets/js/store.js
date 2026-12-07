/* Shared store helpers: product cards, sample reviews, reveal animations. Loaded after layout.js. */
(function () {
  const P = window.PP_PRODUCTS || [];
  const LIFE = { 'summit-tee': 'lunge-db', 'everyday-legging': 'squat-window', 'summit-hoodie': 'hoodie-ball', 'grounded-crew': 'bench-pair', 'steady-set': 'squat-close', 'heavy-day-tee': 'deadlift', 'grace-pant': 'stretch', 'step-quarter-zip': 'lunge' };
  const META = { // sample merchandising data
    'summit-tee': { r: 4.9, n: 212, badge: 'Best seller', cat: 'Tops' }, 'everyday-legging': { r: 4.9, n: 486, badge: 'Most loved', cat: 'Bottoms' },
    'summit-hoodie': { r: 4.8, n: 158, badge: 'New', cat: 'Layers' }, 'grounded-crew': { r: 4.8, n: 97, badge: '', cat: 'Layers' },
    'steady-set': { r: 4.9, n: 131, badge: 'Fuller bust options', cat: 'Sets' }, 'heavy-day-tee': { r: 4.9, n: 74, badge: 'Sizes to 4XL', cat: 'Tops' },
    'grace-pant': { r: 4.8, n: 66, badge: 'New', cat: 'Bottoms' }, 'step-quarter-zip': { r: 4.7, n: 52, badge: '', cat: 'Layers' }
  };
  P.forEach(p => { p.life = 'assets/img/' + (LIFE[p.id] || 'lunge') + '.jpg'; Object.assign(p, META[p.id] || { r: 4.8, n: 40, badge: '', cat: 'Tops' }); });

  window.ppStars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));
  window.ppCard = (p) => `<a class="pc" href="product.html?p=${p.id}" data-cursor="View">
      <div class="im">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}<div class="fg"><img class="m" src="${p.img}" alt="${p.name} on a model" loading="lazy">${ppMark(p)}</div><img class="l" src="${p.life}" alt="" loading="lazy">
      <span class="quick" data-quick="${p.id}">Quick add · M</span></div>
      <div class="meta"><b>${p.name}</b><span>$${p.price}</span></div>
      <div class="sub"><span><span class="stars">${ppStars(p.r)}</span> ${p.r} (${p.n})</span><span class="dots">${p.colours.map(c => `<i style="background:${c[1]}"></i>`).join('')}</span></div></a>`;
  document.addEventListener('click', e => { const q = e.target.closest('[data-quick]'); if (q) { e.preventDefault(); e.stopPropagation(); ppBag.add(q.dataset.quick, 'M'); } }, true);

  window.PP_REVIEWS = [
    { t: 'Finally, leggings that don’t feel like plastic', b: 'I train five days a week and these are the first leggings that don’t dig in when I squat. Soft, thick, and they stay put.', who: 'Danielle R.', fit: 'Fits true to size', s: 'Everyday Legging · L' },
    { t: 'The tee I steal from my own drawer', b: 'Room in the shoulders, long enough to cover the waistband, and it still feels soft after a month of washing.', who: 'Marcus T.', fit: 'Fits true to size', s: 'Summit Tee · XL' },
    { t: 'Made for a real bust', b: 'I’ve given up on sports bras before. This one holds through deadlifts without squeezing the life out of me.', who: 'Priya S.', fit: 'Fits true to size', s: 'Steady Set · 2XL' },
    { t: 'Looks exactly like the photos', b: 'No surprises when it arrived. Same colour, same fit, same everything. That almost never happens.', who: 'Jen K.', fit: 'Slightly relaxed', s: 'Summit Hoodie · M' },
    { t: 'Big guy approved', b: 'Most gym tees ride up on me. This one doesn’t. I ordered two more colours the same week.', who: 'Omar H.', fit: 'Fits true to size', s: 'Heavy Day Tee · 3XL' },
    { t: 'Wear it all day', b: 'Gym at six, school run at eight, office at nine. Nobody knows I trained in it.', who: 'Lauren B.', fit: 'Fits true to size', s: 'Grace Wide-Leg · S' }
  ];
  window.ppReviewCards = (list) => list.map(r => `<div class="rcard rv"><div class="stars">★★★★★</div><h4>${r.t}</h4><p>${r.b}</p><span class="fit">${r.fit}</span>
      <div class="who"><span><b>${r.who}</b> · <span class="verified">✓ Verified buyer</span></span><span>${r.s}</span></div></div>`).join('');

  // Reveal + parallax helpers for every page
  window.addEventListener('load', () => {
    if (!window.gsap) return; gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('.phero img').forEach(img => gsap.to(img, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top top', end: 'bottom top', scrub: 1 } }));
    document.querySelectorAll('.phero h1[data-split] .ch').length && gsap.from('.phero h1[data-split] .ch', { yPercent: 110, opacity: 0, rotate: 8, duration: 1.1, stagger: .025, ease: 'power4.out', delay: .15 });
    document.querySelectorAll('[data-split]:not(.phero h1)').forEach(h => gsap.from(h.querySelectorAll('.ch'), { yPercent: 100, opacity: 0, duration: .9, stagger: .018, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
    document.querySelectorAll('.rv').forEach(el => { if (getComputedStyle(el).opacity === '0') gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }); });
    document.querySelectorAll('[data-par]').forEach(img => gsap.fromTo(img, { yPercent: 0 }, { yPercent: +img.dataset.par, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } }));
    document.querySelectorAll('.chapter .ph img').forEach(img => gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.closest('.chapter'), start: 'top bottom', end: 'bottom top', scrub: 1 } }));
    document.querySelectorAll('[data-count]').forEach(el => { const n = +el.dataset.count; const o = { v: 0 }; gsap.to(o, { v: n, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => el.textContent = Math.round(o.v).toLocaleString() + (el.dataset.suffix || '') }); });
  });
  // SVG filter for hover ripple on images
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><filter id="pp-ripple"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="3" result="n"><animate attributeName="baseFrequency" dur="6s" values="0.012 0.03;0.02 0.05;0.012 0.03" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="0"><animate id="rpA" attributeName="scale" begin="indefinite" dur=".01s" to="0" fill="freeze"/></feDisplacementMap></filter></svg>`);
  // ripple: animate displacement scale on hover
  const disp = document.querySelector('#pp-ripple feDisplacementMap'); let rs = 0, rt = 0;
  window.ppRipple = v => rt = v;
  (function rl() { rs += (rt - rs) * .08; disp && disp.setAttribute('scale', rs.toFixed(2)); requestAnimationFrame(rl); })();
  document.addEventListener('mouseover', e => { const r = e.target.closest('[data-ripple]'); document.querySelectorAll('.ripple').forEach(x => x !== r && x.classList.remove('ripple')); if (r) { r.classList.add('ripple'); rt = 26; } else rt = 0; });
})();
