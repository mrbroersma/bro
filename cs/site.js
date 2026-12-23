// Pages for bro.monster/cs. Same layout as the CFDA site: Home › Grade › Unit › Lesson.
// Addresses: #/ · #/g6 · #/g6/u2 · #/g6/u2/l1. Visit #/preview on a teacher Chromebook to see lessons before they open.
(function () {
  'use strict';
  const app = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  SITE.grades.sort((a, b) => a.n - b.n);

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  };
  const preview = () => store.get('csPreview') === '1';

  // Breadcrumbs: each part is [short label, long label (hidden on small screens), link]. The last part is the current page.
  // On bro.monster the toolbar replaces the breadcrumb bar, so this does nothing unless a page has #crumbs.
  function crumbs(parts) {
    if (!document.getElementById('crumbs')) return;
    const all = [['CS', '', '#/']].concat(parts);
    document.getElementById('crumbs').innerHTML = all.map((p, i) => {
      const label = esc(p[0]) + (p[1] ? `<span class="long">: ${esc(p[1])}</span>` : '');
      return i === all.length - 1 && all.length > 1
        ? `<li><span aria-current="page">${label}</span></li>`
        : `<li><a href="${p[2]}">${label}</a></li>`;
    }).join('');
  }

  // Which lessons are open, from the registry's published "Website" tab (STATUS_URL in course.js).
  // No STATUS_URL: nothing is open. Sheet unreachable: show everything that's built, like CFDA.
  // Lessons in NEW_KEYS read the new registry's tab (NEW_STATUS_URL) instead.
  let OPEN = {}, NEW_OPEN = {};
  async function readStatus(url) {
    if (!url) return {};
    try {
      const r = await fetch(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return null;
      const map = {};
      (await r.text()).split(/\r?\n/).slice(1).forEach(line => {
        const [key, open] = line.split(',').map(x => x.replace(/"/g, '').trim());
        if (key) map[key.toLowerCase()] = (open || '').toUpperCase() === 'TRUE';
      });
      return map;
    } catch (e) { return null; }
  }
  async function loadStatus() {
    [OPEN, NEW_OPEN] = await Promise.all([readStatus(STATUS_URL),
      typeof NEW_STATUS_URL === 'string' ? readStatus(NEW_STATUS_URL) : {}]);
  }
  const isNew = key => typeof NEW_KEYS !== 'undefined' && NEW_KEYS.some(p => String(key).toLowerCase().startsWith(p));
  const isOpen = key => {
    const map = isNew(key) ? NEW_OPEN : OPEN;
    return preview() || map === null || map[String(key).toLowerCase()] === true;
  };
  const statusOf = l => l.status === 'soon' ? 'soon' : (isOpen(l.key) ? l.status : 'closed');
  // In preview, guide buttons open the master guide for the teacher (the script checks it's the teacher).
  const startUrl = key => (isNew(key) ? NEW_SCRIPT_URL : SCRIPT_URL) + '?a=' + encodeURIComponent(key) + (preview() ? '&preview=1' : '');

  function theme(u) {
    const c = (u && THEMES[u.theme]) || { main: '#0048B0', light: '#E6EEF9', dark: '#0B1F44' };
    const r = document.documentElement.style;
    r.setProperty('--main', c.main); r.setProperty('--light', c.light); r.setProperty('--dark', c.dark);
  }
  const unitStyle = u => { const c = THEMES[u.theme]; return c ? `style="--main:${c.main};--light:${c.light}"` : ''; };
  const g = n => '#/g' + n;

  function previewNote() {
    return preview() ? `<div class="note">Preview mode is on for this Chromebook, so guide buttons and answer checks work before a lesson opens, and guide buttons open the master guide instead of making a copy. <a href="#/preview">Turn it off</a></div>` : '';
  }

  function home() {
    theme(null); crumbs([]);
    document.title = SITE.title + ' · ' + SITE.school;
    const row = gr => `<li><a href="${g(gr.n)}"><span class="n">${gr.n}</span><span class="t"><b>${esc(gr.title)}</b>
      <span class="small">${esc(gr.question)}</span></span></a></li>`;
    const soon = SITE.soon.filter(s => !SITE.grades.some(gr => gr.n === s.n)).map(s => ({ ...s, soon: true }));
    const rows = SITE.grades.concat(soon).sort((a, b) => a.n - b.n).map(gr => gr.soon
      ? `<li><span class="off"><span class="n">${gr.n}</span><span class="t"><b>${esc(gr.title)}</b><span class="small">${esc(gr.text)}</span></span><span class="pill soon">Coming soon</span></span></li>`
      : row(gr)).join('');
    app.innerHTML = `
      <div class="hero home"><img src="assets/ms-logo-white.png" alt="DeMotte Christian Middle School">
        <div class="words"><h1>${esc(SITE.title)}</h1>
        <div class="q">Pick your grade, then your unit and today’s lesson. Each lesson page tells you exactly what to do.</div></div></div>
      ${previewNote()}
      <h2>Middle school</h2>
      <ul class="lessons units">${rows}</ul>
      <h2>High school</h2>
      <ul class="lessons units"><li><a class="hs" href="${esc(SITE.cfda.url)}"><span class="n">HS</span><span class="t"><b>${esc(SITE.cfda.title)}</b>
        <span class="small">${esc(SITE.cfda.text)}</span></span></a></li></ul>
      ${`<h2>Websites</h2>
      <ul class="lessons units"><li><a class="web" href="/resources/"><span class="n">🌐</span><span class="t"><b>Websites &amp; Resources</b>
        <span class="small">For every grade and CFDA.</span></span></a></li></ul>`}`;
  }

  // Grades whose units open as a drop-down on the grade page (trying it on Grade 6 first).
  // Every built lesson shows; ones not checked Open in the registry are tagged "Not open yet". The project name is a link only once it's open.
  const DROPDOWN_GRADES = [6];
  function unitDrop(gr, u) {
    const base = `${g(gr.n)}/u${u.n}`;
    const open = u.lessons.filter(l => statusOf(l) !== 'soon');
    const p = u.project;
    const projOpen = p && p.status !== 'soon' && isOpen(p.key);
    const proj = !p ? '' : projOpen
      ? `<a class="proj-link" href="${startUrl(p.key)}" target="_blank" rel="noopener">${esc('Project: ' + p.title)} ↗</a>`
      : esc('Project: ' + p.title);
    return `
        <li><details class="unit" ${unitStyle(u)}><summary><span class="n">${u.n}</span><span class="t"><b>Unit ${u.n}: ${esc(u.title)}</b>
        <span class="small">${esc(u.question)}</span><span class="small proj">${proj}</span></span></summary>
        <div class="drop">
          ${open.length ? `<ul class="lessons">${open.map(l => `<li><a href="${base}/l${l.n}"><span class="n">${l.n}</span><span class="t"><b>${esc(l.title)}</b>${l.q ? `<span class="small">${esc(l.q)}</span>` : ''}</span>${statusOf(l) === 'closed' ? '<span class="pill closed">Not open yet</span>' : ''}</a></li>`).join('')}</ul>`
                        : '<p class="small">No lessons are posted yet.</p>'}
          <p class="small"><a href="${base}">Unit ${u.n} page: study guide and slides →</a></p>
        </div></details></li>`;
  }

  function grade(gr) {
    theme(null); crumbs([['Grade ' + gr.n, '', g(gr.n)]]);
    document.title = gr.title;
    app.innerHTML = `
      <div class="hero"><div class="eyebrow">Grade ${gr.n}</div><h1>${esc(gr.title)}</h1><div class="q">${esc(gr.question)}</div></div>
      ${previewNote()}
      <div class="card">${gr.intro.map(t => `<p>${esc(t)}</p>`).join('')}</div>
      <h2>Units</h2>
      <ul class="lessons units">${gr.units.map(u => DROPDOWN_GRADES.includes(gr.n) ? unitDrop(gr, u) : `
        <li><a href="${g(gr.n)}/u${u.n}" ${unitStyle(u)}><span class="n">${u.n}</span><span class="t"><b>Unit ${u.n}: ${esc(u.title)}</b>
        <span class="small">${esc(u.question)}</span><span class="small proj">${u.project ? esc('Project: ' + u.project.title) : ''}</span></span></a></li>`).join('')}
      </ul>
      <h2>How your grade works</h2>
      <table><tr><th>Category</th><th>Weight</th><th>What counts</th></tr>
        ${gr.grading.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>
      <h2>What you need</h2>
      <ul class="finish">${gr.needs.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
      <h2>Using AI in this class</h2>
      <div class="note">${esc(gr.ai)}</div>`;
  }

  // A lesson's study guide: the big idea, a short writeup and the key words from its guide.
  function studyGuide(r) {
    return `<p class="big">${esc(r.big)}</p>${(r.text || []).map(t => `<p>${t}</p>`).join('')}
      ${(r.words || []).length ? `<table class="words"><tr><th>Word</th><th>What it means</th><th>Example</th></tr>
      ${r.words.map(([w, m, e]) => `<tr><td><b>${esc(w)}</b></td><td>${esc(m)}</td><td>${esc(e)}</td></tr>`).join('')}</table>` : ''}`;
  }

  // Lessons whose study guide students can see: written and open (or in preview).
  function studiedLessons(u) {
    return u.lessons.filter(l => l.review && !['soon', 'closed'].includes(statusOf(l)));
  }

  function study(gr, u) {
    const base = `${g(gr.n)}/u${u.n}`;
    theme(u); crumbs([['Grade ' + gr.n, '', g(gr.n)], ['Unit ' + u.n, u.title, base], ['Study guide', '', `${base}/study`]]);
    document.title = `Unit ${u.n} Study Guide: ${u.title}`;
    const ls = studiedLessons(u);
    app.innerHTML = `
      <div class="hero"><div class="eyebrow">Grade ${gr.n} · Unit ${u.n}</div><h1>Study Guide</h1><div class="q">${esc(u.title)}: the big ideas and key words from every lesson so far.</div></div>
      ${previewNote()}
      ${ls.length ? ls.map(l => `<div class="card study"><h3><a href="${base}/l${l.n}">Lesson ${l.n}: ${esc(l.title)}</a></h3>${studyGuide(l.review)}</div>`).join('')
                  : '<p class="small">The study guide fills in as lessons open.</p>'}
      <p><a href="${base}">← All Unit ${u.n} lessons</a></p>`;
  }

  // Block guide: a picture of each new block, its drawer and what it does, from every lesson's blocks list.
  // Pictures are in /img/blocks/: mb-<name>.png for MakeCode (General/design/makecode-blocks), sc-<name>.png for Scratch (General/design/scratch-blocks).
  // MakeCode Arcade pictures are ar-<name>.png (General/design/arcade-games), listed with the ar- in front.
  // A Scratch unit has tool: 'Scratch' and lists its pictures with the sc- in front.
  const DRAWER = { Basic: '#1E90FF', Input: '#D400D4', Led: '#5C2D91', Loops: '#00AA00', Logic: '#00A4A6', Variables: '#DC143C', Math: '#9400D3', Functions: '#3455DB', Advanced: '#3455DB', Radio: '#E3008C' };
  const ARCADE = { Sprites: '#3B6BDB', Controller: '#C43A18', Game: '#7745C4', Music: '#C40BA6', Scene: '#4B6584', Info: '#B24F6D', Loops: '#127A43', Logic: '#1D78BD', Variables: '#C92A48', Math: '#8240C9' };
  const SCRATCH = { Motion: '#3373CC', Looks: '#774DCB', Events: '#8F6B00', Control: '#A35F00', Sensing: '#27718F', Operators: '#2F7D2F', Variables: '#B8530A' };
  const APPLAB = { UI: '#7A6500', Control: '#1F6BB5', Math: '#A85400', Variables: '#7E3F94', Functions: '#1F7A48' };   // al-<name>.png (General/design/applab-blocks)
  function blockRows(bs) {
    const sc = n => /^(sc|ar|al)-/.test(n), color = (img, d) => (img.startsWith('ar-') ? ARCADE : img.startsWith('al-') ? APPLAB : sc(img) ? SCRATCH : DRAWER)[d.split(' ')[0]] || '#5d6475';
    return `<div class="blocks">${bs.map(([img, name, drawer, does]) => `<div class="block">
      <span class="pic"><img src="/img/blocks/${sc(img) ? '' : 'mb-'}${esc(img)}.png" alt="${esc(name)} block" loading="lazy" onload="this.style.width=Math.round(this.naturalWidth/${sc(img) ? 3 : 4})+'px'"></span>
      <div><b>${esc(name)}</b> <span class="drawer" style="background:${color(img, drawer)}">${esc(drawer)}</span>
      <p class="small">${esc(does)}</p></div></div>`).join('')}</div>`;
  }
  function blockLessons(u) {
    return u.lessons.filter(l => (l.blocks || []).length);   // every lesson with blocks, open or not (Dan, Dec 19)
  }

  function blocksPage(gr, u) {
    const base = `${g(gr.n)}/u${u.n}`;
    theme(u); crumbs([['Grade ' + gr.n, '', g(gr.n)], ['Unit ' + u.n, u.title, base], ['Block guide', '', `${base}/blocks`]]);
    document.title = `Unit ${u.n} Block Guide: ${u.title}`;
    const ls = blockLessons(u);
    app.innerHTML = `
      <div class="hero"><div class="eyebrow">Grade ${gr.n} · Unit ${u.n}</div><h1>Block Guide</h1><div class="q">Every ${u.tool || 'MakeCode'} block in this unit: what it looks like, which drawer it’s in and what it does.</div></div>
      ${previewNote()}
      ${ls.length ? ls.map(l => `<div class="card study"><h3><a href="${base}/l${l.n}">Lesson ${l.n}: ${esc(l.title)}</a></h3>${blockRows(l.blocks)}</div>`).join('')
                  : '<p class="small">No blocks are listed for this unit yet.</p>'}
      <p class="small">The drawer is the list of block colors on the left side of ${u.tool || 'MakeCode'}. ${u.tool ? 'The white spots are where you type a number or words, or drop a round block.' : 'The blank spots [ ] are where you type a number or drop a block.'}</p>
      <p><a href="${base}">← All Unit ${u.n} lessons</a></p>`;
  }

  function unit(gr, u) {
    theme(u); crumbs([['Grade ' + gr.n, '', g(gr.n)], ['Unit ' + u.n, u.title, `${g(gr.n)}/u${u.n}`]]);
    document.title = `Grade ${gr.n} Unit ${u.n}: ${u.title}`;
    const pill = l => ({
      ready: '<span class="pill ready">Ready</span>',
      teacher: '<span class="pill teacher">With your teacher</span>',
      closed: '<span class="pill closed">Not open yet</span>',
      soon: '<span class="pill soon">Coming soon</span>'
    })[statusOf(l)];
    const studied = studiedLessons(u);
    const p = u.project;
    const projOpen = p && p.status !== 'soon' && isOpen(p.key);
    app.innerHTML = `
      <div class="hero"><div class="eyebrow">Grade ${gr.n} · Unit ${u.n}</div><h1>${esc(u.title)}</h1><div class="q">${esc(u.question)}</div></div>
      ${previewNote()}
      <p>${esc(u.blurb)}</p>
      ${p ? `<div class="card step"><div class="num">★</div><div><h3>Unit project: ${esc(p.title)}</h3>
        <p class="small">${esc(p.text)}</p>
        ${projOpen ? `<a class="btn ghost" href="${startUrl(p.key)}" target="_blank" rel="noopener">Open my project guide</a>`
                   : `<span class="locked">${p.status === 'soon' ? 'Coming soon' : 'Not open yet'}</span>`}</div></div>` : ''}
      ${studied.length ? `<div class="card step"><div class="num">📖</div><div><h3>Study guide</h3>
        <p class="small">The big ideas and key words from every lesson so far, on one page. Use it to review for a quiz or test.</p>
        <a class="btn ghost" href="${g(gr.n)}/u${u.n}/study">Open the Unit ${u.n} study guide</a></div></div>` : ''}
      ${blockLessons(u).length ? `<div class="card step"><div class="num">🧩</div><div><h3>Block guide</h3>
        <p class="small">Every ${u.tool || 'MakeCode'} block in this unit, with a picture, its drawer and what it does. Look here when you can’t find a block.</p>
        <a class="btn ghost" href="${g(gr.n)}/u${u.n}/blocks">Open the Unit ${u.n} block guide</a></div></div>` : ''}
      ${u.slides ? `<div class="card step"><div class="num">▶</div><div><h3>Unit slides</h3>
        <p class="small">The slides from class: each lesson's goal, key words and wrap-up question.</p>
        <a class="btn ghost" href="${esc(u.slides)}" target="_blank" rel="noopener">Open the Unit ${u.n} slides</a></div></div>` : ''}
      <h2>Lessons</h2>
      ${u.lessons.length ? '' : '<p class="small">Lessons for this unit will be posted here soon.</p>'}
      <ul class="lessons">${u.lessons.map(l => {
        const inner = `<span class="n">${l.n}</span><span class="t"><b>${esc(l.title)}</b>${l.q ? `<span class="small">${esc(l.q)}</span>` : ''}</span>${pill(l)}`;
        const st = statusOf(l);
        return `<li>${st === 'soon' ? `<span class="off">${inner}</span>` : `<a href="${g(gr.n)}/u${u.n}/l${l.n}">${inner}</a>`}</li>`;
      }).join('')}</ul>
      <p><a href="${g(gr.n)}">← All Grade ${gr.n} units</a></p>`;
  }

  function lesson(gr, u, l) {
    const base = `${g(gr.n)}/u${u.n}`;
    theme(u); crumbs([['Grade ' + gr.n, '', g(gr.n)], ['Unit ' + u.n, u.title, base], ['Lesson ' + l.n, l.title, `${base}/l${l.n}`]]);
    document.title = `Lesson ${l.n}: ${l.title}`;
    const checks = (l.checks || []).map((c, i) => `
      <details class="check"><summary>${esc(c.label)} <span class="small" style="font-weight:400;color:var(--muted)">(${esc(c.when)})</span></summary>
        <div class="gate" id="g${i}"><p><b>Stop.</b> Did you write your own answer in your guide first? Checking before you try is skipping the learning.</p>
        <button class="btn" data-show="${i}">Yes, show me</button></div>
        <div class="answer" id="a${i}" hidden>${c.html}</div></details>`).join('');
    const stds = (l.standards || []).filter(c => typeof STANDARDS === 'object' && STANDARDS[c]);
    // Anyone can read a built lesson's page. Checking Open in the registry turns on the guide button and the answer checks.
    // (The Apps Script also refuses to make a new copy of a closed guide, so a copied link can't get around this.)
    const open = statusOf(l) !== 'closed';
    let step = 1;
    app.innerHTML = `
      <div class="hero"><div class="eyebrow">Grade ${gr.n} · Unit ${u.n} · Lesson ${l.n}${l.status === 'teacher' ? ' · With your teacher' : ''}</div>
      <h1>${esc(l.title)}</h1>${l.q ? `<div class="q">${esc(l.q)}</div>` : ''}</div>
      ${previewNote()}
      ${!open ? `<div class="note">You can look through this lesson any time. Your guide opens when your teacher starts the lesson in class.</div>` : ''}
      ${l.status === 'teacher' ? `<div class="note">Your teacher runs today’s lesson. Open your guide and follow along.</div>` : ''}

      ${l.about || l.last ? `<div class="card step"><div class="num">${step++}</div><div>
        <h3>What this lesson is about</h3>${l.last ? `<p class="recap"><b>Last time</b> ${esc(l.last.replace(/^Last (time|class|unit), /, ''))}</p>` : ''}${(l.about || []).map(t => `<p>${esc(t)}</p>`).join('')}
        ${l.review && l.review.big ? `<p class="big">${esc(l.review.big)}</p>` : ''}</div></div>` : ''}

      ${l.review && (l.review.words || []).length ? `<div class="card step"><div class="num">${step++}</div><div>
        <h3>Key words</h3>
        <table class="words"><tr><th>Word</th><th>What it means</th><th>Example</th></tr>
        ${l.review.words.map(([w, m, e]) => `<tr><td><b>${esc(w)}</b></td><td>${esc(m)}</td><td>${esc(e)}</td></tr>`).join('')}</table></div></div>` : ''}

      <div class="card step"><div class="num">${step++}</div><div>
        <h3>Sit with your ${l.group ? 'team' : 'partner'} and open your guide</h3>
        ${l.group ? `<p>This is a <b>team</b> guide. <b>One person</b> clicks the button and types in teammates’ emails. Everyone else clicks it after that and gets the same file.</p>`
          : `<p>Each person clicks the button. It makes <b>your own copy</b>, already shared with your teacher. Click it again any time to get back to the same copy.</p>`}
        ${open ? `<a class="btn" href="${startUrl(l.key)}" target="_blank" rel="noopener">${esc(l.button || 'Open my Lesson ' + l.n + ' guide')}</a>
        <p class="small">Opens in a new tab. Keep this page open too. You’ll need it for the activities and to check answers.</p>`
               : `<span class="locked">Not open yet</span>
        <p class="small">Your teacher will open this guide when we start this lesson.</p>`}
      </div></div>

      ${(l.resources || []).filter(r => r.url).length ? `<div class="card step"><div class="num">${step++}</div><div>
        <h3>Websites for this lesson</h3>
        <p>Your guide tells you when to open each one. They open in a new tab.</p>
        <ul class="resources">${l.resources.filter(r => r.url).map(r => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)} ↗</a>${r.text ? `<span class="small">${esc(r.text)}</span>` : ''}</li>`).join('')}</ul>
      </div></div>` : ''}

      ${l.checklist ? `<div class="card step"><div class="num">${step++}</div><div>
        <h3>${esc(l.checklist.title)}</h3>${l.checklist.intro ? `<p>${esc(l.checklist.intro)}</p>` : ''}
        <ol class="steps"${l.checklist.start ? ` start="${l.checklist.start}"` : ''}>${l.checklist.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div></div>` : ''}

      ${l.code ? `<div class="card step"><div class="num">${step++}</div><div>
        <h3>${esc(l.code.title)}</h3><p>${esc(l.code.text)}</p>
        <pre class="code">${esc(l.code.lines)}</pre><button class="btn" id="copyCode">Copy the code</button></div></div>` : ''}

      ${l.extra && typeof EXTRAS === 'object' && EXTRAS[l.extra] ? `<div class="card step"><div class="num">${step++}</div><div>${EXTRAS[l.extra].html()}</div></div>` : ''}

      ${checks && open ? `<div class="card step"><div class="num">${step++}</div><div>
        <h3>Check your answers</h3>
        <p>Your guide tells you when to open each check. Don’t erase your first answers. Add a note if you missed something.</p>
        ${checks}</div></div>` : ''}

      ${(l.blocks || []).length ? `<div class="card study"><h3>🧩 New blocks in this lesson</h3>${blockRows(l.blocks)}
        <p class="small"><a href="${base}/blocks">See every block from Unit ${u.n} →</a></p></div>` : ''}

      ${l.review ? `<div class="card study"><h3>📖 ${l.quiz === false ? 'Review: the big ideas' : `Review: study this for the ${l.quiz === 'test' ? 'unit test' : 'quiz'}`}</h3>
        <p class="big">${esc(l.review.big)}</p>${(l.review.text || []).map(t => `<p>${t}</p>`).join('')}
        <p class="small"><a href="${base}/study">See the whole Unit ${u.n} study guide →</a></p></div>` : ''}

      ${stds.length ? `<div class="card"><h3>🎯 Standards for this lesson</h3>
        <ul class="resources">${stds.map(c => `<li><b>${esc(c)}</b><span class="small">${esc(STANDARDS[c].text)}${STANDARDS[c].essential ? ' (Essential)' : ''}</span></li>`).join('')}</ul>
        <p class="small">Indiana Computer Science standards, grades 6–8</p></div>` : ''}

      <p><a href="${base}">← All Unit ${u.n} lessons</a></p>`;
    app.querySelectorAll('[data-show]').forEach(b => b.addEventListener('click', () => {
      document.getElementById('g' + b.dataset.show).hidden = true;
      document.getElementById('a' + b.dataset.show).hidden = false;
    }));
    const copy = document.getElementById('copyCode');
    if (copy) copy.addEventListener('click', () => {
      const pre = app.querySelector('pre.code');
      const pick = () => { const r = document.createRange(); r.selectNodeContents(pre); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); copy.textContent = 'Now press Ctrl + C'; };
      if (navigator.clipboard) navigator.clipboard.writeText(l.code.lines).then(() => { copy.textContent = 'Copied!'; }, pick); else pick();
    });
    if (l.extra && typeof EXTRAS === 'object' && EXTRAS[l.extra]) EXTRAS[l.extra].connect(app);
  }

  function route() {
    const h = location.hash;
    if (h === '#/preview') {
      store.set('csPreview', preview() ? null : '1');
      location.replace('#/');
      return;
    }
    // Old addresses from the first version of the site (#/grade-6/...) go to the grade page.
    if (h === '#/links') { location.replace('/resources/'); return; }   // the old Websites page moved to /resources/
    const old = h.match(/^#\/grade-(\d)/);
    if (old) { location.replace('#/g' + old[1]); return; }
    const m = h.match(/^#\/g(\d)(?:\/u(\d+)(?:\/(?:l(\d+)|(study)|(blocks)))?)?\/?$/);
    const gr = m && SITE.grades.find(x => x.n === +m[1]);
    const u = gr && m[2] && gr.units.find(x => x.n === +m[2]);
    const l = u && m[3] && u.lessons.find(x => x.n === +m[3]);
    if (!gr) home();
    else if (!m[2] || !u) grade(gr);
    else if (m[4]) study(gr, u);
    else if (m[5]) blocksPage(gr, u);
    else if (l && statusOf(l) !== 'soon') lesson(gr, u, l);   // every built lesson has a page, open or not
    else unit(gr, u);
    window.scrollTo(0, 0);
  }

  document.getElementById('foot').textContent = SITE.title + ' · ' + SITE.school;
  window.addEventListener('hashchange', route);
  loadStatus().then(route);
})();
