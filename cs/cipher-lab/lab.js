// Cipher Lab (Grade 7 Unit 3). Everything runs on this page. Nothing typed here is saved or sent anywhere.
(() => {
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', $ = id => document.getElementById(id), panel = $('panel');
  const mod = n => ((n % 26) + 26) % 26;
  const shift = (t, k) => t.toUpperCase().replace(/[A-Z]/g, c => AZ[mod(AZ.indexOf(c) + k)]);
  const keyword = (t, w, sign) => { w = w.toUpperCase().replace(/[^A-Z]/g, ''); if (!w) return { text: t.toUpperCase(), rows: [] }; let i = 0; const rows = []; const text = t.toUpperCase().replace(/[A-Z]/g, c => { const kl = w[i++ % w.length], k = AZ.indexOf(kl), r = AZ[mod(AZ.indexOf(c) + sign * k)]; rows.push([c, kl, k, r]); return r; }); return { text, rows }; };
  const counts = t => { const n = {}; for (const c of t.toUpperCase()) if (AZ.includes(c)) n[c] = (n[c] || 0) + 1; return n; };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---- Wheel
  const ring = (r0, r1, turn, fill, ink) => [...AZ].map((c, i) => { const a = (i * 360 / 26 + turn - 90) * Math.PI / 180, h = Math.PI / 26, p = (r, q) => `${(200 + r * Math.cos(q)).toFixed(1)},${(200 + r * Math.sin(q)).toFixed(1)}`, m = (r0 + r1) / 2;
    return `<path d="M${p(r1, a - h)}A${r1},${r1} 0 0 1 ${p(r1, a + h)}L${p(r0, a + h)}A${r0},${r0} 0 0 0 ${p(r0, a - h)}Z" fill="${fill}" stroke="#fff"/><text x="${(200 + m * Math.cos(a)).toFixed(1)}" y="${(200 + m * Math.sin(a)).toFixed(1)}" fill="${ink}" text-anchor="middle" dominant-baseline="central" font-family="Arial" font-weight="700" font-size="19">${c}</text>`; }).join('');
  const wheel = k => `<svg class="wheel" viewBox="0 -12 400 412" role="img" aria-label="Cipher wheel with key ${k}. A lines up with ${AZ[k]}.">${ring(150, 194, 0, '#2B1B4D', '#fff')}${ring(104, 148, -k * 360 / 26, '#EEE8F8', '#2B1B4D')}<path d="M200,4l-9,-15h18z" fill="#D4202A"/><text x="200" y="192" text-anchor="middle" font-family="Arial" font-size="20" fill="#2B1B4D">key</text><text x="200" y="232" text-anchor="middle" font-family="Arial" font-weight="700" font-size="42" fill="#2B1B4D">${k}</text></svg>`;
  function tabWheel() {
    panel.innerHTML = `<h2>Cipher wheel</h2><p>The <b>outer</b> ring is the real letter. The <b>inner</b> ring is the secret letter. Turn the wheel to change the key.</p>
      <div class="lab"><div id="w"></div><div><div class="slide"><label for="k">Key</label><input id="k" type="range" min="0" max="25" value="0"><output id="kv">0</output></div>
      <div class="pick" role="group" aria-label="What to do"><button data-m="1" aria-pressed="true">Encrypt (hide)</button><button data-m="-1" aria-pressed="false">Decrypt (read)</button></div>
      <label for="t">Your message</label><input id="t" class="big" maxlength="60" autocomplete="off" spellcheck="false" placeholder="TYPE HERE"><label>Result</label><div class="out" id="o" aria-live="polite"></div><button class="btn" id="pr">Print a paper wheel</button></div></div>`;
    let m = 1; const go = () => { const k = +$('k').value; $('kv').textContent = k; $('w').innerHTML = wheel(k); $('o').textContent = shift($('t').value, m * k); };
    $('k').oninput = $('t').oninput = go; panel.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { m = +b.dataset.m; panel.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x === b)); go(); });
    $('pr').onclick = () => { const one = (a, b, f, i, hole) => `<svg viewBox="0 0 400 400">${ring(a, b, 0, f, i)}<circle cx="200" cy="200" r="${a}" fill="#fff" stroke="#999"/><circle cx="200" cy="200" r="3" fill="#000"/><text x="200" y="160" text-anchor="middle" font-family="Arial" font-size="15">${hole}</text></svg>`; $('paper').innerHTML = '<p>Cut out both circles. Put the small one on top. Push a brass fastener through both dots.</p>' + one(150, 194, '#fff', '#000', 'OUTER: real letters').replaceAll('stroke="#fff"', 'stroke="#000"') + one(104, 148, '#EEE8F8', '#000', 'INNER: secret letters').replaceAll('stroke="#fff"', 'stroke="#000"'); print(); };
    go();
  }

  // ---- Crack
  function tabCrack() {
    panel.innerHTML = `<h2>Crack a Caesar message</h2><p>Paste or type a secret message. Only crack messages your class made for this.</p><label for="t">Secret message</label><input id="t" class="big" maxlength="120" autocomplete="off" spellcheck="false" placeholder="TYPE THE SECRET MESSAGE">
      <div class="pick"><button id="all">Try every key</button><button id="cnt">Count the letters</button></div><div id="r" aria-live="polite"></div>`;
    $('all').onclick = () => { const t = $('t').value.trim(); $('r').innerHTML = t ? `<p>One of these lines is the real message. The key is next to it.</p><table class="keys">${Array.from({ length: 25 }, (_, i) => `<tr><td>Key ${i + 1}</td><td>${esc(shift(t, -(i + 1)))}</td></tr>`).join('')}</table>` : '<p>Type a secret message first.</p>'; };
    $('cnt').onclick = () => { const n = counts($('t').value); $('r').innerHTML = Object.keys(n).length ? bars(n) : '<p>Type a secret message first.</p>'; };
  }
  const bars = n => { const top = Math.max(...Object.values(n)); return `<p>How many times each letter shows up. In most English messages, <b>E</b> is the most common letter.</p><div class="bars" role="img" aria-label="${Object.entries(n).sort((a, b) => b[1] - a[1]).map(x => x[0] + ' ' + x[1]).join(', ')}">${[...AZ].map(c => `<div>${n[c] || ''}<i style="height:${(n[c] || 0) / top * 100}px"></i>${c}</div>`).join('')}</div>`; };

  // ---- Puzzle: every letter swapped for another one
  const SUB = 'QMVXKZRDJLWPTBFYNCGAHIESUO', PUZZLES = ['MEET ME BY THE TREE AFTER THE LAST BELL', 'THE TREASURE IS HIDDEN UNDER THE GREEN BENCH', 'EVERYONE NEEDS SOMEONE WHO WILL LISTEN TO THEM'];
  const hide = (t, p) => t.replace(/[A-Z]/g, c => SUB[(AZ.indexOf(c) + [0, 8, 23][p]) % 26]);
  function tabPuzzle(p = 0) {
    const real = PUZZLES[p], code = hide(real, p), guess = {}, map = {}; [...code].forEach((c, i) => map[c] = real[i]);
    panel.innerHTML = `<h2>Mixed-up alphabet puzzle</h2><p>Every letter was swapped for a different one. There’s no key to turn, so look for patterns. Type your guess under a letter. It fills in everywhere.</p>
      <div class="pick" role="group" aria-label="Choose a puzzle">${PUZZLES.map((_, i) => `<button data-p="${i}" aria-pressed="${i === p}">Puzzle ${i + 1}</button>`).join('')}</div>${bars(counts(code))}
      <div class="puz">${code.split(' ').map(w => `<span>${[...w].map(c => `<label>${c}<input data-c="${c}" maxlength="1" autocomplete="off" aria-label="Guess for ${c}"></label>`).join('')}</span>`).join('')}</div><div class="pick"><button id="chk">Check my letters</button><button id="hint">Give me a letter</button></div><div class="msg" id="m" aria-live="polite">Start with the most common letter. Then look for a three-letter word that ends with it.</div>`;
    const fill = () => panel.querySelectorAll('[data-c]').forEach(e => { e.value = guess[e.dataset.c] || ''; });
    panel.querySelectorAll('[data-c]').forEach(e => { e.onfocus = () => e.select(); e.oninput = () => { guess[e.dataset.c] = e.value.toUpperCase().replace(/[^A-Z]/g, ''); fill(); if (Object.keys(map).every(c => c === ' ' || guess[c] === map[c])) $('m').textContent = 'You cracked it! Read the message out loud.'; }; });
    panel.querySelectorAll('[data-p]').forEach(b => b.onclick = () => tabPuzzle(+b.dataset.p));
    $('chk').onclick = () => { const g = Object.keys(guess).filter(c => guess[c]), ok = g.filter(c => guess[c] === map[c]); $('m').textContent = g.length ? `${ok.length} of your ${g.length} letters ${ok.length === 1 ? 'is' : 'are'} right.${ok.length < g.length ? ' Look again at the ones that make strange words.' : ''}` : 'Type a guess first.'; };
    $('hint').onclick = () => { const n = counts(code), c = Object.keys(n).sort((a, b) => n[b] - n[a]).find(c => guess[c] !== map[c]); if (c) { guess[c] = map[c]; fill(); $('m').textContent = `${c} stands for ${map[c]}.`; } };
  }

  // ---- Keyword cipher
  function tabKeyword() {
    panel.innerHTML = `<h2>Keyword cipher</h2><p>Each letter of the keyword gives a shift: A = 0, B = 1, C = 2, up to Z = 25. The keyword repeats until the message ends.</p>
      <label for="w">Keyword</label><input id="w" class="big" maxlength="12" autocomplete="off" spellcheck="false" value="CAT"><label for="t">Your message</label><input id="t" class="big" maxlength="40" autocomplete="off" spellcheck="false" placeholder="TYPE HERE">
      <div class="pick" role="group" aria-label="What to do"><button data-m="1" aria-pressed="true">Encrypt (hide)</button><button data-m="-1" aria-pressed="false">Decrypt (read)</button></div><label>Result</label><div class="out" id="o" aria-live="polite"></div><div class="grid" id="g"></div>`;
    let m = 1; const go = () => { const r = keyword($('t').value, $('w').value, m); $('o').textContent = r.text; $('g').innerHTML = r.rows.length ? `<table>${[['Message', 0], ['Keyword', 1], ['Shift', 2], ['Result', 3]].map(([h, i]) => `<tr><th>${h}</th>${r.rows.map(x => `<td>${i === 2 ? (m > 0 ? '+' : '−') + x[2] : x[i]}</td>`).join('')}</tr>`).join('')}</table>` : ''; };
    $('w').oninput = $('t').oninput = go; panel.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { m = +b.dataset.m; panel.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x === b)); go(); }); go();
  }

  // ---- Password tester: a simple estimate, at one million guesses a second
  const COMMON = 'password qwerty letmein welcome admin iloveyou abc abcd abcdef dragon monkey football baseball basketball soccer hockey summer winter spring autumn sunshine princess superman batman pokemon minecraft roblox fortnite fluffy buddy bella max charlie shadow flower chocolate cookie pizza school teacher student demotte indiana january february march april may june july august september october november december red blue green purple orange yellow black white dog cat puppy kitten tiger lion eagle bears colts cubs jesus love hello star'.split(' ');
  const SPEED = 1e6;
  const time = s => { const u = [['second', 60], ['minute', 60], ['hour', 24], ['day', 365], ['year', 1000], ['thousand years', 1000], ['million years', 1000]]; if (s < 1) return 'less than a second'; for (const [n, k] of u) { if (s < k) { s = Math.round(s); return n.includes(' ') ? `about ${s} ${n}` : `about ${s} ${n}${s === 1 ? '' : 's'}`; } s /= k; } return 'more than a billion years'; };
  function password(p) {
    if (!p) return null; const why = []; const words = p.trim().split(/[\s\-_.]+/).filter(Boolean), pool = (/[a-z]/.test(p) ? 26 : 0) + (/[A-Z]/.test(p) ? 26 : 0) + (/\d/.test(p) ? 10 : 0) + (/[^A-Za-z0-9]/.test(p) ? 33 : 0); let g = pool ** p.length;
    const plain = p.toLowerCase().replace(/[^a-z]+$/, '').replace(/@/g, 'a').replace(/0/g, 'o').replace(/[1!](?=[a-z])/g, 'i').replace(/3(?=[a-z])/g, 'e').replace(/\$/g, 's').replace(/5(?=[a-z])/g, 's'), core = plain.replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (words.length >= 3 && words.every(w => /^[A-Za-z]{3,}$/.test(w)) && new Set(words.map(w => w.toLowerCase())).size === words.length) { g = Math.min(g, 7776 ** words.length); why.push(`It’s ${words.length} words. A computer has to guess every combination of words.`); }
    else if (COMMON.includes(core)) { g = 1e5 * 10 ** Math.min(p.length - core.length, 4); why.push(`It’s built on a common word, “${core}.” Guessing programs try those first, even with numbers or symbols added.`); }
    else if (/^(.)\1+$/.test(p) || '01234567890123456789'.includes(p) || '98765432109876543210'.includes(p) || /^(?:asdf|qwer|zxcv)/.test(plain)) { g = 1e4; why.push('It’s a simple pattern. Guessing programs try those first.'); }
    if (p.length < 12) why.push(`It’s only ${p.length} character${p.length === 1 ? '' : 's'} long.`); else why.push(`It’s ${p.length} characters long.`);
    const s = g / SPEED / 2, level = s < 86400 ? 0 : s < 3.2e7 ? 1 : s < 1.5e9 ? 2 : 3; return { seconds: s, time: time(s), level, name: ['Very weak', 'Weak', 'Good', 'Strong'][level], why };
  }
  function tabPassword() {
    panel.innerHTML = `<h2>Password tester</h2><div class="msg"><b>Never type a password you really use,</b> here or on any site like this. Make one up. What you type stays on this page.</div><label for="t">Made-up password</label><input id="t" class="big pw" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type a made-up password"><div class="meter"><i id="b"></i></div><div id="r" aria-live="polite"></div>`;
    $('t').oninput = () => { const r = password($('t').value); $('b').style.cssText = r ? `width:${(r.level + 1) * 25}%;background:${['#D4202A', '#E07B00', '#C9A400', '#1E8E3E'][r.level]}` : 'width:0'; $('r').innerHTML = r ? `<p class="out">${r.name}: ${r.time}</p><p>That’s about how long a fast computer might take to guess it, at a million guesses every second.</p><ul>${r.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul><p class="small">This is an estimate. A password you use on two sites, or tell someone, isn’t safe no matter how long it is.</p>` : ''; };
  }

  const TABS = [['Wheel', tabWheel], ['Crack', tabCrack], ['Puzzle', () => tabPuzzle(0)], ['Keyword', tabKeyword], ['Password', tabPassword]];
  const open = i => { [...$('tabs').children].forEach((b, j) => b.setAttribute('aria-selected', i === j)); TABS[i][1](); };
  $('tabs').innerHTML = TABS.map(t => `<button role="tab">${t[0]}</button>`).join(''); [...$('tabs').children].forEach((b, i) => b.onclick = () => { history.replaceState(null, '', '#' + TABS[i][0].toLowerCase()); open(i); });
  open(Math.max(0, TABS.findIndex(t => '#' + t[0].toLowerCase() === location.hash))); addEventListener('hashchange', () => open(Math.max(0, TABS.findIndex(t => '#' + t[0].toLowerCase() === location.hash))));
  window.cipherLab = { shift, keyword, counts, password, hide, PUZZLES, SUB };
})();
