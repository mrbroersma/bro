// The header and toolbar on every page of bro.dmcsemail.org.
// Add to a page, before its own scripts:
//   <link rel="stylesheet" href="/shared/site.css">
//   <script src="/menu.js"></script>
//   <script src="/shared/site.js" data-header="compact"></script>   (data-header="full" on the homepage)
// The toolbar's units and lessons come from /menu.js (rebuild it with tools/build-menu.js after adding lessons).
(function () {
  'use strict';
  const me = document.currentScript;
  const full = me && me.dataset.header === 'full';
  // On another site (science.dmcsemail.org for now) every /... link must point back to bro.dmcsemail.org.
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
    { label: 'CFDA', key: 'cfda', home: 'https://cfda.dmcsemail.org/' },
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
  let closeTimer, unitTimer;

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
    if (!fly || small()) return;
    fly.classList.remove('sb-one');
    const r = drop.getBoundingClientRect();
    const fits = () => r.right + fly.offsetWidth <= innerWidth || r.left - fly.offsetWidth >= 0;
    if (!fits() && fly.classList.contains('sb-wide')) fly.classList.add('sb-one');
    if (r.right + fly.offsetWidth > innerWidth) drop.classList.add('sb-flip');
  }

  tops.forEach(li => {
    // Mouse: hover opens; a short delay before closing so the menu doesn't vanish on a small slip.
    li.addEventListener('mouseenter', () => { if (small()) return; clearTimeout(closeTimer); openTop(li); });
    li.addEventListener('mouseleave', () => { if (small()) return; closeTimer = setTimeout(closeAll, 300); });
    // Touch or small screens: the first tap opens the menu, the second follows the link.
    li.firstElementChild.addEventListener('click', e => {
      if (!li.classList.contains('sb-open')) { e.preventDefault(); openTop(li); }
      else if (small()) { e.preventDefault(); li.classList.remove('sb-open'); }
    });
    li.querySelectorAll('.sb-units>li').forEach(u => {
      // Hovering a unit shows its lessons. A small delay lets the mouse cross other units on the way to the lessons.
      u.addEventListener('mouseenter', () => { if (small()) return; clearTimeout(unitTimer);
        const has = u.parentNode.querySelector(':scope>li.sb-active'); if (!has) setUnit(u); else unitTimer = setTimeout(() => setUnit(u), 140); });
      u.addEventListener('mouseleave', () => clearTimeout(unitTimer));
      u.firstElementChild.addEventListener('click', e => { if (!u.classList.contains('sb-active')) { e.preventDefault(); setUnit(u); } });
      u.addEventListener('focusin', () => setUnit(u));
    });
    li.addEventListener('focusin', () => { if (!li.classList.contains('sb-open')) openTop(li); });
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
