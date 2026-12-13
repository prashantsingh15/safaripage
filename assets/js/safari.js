document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const M = window.Motion;
  const ok = !!(M && M.animate && M.inView) && !reduce;
  if (!ok) document.documentElement.classList.add('no-motion');
  const EASE = [0.22, 1, 0.36, 1];
  $('#yr').textContent = new Date().getFullYear();

  const toast = $('#toast'); let tT;
  const say = m => { toast.textContent = m; toast.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => toast.classList.remove('show'), 3200); };

  /* ---------------- data ---------------- */
  const ico = {
    bed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/></svg>',
    user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-3.5 3.7-5.5 7-5.5s6 2 7 5.5"/></svg>',
    size:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/></svg>',
    arr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  // duplicate marquee content for seamless loop
  const mq = $('#mq'); mq.innerHTML += mq.innerHTML;

  /* ---------------- smooth scroll ---------------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }
  const goTo = sel => {
    const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -90 }); else scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2 || !$(id)) return;
    e.preventDefault(); closeAll();
    goTo(a.hasAttribute('data-book') ? '#rooms' : id);
  });

  /* ---------------- nav ---------------- */
  const nav = $('#nav'), totop = $('#totop'), prog = $('#progress'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 30);
    if (y > 400 && y > lastY + 6 && !document.querySelector('.mega.open,.drawer.open')) nav.classList.add('hide');
    else if (y < lastY - 6 || y < 400) nav.classList.remove('hide');
    totop.classList.toggle('show', y > 700);
    if (!ok) { const m = document.documentElement.scrollHeight - innerHeight; prog.style.transform = `scaleX(${m > 0 ? y / m : 0})`; }
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  totop.addEventListener('click', () => lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' }));


  /* =================================================================
     SAFARI PROPERTIES — data.json → mega menu, mobile menu,
     accommodation slider and View Detail popup
     ================================================================= */
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const SV = {
    pin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
    go:'<svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 6l6 6-6 6"/></svg>',
    region:{
      kenya:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 20h18M12 20v-7M12 13c-4.5 0-7.5-1.3-7.5-3s3-3 7.5-3 7.5 1.3 7.5 3-3 3-7.5 3z"/></svg>',
      tanzania:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 19l6-9 4 5 3-4 7 8z"/><circle cx="17" cy="6" r="2"/></svg>',
      india:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20c0-6 3-9 8-9s8 3 8 9M8 11V7l4-3 4 3v4M12 4V2"/></svg>',
      'southern-africa':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 17c3-2 6-2 9 0s6 2 9 0M3 12c3-2 6-2 9 0s6 2 9 0"/><circle cx="12" cy="5" r="2"/></svg>'
    },
    amen:{
      wifi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1"/></svg>',
      food:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 2v9M4 2v6a3 3 0 0 0 6 0V2M7 11v11M17 2c-2 2-3 5-3 8h3v12"/></svg>',
      ac:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1L19.1 4.9M9 4l3 3 3-3M9 20l3-3 3 3"/></svg>',
      pool:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 18c2 1.3 4 1.3 6 0s4-1.3 6 0 4 1.3 6 0M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8"/></svg>',
      roomservice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
      gamedrive:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 15h20v-3.5l-2.5-1-2-3.5H7.5L6 10.5l-4 1z"/><circle cx="7" cy="16" r="2"/><circle cx="17" cy="16" r="2"/></svg>',
      spa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21c-5 0-9-3-9-7 3 0 6 1 9 4 3-3 6-4 9-4 0 4-4 7-9 7zM12 18c-2-3-2-7 0-11 2 4 2 8 0 11z"/></svg>',
      transfer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5z"/></svg>',
      bath:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M6 20l-1 2M18 20l1 2"/></svg>'
    }
  };
  const frame = (src, alt, cls = '') => `<div class="frame ${cls}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" draggable="false" onerror="this.classList.add('img-fail')"></div>`;

  // load data.json (falls back to the built-in copy if the browser blocks the request)
  async function loadData(){
    try {
      const r = await fetch("assets/data/data.json", { cache: "no-cache" });
      if (!r.ok) throw new Error(r.status);
      return await r.json();
    } catch (err) {
      console.warn('Fairmont Club safari: data.json could not be loaded (' + err.message + '). Using the built-in copy. Serve the folder with a local web server to use data.json.');
      return JSON.parse($('#data-fallback').textContent);
    }
  }
  let DATA = null, PROPS = [], REGIONS = [], byId = {}, accById = {};
  let filterState = { type: 'all', id: null };
  let activeRegion = null;

  /* ---------- mega menu ---------- */
  const megaMain = $('#megaMain'), tabsEl = $('#megaTabs'), tabInd = $('#tabInd');
  const propItem = (pr, n) => `<button type="button" class="prop" data-prop="${pr.id}" style="--n:${n}">
      <span class="pt">${frame(pr.image, '')}</span>
      <span><b>${esc(pr.name)}</b><small>${esc(pr.location)}, ${esc(pr.country)}</small></span>${SV.go}</button>`;
  function moveInd(){ const t = $('.tab[aria-selected=true]', tabsEl); if (!t) return; tabInd.style.height = t.offsetHeight + 'px'; tabInd.style.transform = `translateY(${t.offsetTop}px)`; }
  function showRegion(id, animate = true){
    activeRegion = id;
    $$('.tab', tabsEl).forEach(t => t.setAttribute('aria-selected', t.dataset.region === id));
    moveInd();
    const rg = REGIONS.find(r => r.id === id), list = PROPS.filter(p => p.region === id);
    const feat = list.find(p => p.featured) || list[0];
    megaMain.classList.remove('search');
    megaMain.innerHTML = `
      <div class="mm-head"><div><h3>${esc(rg.name)}</h3><p>${esc(rg.tagline)}</p></div>
        <button type="button" class="view-all" data-region-filter="${rg.id}">View all ${esc(rg.name)} stays ${SV.arr}</button></div>
      <div class="prop-grid">${list.map((p, n) => propItem(p, n)).join('')}</div>
      <button type="button" class="mega-feature" data-prop="${feat.id}" style="--n:${list.length}">
        ${frame(feat.image, '')}<span class="tag">Featured stay</span>
        <b>${esc(feat.name)}</b><small>${esc(feat.location)}, ${esc(feat.country)}</small><span class="ex">Explore stays ${SV.arr}</span></button>`;
    if (animate) { megaMain.classList.remove('swap'); void megaMain.offsetWidth; megaMain.classList.add('swap'); }
  }
  function megaSearch(q){
    q = q.trim().toLowerCase();
    if (!q) { showRegion(activeRegion || REGIONS[0].id); return; }
    const hits = PROPS.filter(p => (p.name + ' ' + p.location + ' ' + p.state + ' ' + p.country).toLowerCase().includes(q));
    megaMain.classList.add('search');
    megaMain.innerHTML = `<div class="mm-head"><div><h3>Results for “${esc(q)}”</h3><p>${hits.length ? 'Select a property to see its stays' : 'Try a park, lodge or country name'}</p></div></div>` +
      (hits.length ? `<div class="prop-grid">${hits.map((p, n) => propItem(p, n)).join('')}</div>` : `<p class="no-match">No properties match your search.</p>`);
  }
  function buildMega(){
    tabsEl.insertAdjacentHTML('beforeend', REGIONS.map(r => `<button type="button" class="tab" role="tab" data-region="${r.id}" aria-selected="false">
        <span class="ti">${SV.region[r.id] || SV.pin}</span><span><b>${esc(r.name)}</b><small>${esc(r.tagline)}</small></span>
        <svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></button>`).join(''));
    const tabs = $$('.tab', tabsEl);
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { $('#megaSearch').value = ''; showRegion(t.dataset.region); });
      t.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !$('#megaSearch').value && activeRegion !== t.dataset.region) showRegion(t.dataset.region); });
      t.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = tabs[(i + (e.key === 'ArrowDown' ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); n.click(); }
      });
    });
    showRegion(REGIONS[0].id, false);
    const onMegaInput = e => megaSearch(e.target.value);
    $('#megaSearch').addEventListener('input', onMegaInput);
    $('#megaSearch').addEventListener('search', onMegaInput);
  }

  /* ---------- mobile menu list ---------- */
  function buildDrawer(){
    $('#drawerList').innerHTML = REGIONS.map((r, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(r.name)}<span><svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 1l4 4 4-4"/></svg></span></summary>
      ${PROPS.filter(p => p.region === r.id).map((p, n) => propItem(p, n)).join('')}</details>`).join('');
    const filterDrawer = () => {
      const q = $('#drawerSearch').value.trim().toLowerCase(); let shown = 0;
      $$('#drawerList details').forEach((d, i) => {
        let any = 0;
        $$('.prop', d).forEach(a => { const pr = byId[a.dataset.prop]; const m = !q || (pr.name + ' ' + pr.location + ' ' + pr.country).toLowerCase().includes(q); a.hidden = !m; any += m ? 1 : 0; });
        d.hidden = !any; shown += any;
        if (q) { if (any) d.open = true; }
        else { d.hidden = false; d.open = (i === 0); }
      });
      $('#drawerEmpty').hidden = shown > 0;
    };
    $('#drawerSearch').addEventListener('input', filterDrawer);
    $('#drawerSearch').addEventListener('search', filterDrawer);
  }

  /* ---------- open / close menus ---------- */
  const mega = $('#mega'), propsBtn = $('#propsBtn'), dim = $('#navDim'), drawer = $('#drawer'), burger = $('#burger');
  const isOpen = () => mega.classList.contains('open') || drawer.classList.contains('open');
  const lock = on => { dim.classList.toggle('on', on); if (lenis) on ? lenis.stop() : lenis.start(); };
  function openMega(){ nav.classList.remove('hide'); mega.classList.add('open'); propsBtn.setAttribute('aria-expanded','true'); lock(true); requestAnimationFrame(moveInd); }
  function closeMega(){
    if (!mega.classList.contains('open')) return;
    mega.classList.remove('open'); propsBtn.setAttribute('aria-expanded','false'); lock(false);
    const ms = $('#megaSearch'); if (ms.value) { ms.value = ''; if (PROPS.length) showRegion(activeRegion, false); }
  }
  function openDrawer(){ nav.classList.remove('hide'); drawer.classList.add('open'); burger.setAttribute('aria-expanded','true'); burger.setAttribute('aria-label','Close menu'); lock(true); }
  function closeDrawer(){
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open'); burger.setAttribute('aria-expanded','false'); burger.setAttribute('aria-label','Open menu'); lock(false);
    const ds = $('#drawerSearch'); if (ds.value) { ds.value = ''; ds.dispatchEvent(new Event('input')); }
  }
  const closeAll = () => { closeMega(); closeDrawer(); };
  propsBtn.addEventListener('click', () => mega.classList.contains('open') ? closeMega() : openMega());
  burger.addEventListener('click', () => drawer.classList.contains('open') ? closeDrawer() : openDrawer());
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let hT; const navEl = $('#nav');
    propsBtn.addEventListener('pointerenter', () => { clearTimeout(hT); hT = setTimeout(openMega, 120); });
    navEl.addEventListener('pointerleave', () => { clearTimeout(hT); hT = setTimeout(closeMega, 280); });
    mega.addEventListener('pointerenter', () => clearTimeout(hT));
    propsBtn.addEventListener('pointerleave', () => { if (!mega.classList.contains('open')) clearTimeout(hT); });
  }
  dim.addEventListener('click', closeAll);
  addEventListener('resize', () => { if (innerWidth > 900) closeDrawer(); else closeMega(); moveInd(); });
  $$('[data-open-props]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); innerWidth > 900 ? openMega() : openDrawer(); }));

  /* ---------- accommodations: filter + render ---------- */
  const accTrack = $('#accTrack'), accFilters = $('#accFilters');
  function currentStays(){
    if (filterState.type === 'property') return byId[filterState.id].accommodations.map(a => ({ a, p: byId[filterState.id] }));
    if (filterState.type === 'region') return PROPS.filter(p => p.region === filterState.id).flatMap(p => p.accommodations.map(a => ({ a, p })));
    return PROPS.map(p => ({ a: p.accommodations[0], p }));                 // "All": the signature stay of every property
  }
  function renderFilters(){
    const chips = [`<button type="button" class="chip" data-chip="all" aria-pressed="${filterState.type === 'all'}">All properties</button>`]
      .concat(REGIONS.map(r => `<button type="button" class="chip" data-chip="region" data-id="${r.id}" aria-pressed="${filterState.type === 'region' && filterState.id === r.id}">${esc(r.name)}</button>`));
    if (filterState.type === 'property') chips.push(`<button type="button" class="chip prop-chip" data-chip="clear" aria-label="Clear ${esc(byId[filterState.id].name)} filter">${esc(byId[filterState.id].name)} <i aria-hidden="true">×</i></button>`);
    accFilters.innerHTML = chips.join('');
  }
  function renderStays(){
    const list = currentStays();
    const eb = $('#accEyebrow'), sub = $('#accSub');
    if (filterState.type === 'property') { const p = byId[filterState.id]; eb.textContent = `${p.location} · ${p.country}`; sub.textContent = `Showing ${list.length} stays at ${p.name}.`; }
    else if (filterState.type === 'region') { const r = REGIONS.find(x => x.id === filterState.id); eb.textContent = r.name; sub.textContent = `Showing ${list.length} stays across our ${r.name} properties.`; }
    else { eb.textContent = 'Recommended for you'; sub.textContent = 'Handpicked stays from every Fairmont Club International safari property.'; }
    renderFilters();
    accTrack.innerHTML = list.map(({ a, p }) => `
      <li class="room">
        <div class="room-in">
          <div class="frame">${`<img src="${esc(a.images[0])}" alt="${esc(a.name + ' at ' + p.name)}" loading="lazy" draggable="false" onerror="this.classList.add('img-fail')">`}</div>
          <div class="room-body">
            <span class="room-loc">${SV.pin}${esc(p.location)}, ${esc(p.country)}</span>
            <h3>${esc(a.name)}</h3>
            <small style="display:block;font-size:12.5px">${esc(p.name)}</small>
            <button type="button" class="view-btn" data-acc="${a.id}">View Detail <span>${SV.arr}</span></button>
          </div>
        </div>
      </li>`).join('');
    $('#accEmpty').hidden = list.length > 0;
    accTrack.scrollLeft = 0; sync();
    if (ok) M.animate($$('.room', accTrack).slice(0, 6), { opacity: [0, 1], y: [28, 0] }, { duration: .6, delay: M.stagger(0.06), ease: EASE });
  }
  function setFilter(type, id = null, scroll = true){
    filterState = { type, id };
    closeAll(); renderStays();
    if (scroll) setTimeout(() => goTo('#rooms'), 60);
  }
  accFilters.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    const t = c.dataset.chip;
    setFilter(t === 'region' ? 'region' : 'all', t === 'region' ? c.dataset.id : null, false);
  });
  // any property / region / "browse all" button anywhere on the page
  document.addEventListener('click', e => {
    const pr = e.target.closest('[data-prop]'); if (pr && byId[pr.dataset.prop]) { e.preventDefault(); closeDetail(true); setFilter('property', pr.dataset.prop); return; }
    const rg = e.target.closest('[data-region-filter]'); if (rg) { e.preventDefault(); setFilter('region', rg.dataset.regionFilter); return; }
    const al = e.target.closest('[data-filter-all]'); if (al) { e.preventDefault(); e.stopPropagation(); setFilter('all'); return; }
    const vb = e.target.closest('.view-btn'); if (vb && !moved) openDetail(vb.dataset.acc, vb);
  }, true);

  /* ---------- View Detail popup ---------- */
  const dm = $('#detail'), dmTrack = $('#dmTrack'), dmDots = $('#dmDots');
  let slide = 0, slides = 0, lastFocus = null;
  function goSlide(n){
    slide = (n + slides) % slides;
    dmTrack.style.transform = `translateX(${-slide * 100}%)`;
    $$('.frame', dmTrack).forEach((f, i) => f.classList.toggle('on', i === slide));
    $$('button', dmDots).forEach((d, i) => d.setAttribute('aria-current', i === slide));
    $('#dmCount').textContent = `${slide + 1} / ${slides}`;
  }
  function openDetail(accId, trigger){
    const a = accById[accId]; if (!a) return;
    const p = a._p;
    lastFocus = trigger || document.activeElement;
    slides = a.images.length;
    dmTrack.innerHTML = a.images.map((src, i) => frame(src, `${a.name} at ${p.name} — photo ${i + 1}`)).join('');
    dmDots.innerHTML = a.images.map((_, i) => `<button type="button" aria-label="Photo ${i + 1}"></button>`).join('');
    $$('button', dmDots).forEach((d, i) => d.addEventListener('click', () => goSlide(i)));
    $('#dmEyebrow').textContent = `${p.location} — ${p.state}, ${p.country}`;
    $('#dmTitle').innerHTML = `${esc(a.name)}<small>${esc(p.name)}</small>`;
    $('#dmAddr').textContent = p.address;
    $('#dmDesc').textContent = a.description;
    $('#dmAmen').innerHTML = a.amenities.map(k => `<li>${SV.amen[k] || ''}${esc(DATA.amenityLabels[k] || k)}</li>`).join('');
    const related = PROPS.filter(x => x.id !== p.id && x.region === p.region).slice(0, 3);
    while (related.length < 3) { const extra = PROPS.find(x => x.id !== p.id && !related.includes(x)); if (!extra) break; related.push(extra); }
    $('#dmRelated').innerHTML = related.map(r => `<button type="button" class="rel" data-prop="${r.id}">
        ${frame(r.image, r.name).replace('</div>', `<span class="badge">${esc(r.location)}</span></div>`)}
        <span class="rel-body"><b>${esc(r.name)}</b><span>Explore ${SV.chev}</span></span></button>`).join('');
    goSlide(0);
    dm.hidden = false; document.body.classList.add('modal-open'); lenis && lenis.stop();
    requestAnimationFrame(() => requestAnimationFrame(() => dm.classList.add('open')));
    $('.dm-panel', dm).scrollTop = 0;
    setTimeout(() => $('#dmClose').focus({ preventScroll: true }), 60);
  }
  function closeDetail(silent){
    if (dm.hidden) return;
    dm.classList.remove('open'); document.body.classList.remove('modal-open');
    if (!isOpen()) lenis && lenis.start();
    setTimeout(() => { dm.hidden = true; }, 420);
    if (!silent && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $('#dmPrev').addEventListener('click', () => goSlide(slide - 1));
  $('#dmNext').addEventListener('click', () => goSlide(slide + 1));
  dm.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeDetail(); });
  // swipe on the photo
  let sx0 = null;
  $('#dmMedia').addEventListener('pointerdown', e => { if (!e.target.closest('button')) sx0 = e.clientX; });
  addEventListener('pointerup', e => { if (sx0 === null) return; const dx = e.clientX - sx0; sx0 = null; if (Math.abs(dx) > 40) goSlide(slide + (dx < 0 ? 1 : -1)); });
  // keyboard: Esc, arrows, focus trap
  document.addEventListener('keydown', e => {
    if (!dm.hidden) {
      if (e.key === 'Escape') { closeDetail(); return; }
      if (e.key === 'ArrowRight') goSlide(slide + 1);
      if (e.key === 'ArrowLeft') goSlide(slide - 1);
      if (e.key === 'Tab') {
        const f = $$('button, a[href], input', dm).filter(x => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
      return;
    }
    if (e.key === 'Escape' && isOpen()) { const wasMega = mega.classList.contains('open'); closeAll(); (wasMega ? propsBtn : burger).focus(); }
  });

  /* ---------- guest feedback columns ---------- */
  const GREVIEWS = 'https://share.google/KBZQv3YohAHCSkDyh';
  const GICON = '<svg class="rv-g" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A11.9 11.9 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"/></svg>';
  function buildReviews(){
    const list = DATA.testimonials || [], cols = $('#rvCols');
    if (!list.length) { cols.innerHTML = '<p class="rv-sub">Reviews coming soon.</p>'; return; }
    const star = on => `<svg class="${on ? '' : 'off'}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17l-5.9 3.2 1.2-6.6L2.5 9l6.6-.9z"/></svg>`;
        const initials = n => { const parts = n.split('&').map(x => x.trim()).filter(Boolean); return (parts.length > 1 ? parts.map(x => x[0]) : n.trim().split(/\s+/).map(w => w[0])).slice(0, 2).join('').toUpperCase(); };
    const card = (t, i) => `
      <a class="rv-card${i % 3 === 1 ? ' dark' : ''}" href="${esc(t.link || GREVIEWS)}" target="_blank" rel="noopener" aria-label="Read ${esc(t.name)}’s review on Google">
        <div class="rv-top">
          <div class="rv-stars" aria-label="Rated ${t.rating} out of 5">${[1,2,3,4,5].map(n => star(n <= t.rating)).join('')}</div>
          <span class="rv-q" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 7H6a3 3 0 0 0-3 3v4h4v4h3zM21 7h-4a3 3 0 0 0-3 3v4h4v4h3z"/></svg></span>
        </div>
        ${t.title ? `<h3>${esc(t.title)}</h3>` : ''}
        <p>${esc(t.text)}</p>
        <div class="rv-who">
          <span class="rv-av"><span aria-hidden="true">${esc(initials(t.name))}</span>${t.avatar ? `<img src="${esc(t.avatar)}" alt="${esc(t.name)}" loading="lazy" onerror="this.remove()">` : ''}</span>
          <span class="rv-name"><b>${esc(t.name)}</b><small>${GICON} Google review${t.when ? ' · ' + esc(t.when) : ''}</small></span><span class="rv-line" aria-hidden="true"></span>
        </div>
      </a>`;
    const nCols = innerWidth <= 600 ? 1 : innerWidth <= 900 ? 2 : 3;
    cols.dataset.n = nCols;
    const groups = Array.from({ length: nCols }, () => []);
    list.forEach((t, i) => groups[i % nCols].push(card(t, i)));
    cols.innerHTML = groups.map(g => `<div class="rv-col"><div class="rv-move">${g.join('')}<div aria-hidden="true" style="display:contents">${g.join('')}</div></div></div>`).join('');
  }
  addEventListener('resize', () => { if (!DATA) return; const n = innerWidth <= 600 ? 1 : innerWidth <= 900 ? 2 : 3; if (+$('#rvCols').dataset.n !== n) buildReviews(); });
  $('#rvCols').addEventListener('pointermove', e => { const c = e.target.closest('.rv-card'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });



  /* ---------------- jungle entrance ---------------- */
  const intro = $('#intro');
  if (intro) {
    const openIntro = () => { if (intro.classList.contains('open')) return; intro.classList.add('open'); document.documentElement.classList.remove('intro-on'); setTimeout(() => intro.remove(), 1500); };
    setTimeout(openIntro, 750); intro.addEventListener('click', openIntro);
  }

  /* ---------------- icons of the wild ---------------- */
  const icPanels = $$('.ic-panel');
  const icSet = el => icPanels.forEach(p => { const on = p === el; p.classList.toggle('on', on); p.setAttribute('aria-expanded', on); });
  icPanels.forEach((p, i) => {
    p.addEventListener('click', e => { if (!e.target.closest('.ic-cta')) icSet(p); });
    p.addEventListener('focus', () => icSet(p));
    p.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); icSet(p); }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); icPanels[(i + 1) % icPanels.length].focus(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); icPanels[(i - 1 + icPanels.length) % icPanels.length].focus(); }
    });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches && innerWidth > 900) {
      let t; p.addEventListener('pointerenter', () => { clearTimeout(t); t = setTimeout(() => icSet(p), 120); });
      p.addEventListener('pointerleave', () => clearTimeout(t));
    }
  });

  /* ---------------- a day in the wild (scroll-driven sky) ---------------- */
  (() => {
    const sec = $('#day'), stage = $('#dayStage'); if (!sec) return;
    const sky = $('#daySky'), sun = $('#daySun'), moon = $('#dayMoon'), stars = $('#dayStars'), land = $('#dayLand');
    const cards = $$('.day-card', sec), navB = $$('#dayNav button');
    for (let i = 0; i < 90; i++) { const s = document.createElement('i'); s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;--d:${2+Math.random()*3}s;--dl:${-Math.random()*4}s;transform:scale(${.5+Math.random()*1.2})`; stars.appendChild(s); }
    const P = [ // top, bottom, land
      ['#2d3655','#f0a979','#241a16'], ['#9cc4dd','#f7e9d2','#3c3a28'], ['#7fb4dc','#eef2ea','#4a4730'],
      ['#3a2f55','#ef8f55','#1f130d'], ['#060a16','#1b2640','#04060a'] ];
    const hx = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16));
    const mix = (a, b, t) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; };
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    let cur = -1, ticking = false;
    const render = () => {
      ticking = false;
      const r = sec.getBoundingClientRect(), total = sec.offsetHeight - innerHeight;
      const p = clamp(-r.top / total);
      const f = p * 4, i = Math.min(3, Math.floor(f)), t = f - i;
      sky.style.setProperty('--t', mix(P[i][0], P[i + 1][0], t));
      sky.style.setProperty('--b', mix(P[i][1], P[i + 1][1], t));
      land.style.setProperty('--land', mix(P[i][2], P[i + 1][2], t));
      const st = clamp(p / .8);                                   // sun crosses the sky, then sets
      sun.style.left = (8 + st * 84) + '%';
      sun.style.top = (72 - Math.sin(Math.PI * st) * 58) + '%';
      sun.style.opacity = p < .8 ? 1 : clamp(1 - (p - .8) / .06);
      const m = clamp((p - .82) / .18);
      moon.style.opacity = m; moon.style.left = '78%'; moon.style.top = (58 - m * 36) + '%';
      stars.style.opacity = clamp((p - .66) / .26);
      stage.classList.toggle('light', p > .14 && p < .62);
      const idx = Math.round(p * 4);
      if (idx !== cur) { cur = idx; cards.forEach((c, k) => c.classList.toggle('on', k === idx)); navB.forEach((b, k) => b.setAttribute('aria-current', k === idx)); }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(render); } }, { passive: true });
    addEventListener('resize', render); render();
    navB.forEach((b, k) => b.addEventListener('click', () => {
      const y = sec.getBoundingClientRect().top + scrollY + (sec.offsetHeight - innerHeight) * (k / 4) + 2;
      lenis ? lenis.scrollTo(y) : scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }));
  })();

  /* ---------------- great migration map ---------------- */
  (() => {
    const sec = $('#migration'); if (!sec) return;
    const M = [["Jan", "Southern Serengeti & Ndutu", "Herds gather on the short-grass plains", "The herds settle on the nutrient-rich plains of the south as calving season begins.", "crater-rim-house", 0.0], ["Feb", "Southern Serengeti & Ndutu", "Peak calving season", "Around 8,000 calves can be born in a single day — and the big cats are never far away.", "crater-rim-house", 0.04], ["Mar", "Southern Serengeti & Ndutu", "Calves grow strong", "Young calves build strength on the southern grasses before the long rains arrive.", "crater-rim-house", 0.1], ["Apr", "Central Serengeti", "The long rains", "Green plains and dramatic skies as the herds begin drifting north-west.", "serengeti-sky-lodge", 0.2], ["May", "Central & Western Serengeti", "Columns on the move", "Long lines of wildebeest stream towards the Western Corridor.", "serengeti-sky-lodge", 0.3], ["Jun", "Western Corridor", "Grumeti River crossings", "Herds gather to cross the Grumeti River, home to some of Africa’s largest crocodiles.", "serengeti-sky-lodge", 0.4], ["Jul", "Northern Serengeti", "First Mara crossings", "The first herds reach the Mara River and the dramatic crossings begin.", "mara-river-tented-camp", 0.53], ["Aug", "Masai Mara", "Peak river crossings", "The herds pour into Kenya’s Masai Mara — the classic migration spectacle.", "mara-river-tented-camp", 0.6], ["Sep", "Masai Mara", "Life on the Mara plains", "Herds graze the Mara, crossing back and forth across the river.", "olare-treehouse-lodge", 0.66], ["Oct", "Masai Mara & Northern Serengeti", "Turning south", "As the short rains approach, the herds begin to drift south again.", "mara-river-tented-camp", 0.72], ["Nov", "Eastern Serengeti", "The short rains", "Fresh grass draws the herds back south through the eastern Serengeti.", "serengeti-sky-lodge", 0.83], ["Dec", "Southern Serengeti", "Home for calving", "The herds return to the southern plains, and the cycle starts again.", "crater-rim-house", 0.93]];
    const full = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const path = $('#mgPath'), herd = $('#mgHerd'), len = path.getTotalLength(), panel = $('.mg-panel', sec);
    const btns = $$('#mgMonths button'); let m = -1, timer = null, inView = false, userHold = 0;
    const setM = i => {
      m = (i + 12) % 12; const d = M[m];
      const pt = path.getPointAtLength(len * d[5]); herd.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
      btns.forEach((b, k) => b.setAttribute('aria-selected', k === m));
      $('#mgMonth').textContent = full[m]; $('#mgWhere').textContent = d[1]; $('#mgHead').textContent = d[2]; $('#mgText').textContent = d[3];
      $('#mgStay').dataset.prop = d[4];
      panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
      const bar = $('#mgMonths'), btn = btns[m];                       // centre the month chip without scrolling the page
      if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
    };
    const play = () => { clearInterval(timer); if (reduce) return; sec.classList.remove('paused'); timer = setInterval(() => { if (inView && Date.now() > userHold) setM(m + 1); }, 3200); };
    btns.forEach((b, k) => b.addEventListener('click', () => { userHold = Date.now() + 9000; sec.classList.add('paused'); setM(k); setTimeout(() => sec.classList.remove('paused'), 9000); }));
    new IntersectionObserver(es => { inView = es[0].isIntersecting; }, { threshold: .35 }).observe(sec);
    herd.style.transition = 'none'; setM(new Date().getMonth()); requestAnimationFrame(() => herd.style.transition = ''); play();
  })();

  /* ---------------- night safari torch ---------------- */
  (() => {
    const sec = $('#night'); if (!sec) return;
    const scene = $('#nsScene'), eyes = $('#nsEyes'), flies = $('#nsFlies');
    [[8,22],[20,58],[36,46],[58,64],[66,20],[82,52],[92,30],[48,40],[30,78],[72,84],[6,48],[96,70]].forEach(([x, y], i) => {
      const e = document.createElement('span'); const s = 3 + (i % 3) * 1.5;
      e.style.cssText = `left:${x}%;top:${y}%;--s:${s}px;--g:${s * 1.4}px;--d:${3 + (i % 5)}s;--dl:${-i * .7}s`; eyes.appendChild(e);
    });
    for (let i = 0; i < 26; i++) { const f = document.createElement('i'); f.style.cssText = `left:${Math.random()*100}%;top:${20 + Math.random()*75}%;--tx:${(Math.random()-.5)*120}px;--ty:${(Math.random()-.5)*90}px;--d:${4+Math.random()*5}s;--dl:${-Math.random()*5}s`; flies.appendChild(f); }
    const animals = $$('.ns-animal', sec), chips = $$('#nsFound li'), found = new Set();
    let tx = .62, ty = .55, x = tx, y = ty, last = 0, running = false, visible = false, t0 = performance.now();
    const setPos = (px, py) => { tx = px; ty = py; last = performance.now(); };
    scene.addEventListener('pointermove', e => { const r = scene.getBoundingClientRect(); setPos((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
    scene.addEventListener('pointerdown', e => { const r = scene.getBoundingClientRect(); setPos((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
    const loop = now => {
      if (!visible) { running = false; return; }
      if (now - last > 2200) { const t = (now - t0) / 1000; tx = .5 + Math.sin(t * .45) * .38; ty = .55 + Math.sin(t * .8 + 1) * .25; }   // idle: torch wanders
      x += (tx - x) * .12; y += (ty - y) * .12;
      sec.style.setProperty('--x', (x * 100).toFixed(2) + '%'); sec.style.setProperty('--y', (y * 100).toFixed(2) + '%');
      const r = scene.getBoundingClientRect(), px = x * r.width, py = y * r.height, rad = parseFloat(getComputedStyle(sec).getPropertyValue('--r')) * .55;
      animals.forEach(a => {
        if (a.classList.contains('found')) return;
        const b = a.getBoundingClientRect(), cx = b.left - r.left + b.width / 2, cy = b.top - r.top + b.height / 2;
        if (Math.hypot(cx - px, cy - py) < rad + b.width * .25) {
          a.classList.add('found'); found.add(a.dataset.name);
          chips.forEach(c => c.classList.toggle('on', found.has(c.dataset.name)));
          $('#nsCount').textContent = found.size;
          if (found.size === animals.length) { $('#nsFound').classList.add('done'); $('.ns-count').innerHTML = 'You spotted them all — <b>bravo!</b>'; }
        }
      });
      requestAnimationFrame(loop);
    };
    new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !running) { running = true; requestAnimationFrame(loop); } }, { threshold: .1 }).observe(sec);
  })();

  // boot
  loadData().then(d => {
    const abs = u => (!u ? u : String(u).replace(/^assets\/safari\/images\//, "assets/images/"));
    d.properties.forEach(p => { p.image = abs(p.image); p.accommodations.forEach(a => { a.images = a.images.map(abs); }); });
    (d.testimonials || []).forEach(t => { t.avatar = abs(t.avatar); });
    DATA = d; REGIONS = d.regions; PROPS = d.properties;
    PROPS.forEach(p => { byId[p.id] = p; p.accommodations.forEach(a => { a._p = p; accById[a.id] = a; }); });
    buildMega(); buildDrawer(); renderStays(); buildReviews();
  });

  /* ---------------- accommodations: drag + rail ---------------- */
  const track = $('#accTrack'), rail = $('#accRail'), knob = $('#accKnob'), fill = $('#accFill');
  const max = () => track.scrollWidth - track.clientWidth;
  const sync = () => { const p = max() > 0 ? track.scrollLeft / max() : 0; knob.style.left = (p * 100) + '%'; fill.style.transform = `scaleX(${p})`; rail.setAttribute('aria-valuenow', Math.round(p * 100)); };
  track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
  let down = false, sx = 0, sl = 0, moved = false, vel = 0, lastX = 0, lastT = 0;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = lastX = e.clientX; sl = track.scrollLeft; vel = 0; lastT = performance.now(); });
  addEventListener('pointermove', e => {
    if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; track.classList.add('drag'); }
    const now = performance.now(); vel = (e.clientX - lastX) / Math.max(1, now - lastT); lastX = e.clientX; lastT = now;
    track.scrollLeft = sl - dx;
  });
  addEventListener('pointerup', () => {
    if (!down) return; down = false; track.classList.remove('drag');
    // inertia glide
    let v = -vel * 16; const glide = () => { if (Math.abs(v) < .4) return; track.scrollLeft += v; v *= .94; requestAnimationFrame(glide); }; if (!reduce) glide();
  });
  track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 340, behavior: 'smooth' }); } });
  const railTo = x => { const r = rail.getBoundingClientRect(); track.scrollLeft = Math.max(0, Math.min(1, (x - r.left) / r.width)) * max(); };
  let rDown = false;
  rail.addEventListener('pointerdown', e => { rDown = true; rail.setPointerCapture(e.pointerId); railTo(e.clientX); });
  rail.addEventListener('pointermove', e => rDown && railTo(e.clientX));
  rail.addEventListener('pointerup', () => rDown = false);
  rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') track.scrollBy({ left: 340, behavior: 'smooth' }); if (e.key === 'ArrowLeft') track.scrollBy({ left: -340, behavior: 'smooth' }); });

  /* ---------------- hover micro-interactions ---------------- */
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !reduce) {
    // DRAG cursor that follows the pointer over the lodge slider (smoothly lerped)
    const dc = $('#dragCursor'); let cx = 0, cy = 0, tx = 0, ty = 0, running = false;
    const loop = () => { cx += (tx - cx) * .2; cy += (ty - cy) * .2; dc.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      if (dc.classList.contains('on') || Math.abs(tx - cx) > .5) requestAnimationFrame(loop); else running = false; };
    track.classList.add('has-cursor');
    track.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; tx = cx = e.clientX; ty = cy = e.clientY; dc.classList.add('on'); if (!running) { running = true; loop(); } });
    track.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
    track.addEventListener('pointerleave', () => dc.classList.remove('on', 'down'));
    track.addEventListener('pointerdown', () => dc.classList.add('down'));
    addEventListener('pointerup', () => dc.classList.remove('down'));
    // magnetic buttons + fill origin
    $$('.mag').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        b.style.setProperty('--ox', x + 'px'); b.style.setProperty('--oy', y + 'px');
        b.style.transform = `translate(${(x - r.width / 2) * .18}px, ${(y - r.height / 2) * .3}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    // hero tiles mouse parallax
    const hero = $('.hero'), tiles = $$('.tile-wrap');
    hero.addEventListener('pointermove', e => {
      const cx = e.clientX / innerWidth - .5, cy = e.clientY / innerHeight - .5;
      tiles.forEach(t => { const d = +t.dataset.depth; t.style.transform = `translate(${cx * d}px, ${cy * d}px)`; });
    });
  }

  /* ---------------- newsletter ---------------- */
  $('#nl').addEventListener('submit', e => {
    e.preventDefault(); const i = $('#nlEmail'), m = $('#nlMsg'), v = i.value.trim(); m.className = 'nl-msg';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { m.textContent = v ? 'That email doesn’t look quite right.' : 'Please enter your email.'; m.classList.add('err'); i.setAttribute('aria-invalid','true'); i.focus(); return; }
    i.removeAttribute('aria-invalid'); m.textContent = 'Subscribing…';
    setTimeout(() => { m.textContent = 'Welcome aboard — your first field notes arrive soon.'; m.classList.add('ok'); i.value = ''; say('Subscribed to Field Notes'); }, 700);
  });

  /* =================================================================
     MOTION (motion.dev)
     ================================================================= */
  /* curved gallery: build a smooth clip-path (percent-based, so it scales with the row) */
  const arcRow = $('#arcRow');
  const curve = (depth) => {           // depth = % of height the curve dips at the centre
    const pts = [], N = 40;
    for (let k = 0; k <= N; k++) { const x = k / N * 100, u = 2 * k / N - 1; pts.push(`${x.toFixed(2)}% ${(depth * (1 - u * u)).toFixed(2)}%`); }
    for (let k = N; k >= 0; k--) { const x = k / N * 100, u = 2 * k / N - 1; pts.push(`${x.toFixed(2)}% ${(100 - depth * (1 - u * u)).toFixed(2)}%`); }
    arcRow.style.clipPath = `polygon(${pts.join(',')})`;
  };
  curve(22);

  if (!ok) return;
  const { animate, inView, scroll, stagger } = M;
  // safety net: if any animation throws, reveal everything instead of leaving content hidden
  const failSafe = () => { document.documentElement.classList.add('no-motion'); $$('.step,[data-clip]').forEach(el => { el.style.opacity = ''; el.style.clipPath = ''; }); };
  addEventListener('error', failSafe, { once: true });
  const prog01 = (p, info) => typeof p === 'number' ? p : (p && p.y ? p.y.progress : 0);

  // scroll progress bar
  scroll((p, i) => { prog.style.transform = `scaleX(${prog01(p, i)})`; });

  const D = window.__svIntro ? 1.05 : 0;   // wait for the jungle entrance to open
  // hero — blur-in word reveal (Smooth UI "text effect")
  const h1 = $('#heroTitle');
  const words = h1.textContent.trim().split(/\s+/);
  h1.innerHTML = words.map((w, i) => `<span class="w">${w}</span>${i === 2 ? '<br>' : ' '}`).join('');
  animate('#heroTitle .w', { opacity: [0, 1], y: [40, 0], filter: ['blur(12px)', 'blur(0px)'] }, { duration: 1, delay: stagger(0.09, { startDelay: 0.25 + D }), ease: EASE });
  animate('[data-hero]', { opacity: [0, 1], y: [24, 0] }, { duration: .9, delay: stagger(0.15, { startDelay: 0.1 + D }), ease: EASE });
  animate('.tile', { opacity: [0, 1], scale: [0.3, 1] }, { duration: .9, delay: stagger(0.08, { startDelay: 0.6 + D }), ease: [0.34, 1.56, 0.64, 1] });
  animate('.nav-bar', { opacity: [0, 1], y: [-30, 0] }, { duration: .9, delay: D, ease: EASE });

  // curved gallery — panels rise in from the centre outward, curve deepens then relaxes with scroll
  const panels = $$('.arc-panel');
  panels.forEach((p, i) => {
    const d = Math.abs(i - (panels.length - 1) / 2);
    p.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], { duration: 1300, delay: 450 + D * 1000 + d * 140, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
  });
  const arcImgs = panels.map(p => $('img', p));
  scroll((p, i) => {
    const v = prog01(p, i);                 // 0 = gallery entering, 1 = leaving
    curve(26 - v * 16);                     // 26% dip → 10% as it scrolls away
    arcImgs.forEach((img, k) => { img.style.transform = `scale(1.12) translateY(${((v - .5) * (k % 2 ? -8 : 8)).toFixed(2)}%)`; });
  }, { target: $('#arc'), offset: ['start end', 'end start'] });

  // generic reveals
  inView('[data-reveal]', en => { const el = en.target || en; animate(el, { opacity: [0, 1], y: [40, 0], filter: ['blur(6px)', 'blur(0px)'] }, { duration: 1, ease: EASE }); }, { amount: 0.25 });
  inView('[data-stagger]', en => { const el = en.target || en; animate(Array.from(el.children),{ opacity: [0, 1], y: [30, 0] }, { duration: .8, delay: stagger(0.1), ease: EASE }); }, { amount: 0.15 });

  // image clip reveal + parallax on story rows
  $$('[data-clip]').forEach(fr => {
    const img = $('img', fr);
    fr.style.clipPath = 'inset(0 100% 0 0 round 0px)';
    inView(fr.parentElement, () => {
      const a = fr.animate([{ clipPath: 'inset(0 100% 0 0 round 0px)' }, { clipPath: 'inset(0 0% 0 0 round 0px)' }], { duration: 1300, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' });
      a.onfinish = () => { fr.style.clipPath = ''; a.cancel(); };
    }, { amount: 0.3 });
    scroll((p, i) => { img.style.transform = `scale(1.15) translateY(${(prog01(p, i) - .5) * -12}%)`; }, { target: fr, offset: ['start end', 'end start'] });
  });

  // stacking cards — each new card slides over the previous one
  const stackCards = $$('#stack .row');
  const covered = new Array(stackCards.length).fill(0);   // how far card k has slid in (0..1)
  const applyStack = () => {
    if (innerWidth <= 900) {
      stackCards.forEach(card => { card.style.transform = ''; });
      return;
    }
    stackCards.forEach((card, i) => {
      let over = 0; for (let k = i + 1; k < stackCards.length; k++) over += covered[k];
      card.style.transform = `scale(${(1 - over * 0.03).toFixed(4)})`;
    });
  };
  addEventListener('resize', applyStack);
  stackCards.forEach((card, k) => {
    if (k === 0) return;
    scroll((p, info) => { covered[k] = Math.min(1, prog01(p, info) / 0.85); applyStack(); },
      { target: card, offset: ['start end', 'start start'] });
  });

  // process line draw + steps pop
  const line = $('#stepsLine'); line.style.transform = 'scaleX(0)';
  inView('#steps', () => {
    animate(line, { transform: ['scaleX(0)', 'scaleX(1)'] }, { duration: 1.4, ease: EASE });
    animate('.step', { opacity: [0, 1], scale: [0.85, 1], y: [20, 0] }, { duration: .8, delay: stagger(0.18, { startDelay: .2 }), ease: [0.34, 1.56, 0.64, 1] });
  }, { amount: 0.3 });
  $$('.step').forEach(s => s.style.opacity = 0);

  // balloon box subtle scroll parallax
  const bb2 = $('.balloon');
  scroll((p, i) => { bb2.style.translate = `0 ${(prog01(p, i) - .5) * -60}px`; }, { target: $('.balloon-box'), offset: ['start end', 'end start'] });

  // footer giant word rise
  inView('.f-giant', en => { const el = en.target || en; animate(el, { opacity: [0, 1], y: [80, 0] }, { duration: 1.4, ease: EASE }); });
});
