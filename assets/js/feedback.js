/* Click-anywhere feedback pins, shared through Supabase. */
(function () {
  const CFG = window.PP_FEEDBACK || {};
  const shared = !!(CFG.url && CFG.key);
  const API = shared ? CFG.url + '/rest/v1/feedback' : null;
  const H = shared ? { apikey: CFG.key, 'Content-Type': 'application/json' } : {};
  const PAGE = (location.pathname.split('/').pop() || 'index.html') + (new URLSearchParams(location.search).get('p') ? '?p=' + new URLSearchParams(location.search).get('p') : '');
  const LS = 'pp-fb-local';
  let items = [], on = false, hoverEl = null, pop = null, showDone = true;

  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const when = t => { const d = new Date(t); return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); };

  // ---- storage
  async function load() {
    if (shared) {
      try { const r = await fetch(`${API}?page=eq.${encodeURIComponent(PAGE)}&order=created_at.asc`, { headers: H }); if (r.ok) { items = await r.json(); render(); return; } } catch (e) {}
    }
    items = JSON.parse(localStorage.getItem(LS) || '[]').filter(i => i.page === PAGE); render();
  }
  async function save(row) {
    if (shared) {
      const r = await fetch(API, { method: 'POST', headers: { ...H, Prefer: 'return=representation' }, body: JSON.stringify(row) });
      if (!r.ok) throw new Error('Could not save (' + r.status + ')');
      return (await r.json())[0];
    }
    const it = { ...row, id: 'l' + Date.now(), created_at: new Date().toISOString(), resolved: false };
    const all = JSON.parse(localStorage.getItem(LS) || '[]'); all.push(it); localStorage.setItem(LS, JSON.stringify(all)); return it;
  }
  async function setResolved(id, v) {
    if (shared) await fetch(`${API}?id=eq.${id}`, { method: 'PATCH', headers: H, body: JSON.stringify({ resolved: v }) });
    else { const all = JSON.parse(localStorage.getItem(LS) || '[]'); all.forEach(i => { if (i.id === id) i.resolved = v; }); localStorage.setItem(LS, JSON.stringify(all)); }
    const it = items.find(i => i.id === id); if (it) it.resolved = v; render();
  }

  // ---- selectors
  function selectorFor(el) {
    const parts = [];
    while (el && el.nodeType === 1 && el !== document.body) {
      if (el.id && !el.id.startsWith('fb')) { parts.unshift('#' + CSS.escape(el.id)); break; }
      let i = 1, s = el; while ((s = s.previousElementSibling)) i++;
      parts.unshift(el.tagName.toLowerCase() + ':nth-child(' + i + ')');
      el = el.parentElement;
    }
    if (!parts.length || !parts[0].startsWith('#')) parts.unshift('body');
    return parts.join(' > ');
  }
  function describe(el) {
    const t = (el.getAttribute('alt') || el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ');
    const tag = el.tagName === 'IMG' ? 'Image' : el.tagName === 'BUTTON' || el.tagName === 'A' ? 'Button' : /^H\d$/.test(el.tagName) ? 'Heading' : el.tagName === 'P' ? 'Text' : 'Section';
    return tag + (t ? ' · ' + t.slice(0, 34) + (t.length > 34 ? '…' : '') : '');
  }

  // ---- UI
  const dock = document.createElement('div'); dock.className = 'fb-dock';
  dock.innerHTML = `<button class="fb-btn alt" id="fbList">Comments <span class="fb-count" id="fbCount">0</span></button><button class="fb-btn main" id="fbToggle"><span class="dot"></span><span id="fbLabel">Leave feedback</span></button>`;
  const banner = document.createElement('div'); banner.className = 'fb-banner'; banner.textContent = 'Click anything on the page to leave a comment · Esc to stop';
  const hov = document.createElement('div'); hov.className = 'fb-hover'; hov.innerHTML = '<span></span>';
  const layer = document.createElement('div'); layer.className = 'fb-layer';
  const panel = document.createElement('aside'); panel.className = 'fb-panel';
  panel.innerHTML = `<header><b>Feedback</b><button id="fbClose">×</button></header>
    <div class="tabs"><label><input type="checkbox" id="fbShowDone" checked> Show resolved</label><label><input type="checkbox" id="fbShowPins" checked> Show pins</label></div>
    <ul id="fbItems"></ul><div class="foot">${shared ? 'Shared · everyone with this link sees these comments' : 'Saved in this browser only'}</div>`;
  document.body.append(layer, hov, banner, dock, panel);

  const setMode = v => { on = v; document.documentElement.classList.toggle('fb-on', v); document.getElementById('fbLabel').textContent = v ? 'Done' : 'Leave feedback'; if (!v) { hoverEl = null; closePop(); } };
  document.getElementById('fbToggle').onclick = e => { e.stopPropagation(); setMode(!on); };
  document.getElementById('fbList').onclick = e => { e.stopPropagation(); panel.classList.toggle('open'); };
  document.getElementById('fbClose').onclick = () => panel.classList.remove('open');
  document.getElementById('fbShowDone').onchange = e => { showDone = e.target.checked; render(); };
  document.getElementById('fbShowPins').onchange = e => document.documentElement.classList.toggle('fb-hide', !e.target.checked);
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (pop) closePop(); else setMode(false); } });

  const ours = el => el.closest('.fb-dock,.fb-pop,.fb-panel,.fb-pin');
  document.addEventListener('mousemove', e => {
    if (!on || pop) return; const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || ours(el)) { hov.style.display = 'none'; return; }
    hov.style.display = ''; hoverEl = el; const r = el.getBoundingClientRect();
    Object.assign(hov.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    hov.firstChild.textContent = describe(el);
  }, true);

  ['click', 'pointerdown', 'mousedown', 'touchstart'].forEach(type => document.addEventListener(type, e => {
    if (!on || ours(e.target)) return;
    e.preventDefault(); e.stopPropagation();
    if (type !== 'click') return;
    const el = document.elementFromPoint(e.clientX, e.clientY); if (!el || ours(el)) return;
    const r = el.getBoundingClientRect();
    const draft = { page: PAGE, selector: selectorFor(el), x_pct: (e.clientX - r.left) / Math.max(1, r.width), y_pct: (e.clientY - r.top) / Math.max(1, r.height), doc_x: e.clientX + scrollX, doc_y: e.clientY + scrollY, vw: innerWidth, _label: describe(el) };
    openNew(draft, e.clientX, e.clientY);
  }, { capture: true, passive: false }));

  function place(p, x, y) { const w = 320, h = 260; p.style.left = Math.min(innerWidth - w - 12, Math.max(12, x + 14)) + 'px'; p.style.top = Math.min(innerHeight - h - 12, Math.max(12, y + 14)) + 'px'; }
  function closePop() { if (pop) { pop.remove(); pop = null; } layer.querySelectorAll('.fb-pin.new').forEach(n => n.remove()); }

  function openNew(d, x, y) {
    closePop();
    const ghost = document.createElement('div'); ghost.className = 'fb-pin new'; ghost.textContent = '+'; ghost.style.left = x + 'px'; ghost.style.top = y + 'px'; layer.appendChild(ghost);
    pop = document.createElement('div'); pop.className = 'fb-pop';
    pop.innerHTML = `<div class="h"><span>${esc(d._label)}</span><span>New comment</span></div>
      <input id="fbName" placeholder="Your name" value="${esc(localStorage.getItem('pp-fb-name') || '')}">
      <textarea id="fbText" placeholder="What would you change here?"></textarea>
      <div class="row"><button id="fbCancel">Cancel</button><button class="go" id="fbPost">Post</button></div>`;
    document.body.appendChild(pop); place(pop, x, y);
    setTimeout(() => (localStorage.getItem('pp-fb-name') ? pop.querySelector('#fbText') : pop.querySelector('#fbName')).focus(), 30);
    pop.querySelector('#fbCancel').onclick = closePop;
    pop.querySelector('#fbPost').onclick = async () => {
      const name = pop.querySelector('#fbName').value.trim(), comment = pop.querySelector('#fbText').value.trim();
      if (!comment) { pop.querySelector('#fbText').focus(); return; }
      localStorage.setItem('pp-fb-name', name);
      const btn = pop.querySelector('#fbPost'); btn.textContent = 'Posting…'; btn.disabled = true;
      try { const { _label, ...row } = d; const saved = await save({ ...row, name: name || 'Guest', comment }); items.push(saved); closePop(); render(); flash('Comment posted'); }
      catch (err) { btn.textContent = 'Post'; btn.disabled = false; alertInPop(err.message); }
    };
  }
  function alertInPop(m) { const p = pop && pop.querySelector('.h span:last-child'); if (p) { p.textContent = m; p.style.color = '#370101'; } }
  function flash(m) { if (window.ppToast) ppToast(m); }

  function openView(it, n, x, y) {
    closePop();
    pop = document.createElement('div'); pop.className = 'fb-pop';
    pop.innerHTML = `<div class="h"><span>#${n}${it.resolved ? ' · resolved' : ''}</span><span>${esc(when(it.created_at))}</span></div>
      <div class="meta"><b>${esc(it.name || 'Guest')}</b></div><div class="body">${esc(it.comment)}</div>
      <div class="row"><button id="fbX">Close</button><button class="${it.resolved ? '' : 'res'}" id="fbRes">${it.resolved ? 'Reopen' : 'Mark resolved'}</button></div>`;
    document.body.appendChild(pop); place(pop, x, y);
    pop.querySelector('#fbX').onclick = closePop;
    pop.querySelector('#fbRes').onclick = async () => { await setResolved(it.id, !it.resolved); closePop(); };
  }

  // ---- pins follow their element every frame (works with sticky/parallax sections)
  function anchor(it) {
    let el = null; try { el = it.selector ? document.querySelector(it.selector) : null; } catch (e) {}
    if (el) { const r = el.getBoundingClientRect(); if (r.width || r.height) return { x: r.left + it.x_pct * r.width, y: r.top + it.y_pct * r.height, vis: r.bottom > 0 && r.top < innerHeight }; }
    return { x: it.doc_x - scrollX, y: it.doc_y - scrollY, vis: true };
  }
  function render() {
    const list = items.filter(i => showDone || !i.resolved);
    document.getElementById('fbCount').textContent = items.filter(i => !i.resolved).length;
    layer.querySelectorAll('.fb-pin:not(.new)').forEach(n => n.remove());
    list.forEach(it => {
      const n = items.indexOf(it) + 1;
      const pin = document.createElement('div'); pin.className = 'fb-pin' + (it.resolved ? ' done' : ''); pin.textContent = n; pin._it = it;
      pin.title = (it.name || 'Guest') + ': ' + it.comment;
      pin.onclick = e => { e.stopPropagation(); openView(it, n, e.clientX, e.clientY); };
      layer.appendChild(pin);
    });
    const ul = document.getElementById('fbItems');
    ul.innerHTML = list.length ? '' : `<div class="empty">No comments on this page yet.<br><br>Press <b>Leave feedback</b>, then click any part of the page (a photo, a headline, a button) and type what you'd change.</div>`;
    list.forEach(it => {
      const n = items.indexOf(it) + 1, li = document.createElement('li'); if (it.resolved) li.className = 'done';
      li.innerHTML = `<span class="n">${n}</span><div><div class="c">${esc(it.comment)}</div><div class="m">${esc(it.name || 'Guest')} · ${esc(when(it.created_at))}${it.resolved ? ' · resolved' : ''}</div></div>`;
      li.onclick = () => {
        let el = null; try { el = document.querySelector(it.selector); } catch (e) {}
        const target = el ? el.getBoundingClientRect().top + scrollY - innerHeight / 3 : it.doc_y - innerHeight / 3;
        if (window.ppLenis) ppLenis.scrollTo(Math.max(0, target)); else scrollTo({ top: target, behavior: 'smooth' });
        if (innerWidth < 900) panel.classList.remove('open');
      };
      ul.appendChild(li);
    });
  }
  (function tick() {
    layer.querySelectorAll('.fb-pin:not(.new)').forEach(p => { const a = anchor(p._it); p.style.left = a.x + 'px'; p.style.top = a.y + 'px'; p.style.visibility = a.vis ? 'visible' : 'hidden'; });
    requestAnimationFrame(tick);
  })();

  load();
  if (shared) setInterval(load, 20000); // pick up new comments from others
})();
