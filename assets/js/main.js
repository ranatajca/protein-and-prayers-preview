/* Protein & Prayers preview — motion + interactions */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = window.PP_PRODUCTS || [];
  const isMobile = () => matchMedia('(max-width:900px)').matches;

  // Toast + bag (preview only)
  let bag = 0;
  window.ppToast = (msg) => { const t = $('#toast'); if (!t) return; t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600); };
  window.ppAddToBag = (name) => { bag++; const c = $('#bagc'); if (c) c.textContent = bag; ppToast(name + ' added to bag'); };

  // Logo mark on garment
  window.ppMark = (p) => {
    const m = p.mk || { x: 60, y: 18, w: 9 };
    const src = m.light ? 'assets/logo/mark-cream.png' : 'assets/logo/mark-hunter.png';
    return `<img class="mk${m.light ? ' light' : ''}" src="${src}" alt="" style="left:${m.x}%;top:${m.y}%;width:${m.w}%;transform:translate(-50%,-50%)">`;
  };

  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scroll
  if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.ppLenis = lenis;
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -60 }); } }));
  }

  // Header shrink
  ScrollTrigger.create({ start: 80, onUpdate: s => $('#hdr') && $('#hdr').classList.toggle('small', s.scroll() > 80) });

  // Generic reveals
  $$('.rv').forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));

  /* ---------- HOME ---------- */
  if (document.body.dataset.page === 'home') {
    // Hero intro
    gsap.to('.hero h1 .line span', { y: 0, duration: 1.4, ease: 'power4.out', stagger: .12, delay: .2 });
    gsap.from('.hero .sub, .hero .btn, .hero .label', { opacity: 0, y: 20, duration: 1, delay: .7, stagger: .08 });
    const paths = $$('.hero .mark path');
    paths.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    gsap.to(paths, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: .25, delay: .3 });

    // Hero scroll: landscape drifts, gym fades in, copy lifts away, second line arrives
    const ht = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1 } });
    ht.to('.hero .sky', { scale: 1.25, yPercent: 8, ease: 'none' }, 0)
      .to('.hero .copy', { y: -140, opacity: 0, ease: 'none' }, 0)
      .to('.hero .mark', { y: -220, opacity: 0, rotate: -4, ease: 'none' }, 0)
      .to('.hero .scroll-cue', { opacity: 0 }, 0)
      .to('.hero .people', { opacity: 1, scale: 1.08, ease: 'none' }, .25)
      .to('.hero .shade', { background: 'linear-gradient(90deg,rgba(22,36,23,.55),rgba(22,36,23,.55))' }, .3)
      .to('.hero .second', { opacity: 1, ease: 'none' }, .55)
      .from('.hero .second p', { y: 60, ease: 'none' }, .55);

    // Meaning words slide in opposite directions
    $$('.meaning .word').forEach(w => gsap.fromTo(w, { xPercent: +w.dataset.x }, { xPercent: -w.dataset.x, ease: 'none', scrollTrigger: { trigger: '.meaning', start: 'top bottom', end: 'bottom top', scrub: 1 } }));

    // Story beats (pinned)
    const beats = $$('.story .beat'), dots = $$('.story .progress i');
    gsap.to('.story .photo img', { yPercent: -8, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.story', start: 'top top', end: 'bottom bottom', scrub: 1 } });
    const st = gsap.timeline({ scrollTrigger: { trigger: '.story', start: 'top top', end: 'bottom bottom', scrub: .8,
      onUpdate: s => { const i = Math.min(beats.length - 1, Math.floor(s.progress * beats.length)); dots.forEach((d, k) => d.classList.toggle('on', k <= i)); } } });
    beats.forEach((b, i) => {
      st.fromTo(b, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 }, i * 2);
      if (i < beats.length - 1) st.to(b, { opacity: 0, y: -50, duration: 1 }, i * 2 + 1.4);
    });

    // Fit: horizontal scroll
    const track = $('#fitTrack');
    if (track) {
      const dist = () => track.scrollWidth - innerWidth;
      gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.fit', start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true } });
      $$('.fit .card img').forEach(img => gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.fit', start: 'top top', end: 'bottom bottom', scrub: 1 } }));
    }

    // Gallery parallax
    $$('.gal img[data-par]').forEach(img => gsap.fromTo(img, { yPercent: 0 }, { yPercent: +img.dataset.par, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } }));
    gsap.to('.gal .badge', { rotate: 200, ease: 'none', scrollTrigger: { trigger: '.honest', start: 'top bottom', end: 'bottom top', scrub: 1 } });

    // Unboxing: pieces fly together
    $$('.unbox .pc').forEach(pc => { const [x, y, r] = pc.dataset.from.split(',').map(Number);
      gsap.fromTo(pc, { xPercent: x * 2, yPercent: y * 2, rotate: r * 2, opacity: 0 }, { xPercent: 0, yPercent: 0, rotate: r, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.unbox', start: 'top 70%', end: 'center center', scrub: 1 } }); });

    gsap.from('.club .bigmark', { scale: .7, rotate: -8, ease: 'none', scrollTrigger: { trigger: '.club', start: 'top bottom', end: 'bottom top', scrub: 1 } });

    lineup();
  }

  /* ---------- LINE-UP CAROUSEL (from the reference video) ---------- */
  function lineup() {
    const stage = $('#stage'); if (!stage || !P.length) return;
    let active = 0, size = 'M', colour = 0, busy = false;
    const figs = P.map((p, i) => {
      const f = document.createElement('div'); f.className = 'fig'; f.dataset.i = i;
      f.innerHTML = `<img class="model" src="${p.img}" alt="${p.name} on a model">${ppMark(p)}`;
      f.addEventListener('click', () => { if (i !== active) go(i); else location.href = 'product.html?p=' + p.id; });
      stage.appendChild(f); return f;
    });
    const slot = (d) => {
      const m = isMobile();
      if (d === 0) return { left: m ? 52 : 58, scale: 1, z: 10, opacity: 1, b: 0 };
      if (d === 1) return { left: m ? 16 : 30, scale: .64, z: 6, opacity: 1, b: 0 };
      if (d === 2) return { left: m ? -10 : 13, scale: .54, z: 5, opacity: m ? 0 : 1, b: 0 };
      if (d === 3) return { left: m ? -10 : 0, scale: .48, z: 4, opacity: 0, b: 0 };
      if (d === -1) return { left: 108, scale: .9, z: 7, opacity: 0, b: 0 };
      return { left: -15, scale: .45, z: 1, opacity: 0, b: 0 };
    };
    const place = (instant) => {
      figs.forEach((f, i) => {
        let d = (i - active + P.length) % P.length; if (d === P.length - 1) d = -1;
        const s = slot(d);
        f.style.zIndex = s.z;
        gsap.to(f, { left: s.left + '%', xPercent: -50, scale: s.scale, opacity: s.opacity, duration: instant ? 0 : 1.1, ease: 'power3.inOut' });
      });
    };
    const fill = (instant) => {
      const p = P[active];
      const set = () => {
        $('#pName').innerHTML = `<span>${p.name}</span>`;
        $('#pPrice').textContent = '$' + p.price; $('#pAddPrice').textContent = '$' + p.price;
        $('#pLine').textContent = p.line; $('#pDesc').textContent = p.desc;
        $('#pLink').href = 'product.html?p=' + p.id;
        $('#pSizes').innerHTML = ['XS','S','M','L','XL','2XL','3XL'].map(s => `<button class="${s === size ? 'on' : ''}">${s}</button>`).join('');
        colour = 0; $('#pColName').textContent = p.colours[0][0];
        $('#pCols').innerHTML = p.colours.map((c, k) => `<button class="${k ? '' : 'on'}" title="${c[0]}" style="background:${c[1]}"></button>`).join('');
        $('#count').textContent = String(active + 1).padStart(2, '0') + ' / ' + String(P.length).padStart(2, '0');
      };
      if (instant) return set();
      gsap.timeline()
        .to('#lu .swap', { opacity: 0, y: -14, duration: .35, stagger: .04, ease: 'power2.in' })
        .add(set)
        .fromTo('#lu .swap', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: 'power3.out' });
    };
    const go = (i) => { if (busy) return; busy = true; active = (i + P.length) % P.length; place(); fill(); setTimeout(() => busy = false, 700); };
    $('#next').onclick = () => go(active + 1);
    $('#prev').onclick = () => go(active - 1);
    $('#pSizes').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') { size = e.target.textContent; $$('#pSizes button').forEach(b => b.classList.toggle('on', b === e.target)); } });
    $('#pCols').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') { const k = [...e.target.parentNode.children].indexOf(e.target); colour = k; $('#pColName').textContent = P[active].colours[k][0]; $$('#pCols button').forEach(b => b.classList.toggle('on', b === e.target)); } });
    $('#pAdd').onclick = () => ppAddToBag(P[active].name + ' · ' + size);
    addEventListener('keydown', e => { if (e.target.closest('input,textarea')) return; const r = stage.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { if (e.key === 'ArrowRight') go(active + 1); if (e.key === 'ArrowLeft') go(active - 1); } });
    let sx = null; stage.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    stage.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1)); sx = null; });
    addEventListener('resize', () => place(true));
    place(true); fill(true);
    gsap.from(figs, { y: 120, duration: 1.3, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '#lu', start: 'top 75%' } });
  }
})();
