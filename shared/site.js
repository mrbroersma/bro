// The header and toolbar on every page of bro.monster.
// Add to a page, before its own scripts:
//   <link rel="stylesheet" href="/shared/site.css">
//   <script src="/menu.js"></script>
//   <script src="/shared/site.js" data-header="compact"></script>   (data-header="full" on the homepage)
// The toolbar's units and lessons come from /menu.js (rebuild it with tools/build-menu.js after adding lessons).
(function () {
  'use strict';
  const me = document.currentScript;
  const full = me && me.dataset.header === 'full';
  // On another site (science.dmcsemail.org for now) every /... link must point back to bro.monster.
  const origin = me && me.src ? new URL(me.src).origin : location.origin;
  const BASE = origin === location.origin ? '' : origin;
  const abs = u => (u && u[0] === '/' ? BASE + u : u);
  if (!document.querySelector('link[href$="/shared/site.css"]')) {   // bring the styles and fonts along if the page doesn't link them
    document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="${BASE}/shared/site.css">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&family=Inter:wght@400;600&family=Cormorant+Garamond:wght@600;700&display=swap">`);
  }

  // The toolbar, in order. home: where clicking the class name goes.
  const COURSES = [
    { label: 'About Me', key: 'about', plain: '/' },   // plain: a link with no menu
    { label: '8th Grade Science', key: 'sci8', home: '/science/' },
    { label: '6th Grade CS', key: 'cs6', home: '/cs/#/g6' },
    { label: '7th Grade CS', key: 'cs7', home: '/cs/#/g7' },
    { label: '8th Grade CS', key: 'cs8', home: '/cs/#/g8' },
    { label: 'CFDA', key: 'cfda', home: '/cfda/' },
    { label: 'Websites & Resources', key: 'res', plain: '/resources/' }
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function lessonsPanel(u) {
    const list = u.lessons.length
      ? `<ul class="sb-lessons">${u.lessons.map(l => `<li${l.built === false ? ' class="sb-later" title="Coming soon"' : ''}><a href="${esc(abs(l.url))}"><span class="sb-ln">${l.n}</span><span>${esc(l.title)}</span></a></li>`).join('')}</ul>`
      : '<div class="sb-soon">Lessons coming soon.</div>';
    return `<div class="sb-fly${u.lessons.length > 10 ? ' sb-wide' : ''}"><div class="sb-fhead"><b>Unit ${u.n}: ${esc(u.title)}</b>
      <a href="${esc(abs(u.url))}">Open the unit page →</a></div>${list}</div>`;
  }
  function dropFor(c) {
    if (c.plain) return '';
    const units = (window.MENU || {})[c.key] || [];
    if (!units.length) return `<div class="sb-drop"><div class="sb-head">${esc(c.label)}</div><div class="sb-soon">Units coming soon.</div></div>`;
    return `<div class="sb-drop"><div class="sb-head">${esc(c.label)} · Units</div><ul class="sb-units">${units.map(u =>
      `<li style="--c:${esc(u.color || '#034BB7')}"><a href="${esc(abs(u.url))}"><span class="sb-n">${u.n}</span><span class="sb-t">${esc(u.title)}</span><span class="sb-arrow">▸</span></a>${lessonsPanel(u)}</li>`).join('')}</ul></div>`;
  }

  const header = `<header class="sb-header${full ? '' : ' sb-compact'}"><div class="sb-wrap">
      <a class="sb-home" href="${BASE}/" aria-label="Mr. Broersma's homepage"><img class="sb-logo" src="${BASE}/img/logo-horizontal-white.png" alt="DeMotte Christian Schools"></a>
      <a class="sb-who" href="${BASE}/"><div class="sb-name">Mr. Broersma</div><div class="sb-what">Science · Computer Science</div></a>
    </div></header><div class="sb-stripe"></div>
    <nav class="sb-bar" aria-label="Classes"><div class="sb-wrap">
      <button class="sb-toggle" aria-expanded="false">☰ Menu</button>
      <ul class="sb-top">${COURSES.map(c => `<li data-key="${c.key}"><a href="${esc(abs(c.plain || c.home))}">${esc(c.label)}${c.plain ? '' : ' <span class="sb-caret">▾</span>'}</a>${dropFor(c)}</li>`).join('')}</ul>
    </div></nav>`;
  document.body.insertAdjacentHTML('afterbegin', header);

  const nav = document.querySelector('.sb-bar');
  const top = nav.querySelector('.sb-top');
  const tops = [...top.children].filter(li => li.querySelector('.sb-drop'));   // About Me and Websites have no menu
  const small = () => matchMedia('(max-width:860px)').matches;
  let closeTimer, unitTimer, topTimer;
  // A tap or click also moves the focus. Only the keyboard should open menus by focus, or one tap would open and close it.
  let pressed = false;
  document.addEventListener('pointerdown', () => { pressed = true; }, true);
  document.addEventListener('keydown', () => { pressed = false; }, true);
  // The last few mouse spots, to tell if the mouse is on its way to the open lessons.
  let trail = [], checked = null;
  function track(e) {
    const last = trail[trail.length - 1];
    if (last && last.x === e.clientX && last.y === e.clientY) return;
    if (last && e.timeStamp - last.t > 120) trail = [last];   // it had stopped, so start over from there
    trail.push({ x: e.clientX, y: e.clientY, t: e.timeStamp }); if (trail.length > 4) trail.shift();
  }
  nav.addEventListener('pointermove', track);
  function headingTo(fly) {
    const a = trail[0], b = trail[trail.length - 1];
    if (!fly || !a || a === b || b === checked) return false;   // not moving since the last look
    checked = b;
    const r = fly.getBoundingClientRect(), edge = r.left > b.x ? r.left : r.right;
    if ((edge - a.x) * (b.x - a.x) <= 0) return false;          // moving away or straight up and down
    const y = a.y + (b.y - a.y) * (edge - a.x) / (b.x - a.x);   // where it will reach the lessons
    return y > r.top - 80 && y < r.bottom + 80;
  }
  function pickUnit(u) {
    clearTimeout(unitTimer);
    const now = u.parentNode.querySelector(':scope>li.sb-active');
    if (now && now !== u && headingTo(now.querySelector('.sb-fly'))) unitTimer = setTimeout(() => pickUnit(u), 250);
    else setUnit(u);
  }

  function clearUnits(li) { li.querySelectorAll('.sb-active').forEach(a => a.classList.remove('sb-active')); }
  function openTop(li) {
    tops.forEach(x => { if (x !== li) { x.classList.remove('sb-open'); clearUnits(x); } });
    li.classList.add('sb-open');
    }
  function closeAll() { tops.forEach(x => { x.classList.remove('sb-open'); clearUnits(x); }); }
  function setUnit(li) {
    [...li.parentNode.children].forEach(x => x !== li && x.classList.remove('sb-active'));
    li.classList.add('sb-active');
    // If the lessons would run off the right edge, show them on the left of the units instead.
    const drop = li.closest('.sb-drop'), fly = li.querySelector('.sb-fly');
    // A long lesson list shows in two columns; if that doesn't fit on either side, use one column.
    drop.classList.remove('sb-flip');
    if (fly) fly.style.minHeight = '';
    if (!fly || small()) return;
    fly.style.minHeight = drop.offsetHeight + 'px';   // no gap under a short list, where the mouse would fall out
    fly.classList.remove('sb-one');
    const r = drop.getBoundingClientRect();
    const fits = () => r.right + fly.offsetWidth <= innerWidth || r.left - fly.offsetWidth >= 0;
    if (!fits() && fly.classList.contains('sb-wide')) fly.classList.add('sb-one');
    if (r.right + fly.offsetWidth > innerWidth) drop.classList.add('sb-flip');
  }

  tops.forEach(li => {
    // Mouse: hover opens; a short delay before closing so the menu doesn't vanish on a small slip.
    const mouse = e => e.pointerType === 'mouse' && !small();
    li.addEventListener('pointerenter', e => { if (!mouse(e)) return; clearTimeout(closeTimer); clearTimeout(topTimer);
      // Another class is open: wait a moment, in case the mouse is only crossing this tab.
      if (tops.some(x => x !== li && x.classList.contains('sb-open'))) topTimer = setTimeout(() => openTop(li), 150); else openTop(li); });
    li.addEventListener('pointerleave', e => { if (!mouse(e)) return; clearTimeout(topTimer); clearTimeout(closeTimer); closeTimer = setTimeout(closeAll, 400); });
    // Touch or small screens: the first tap opens the menu, the second follows the link.
    li.firstElementChild.addEventListener('click', e => {
      if (!li.classList.contains('sb-open')) { e.preventDefault(); openTop(li); }
      else if (small()) { e.preventDefault(); li.classList.remove('sb-open'); }
    });
    li.querySelectorAll('.sb-units>li').forEach(u => {
      // Hovering a unit shows its lessons. The mouse can cross other units on the way to the lessons.
      u.addEventListener('pointerenter', e => { if (mouse(e)) { track(e); pickUnit(u); } });
      u.addEventListener('pointerleave', () => clearTimeout(unitTimer));
      u.firstElementChild.addEventListener('click', e => { if (!u.classList.contains('sb-active')) { e.preventDefault(); setUnit(u); } });
      u.addEventListener('focusin', () => { if (!pressed) setUnit(u); });
    });
    li.addEventListener('focusin', () => { if (!pressed && !li.classList.contains('sb-open')) openTop(li); });
  });
  // Any link in a menu closes it (needed when the link only changes the #/ part of the address).
  top.querySelectorAll('.sb-drop a').forEach(a => a.addEventListener('click', e => {
    setTimeout(() => { if (!e.defaultPrevented) { closeAll(); nav.classList.remove('sb-show'); } }, 0);
  }));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); if (nav.contains(document.activeElement)) document.activeElement.blur(); } });
  const toggle = nav.querySelector('.sb-toggle');
  toggle.addEventListener('click', () => { const on = nav.classList.toggle('sb-show'); toggle.setAttribute('aria-expanded', on); if (!on) closeAll(); });

  // Underline the class you're in (CS pages: from the #/g6 part of the address).
  function markHere() {
    let key = me && me.dataset.here || '';
    const m = location.pathname.includes('/cs/') && location.hash.match(/^#\/g(\d)/);
    if (m) key = 'cs' + m[1];
    [...top.children].forEach(li => li.classList.toggle('sb-here', li.dataset.key === key));
  }
  addEventListener('hashchange', () => { closeAll(); nav.classList.remove('sb-show'); markHere(); });
  markHere();
})();
