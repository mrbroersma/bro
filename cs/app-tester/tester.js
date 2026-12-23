// App Tester (Grade 7 Unit 5): two lunch apps, a contrast checker and a confusing microwave. Nothing is saved or sent anywhere.
(() => {
  const $ = id => document.getElementById(id), panel = $('panel');
  const all = (q, f) => panel.querySelectorAll(q).forEach(f);
  let clock = 0;
  const count = () => { let n = 0, t = 0; return { tap() { if (!t) t = Date.now(); n++; $('taps').textContent = n; }, end() { return [n, Math.max(1, Math.round((Date.now() - t) / 1000))]; } }; };
  const TASK = '<div class="msg"><b>Your task:</b> order <b>1 apple</b> and <b>1 milk</b>. Then send the order.</div>';
  const NOTE = '<p>Taps so far: <b class="bignum" id="taps">0</b></p><p id="res" aria-live="polite"></p><div class="pick"><button id="over">Start over</button></div>';
  const done = (c, ok) => { const [n, s] = c.end(); $('res').innerHTML = ok ? `<b>Done!</b> ${n} taps in ${s} seconds. Write both numbers in your guide.` : 'That wasn’t the order in the task. Look at what you sent, then click <b>Start over</b>.'; };

  // ---- App A: hard to use on purpose (small gray text, codes for names, no feedback, an X that wipes everything)
  function tabA() {
    const c = count(), got = {}; let sent = false; const I = ['Sndw', 'Aj', 'Appl', 'Crk', 'Mlk', 'Wtr', 'Slt', 'Yog'];
    panel.innerHTML = `<h2>App A</h2>${TASK}<div class="lab"><div><div class="phone a"><h3>LNCH_ORD v2</h3><div class="g">${I.map((x, i) => `<button data-i="${i}">${x}</button>`).join('')}</div><p>&nbsp;</p><div class="g"><button data-x="1">X</button><button data-x="2">OK</button><button data-x="3">&gt;&gt;</button><button data-x="4">CFM</button></div><p id="line">&nbsp;</p></div></div><div>${NOTE}</div></div>`;
    let ok = false;
    all('[data-i]', b => b.onclick = () => { if (sent) return; c.tap(); got[I[b.dataset.i]] = (got[I[b.dataset.i]] || 0) + 1; });
    all('[data-x]', b => b.onclick = () => { if (sent) return; c.tap(); const x = b.dataset.x;
      if (x === '1') { Object.keys(got).forEach(k => delete got[k]); ok = false; $('line').textContent = '0'; }
      if (x === '2') $('line').textContent = Object.values(got).reduce((a, v) => a + v, 0);
      if (x === '3') { ok = true; $('line').textContent = 'st 2'; }
      if (x === '4') { if (!ok) { $('line').textContent = 'E4'; return; } sent = true; $('line').textContent = 'snt: ' + (Object.entries(got).map(([k, v]) => v + k).join(' ') || '0'); done(c, got.Appl === 1 && got.Mlk === 1 && Object.keys(got).length === 2); } });
    $('over').onclick = tabA;
  }

  // ---- App B: the same job, easy to use
  function tabB() {
    const c = count(), got = {}; let sent = false; const I = ['Sandwich', 'Apple', 'Milk', 'Water'];
    panel.innerHTML = `<h2>App B</h2>${TASK}<div class="lab"><div><div class="phone b"><h3>Order lunch</h3>${I.map(x => `<button data-i="${x}">Add ${x.toLowerCase()}</button>`).join('')}<div class="o" id="o"></div><button id="rem">Remove last item</button><button class="go" id="send">Send my order</button></div></div><div>${NOTE}</div></div>`;
    const list = []; const show = () => { $('o').innerHTML = sent ? `<b>Order sent!</b> ${list.join(', ')}` : list.length ? `<b>Your order:</b> ${list.join(', ')}` : 'Your order is empty.'; }; show();
    all('[data-i]', b => b.onclick = () => { if (sent) return; c.tap(); list.push(b.dataset.i.toLowerCase()); show(); });
    $('rem').onclick = () => { if (sent) return; c.tap(); list.pop(); show(); };
    $('send').onclick = () => { if (sent) return; c.tap(); if (!list.length) { $('o').textContent = 'Add something first.'; return; } sent = true; show(); done(c, [...list].sort().join() === 'apple,milk'); };
    $('over').onclick = tabB;
  }

  // ---- Contrast: the same math web designers use (WCAG 2)
  const NAMED = document.createElement('canvas').getContext('2d');
  const parse = t => { t = t.trim(); if (!t || !CSS.supports('color', t)) return null; NAMED.fillStyle = '#000'; NAMED.fillStyle = t; const h = NAMED.fillStyle; if (h[0] === '#') return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const m = h.match(/[\d.]+/g).map(Number); return m[3] === 0 ? null : m.slice(0, 3); };
  const lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  window.appTester = { ratio, parse };
  function tabContrast() {
    panel.innerHTML = `<h2>Contrast checker</h2><p>Copy <b>text color</b> and <b>background color</b> from Design mode in App Lab. Paste them here. A color name, like <b>navy</b>, works too.</p><div class="lab"><div><label for="fg">Text color</label><input class="rgb" id="fg" value="rgb(255, 255, 255)"><label for="bg">Background color</label><input class="rgb" id="bg" value="rgb(26, 188, 156)"></div><div><div class="try" id="try">New game<small>Can you read this from across the table?</small></div><p>Contrast: <b class="bignum" id="num"></b></p><div class="msg" id="say" aria-live="polite"></div></div></div><p class="small">1 means the colors are the same. 21 is black on white. Aim for <b>4.5 or more</b>.</p>`;
    const go = () => { const a = parse($('fg').value), b = parse($('bg').value); if (!a || !b) { $('num').textContent = '?'; $('say').textContent = 'Type a color App Lab gives you, like rgb(26, 188, 156), or a name, like navy. If App Lab shows a last number of 0, that color is see-through. Use the screen’s color.'; return; }
      const r = Math.floor(ratio(a, b) * 10) / 10; $('num').textContent = r.toFixed(1); $('try').style.color = `rgb(${a})`; $('try').style.background = `rgb(${b})`;
      $('say').innerHTML = r >= 4.5 ? '<b>Passes.</b> Most people can read this.' : r >= 3 ? '<b>Close.</b> OK for very big text. Too hard to read for small text.' : '<b>Doesn’t pass.</b> Many people would have trouble reading this.'; };
    $('fg').oninput = $('bg').oninput = go; go();
  }

  // ---- Microwave: works, but its design makes people guess
  function tabMicrowave() {
    clearInterval(clock); const c = count(); let mode = '', typed = '', state = 'idle';
    const K = ['TIMER', 'PWR LVL', 'COOK TIME', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLK', '0', 'STOP', 'DEFR', 'AUTO', 'START'];
    panel.innerHTML = `<h2>The microwave</h2><div class="msg"><b>The task:</b> heat a bowl of soup for <b>1 minute and 30 seconds</b>.</div><div class="lab"><div><div class="mw"><div class="d" id="d">12:00</div><div class="g">${K.map(k => `<button data-k="${k}">${k}</button>`).join('')}</div></div></div><div>${NOTE}</div></div>`;
    const fmt = t => { t = t.padStart(3, '0'); return t.slice(0, -2) + ':' + t.slice(-2); };
    all('[data-k]', b => b.onclick = () => { if (state === 'done') return; c.tap(); const k = b.dataset.k;
      if (/^\d$/.test(k)) { if (!mode) { $('d').textContent = 'PF ' + k; return; } if (typed.length < 4) typed += k; $('d').textContent = fmt(typed); return; }
      if (k === 'STOP') { mode = typed = ''; $('d').textContent = '12:00'; return; }
      if (k === 'START') { if (!typed) { $('d').textContent = 'ERR'; return; }
        if (mode === 'COOK TIME') { if (+typed === 130 || +typed === 90) { state = 'done'; $('d').textContent = 'COOKING'; const [n, s] = c.end(); $('res').innerHTML = `<b>Hot soup!</b> ${n} presses in ${s} seconds.`; } else { $('d').textContent = 'END'; $('res').textContent = 'The soup cooked for ' + fmt(typed) + '. That’s not 1 minute and 30 seconds.'; mode = typed = ''; } }
        else { $('d').textContent = 'BEEP'; $('res').textContent = 'It beeped, but the soup is still cold.'; mode = typed = ''; } return; }
      mode = k; typed = ''; $('d').textContent = k === 'COOK TIME' ? '0:00' : k === 'TIMER' ? '0:00' : k === 'CLK' ? 'SET' : '--'; });
    $('over').onclick = tabMicrowave;
  }

  const TABS = { a: ['App A', tabA], b: ['App B', tabB], contrast: ['Contrast', tabContrast], microwave: ['Microwave', tabMicrowave] };
  $('tabs').innerHTML = Object.entries(TABS).map(([k, v]) => `<button role="tab" data-t="${k}">${v[0]}</button>`).join('');
  const go = () => { const k = TABS[location.hash.slice(1)] ? location.hash.slice(1) : 'a'; $('tabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === k)); TABS[k][1](); };
  $('tabs').onclick = e => { if (e.target.dataset.t) location.hash = e.target.dataset.t; }; addEventListener('hashchange', go); go();
})();
