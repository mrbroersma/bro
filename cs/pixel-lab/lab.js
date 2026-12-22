// Pixel Lab: five small tools for Grade 6 Unit 4. Open one directly with #zoom, #switches, #pictures, #mix or #see.
(() => {
  const $ = (s, r = document) => r.querySelector(s), panel = $('#panel');
  const h = (t, a = {}, ...kids) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v); e.append(...kids); return e; };
  const picker = (label, options, now, pick) => {
    const box = h('div', { className: 'pick' }, h('b', {}, label));
    options.forEach(([v, t]) => { const b = h('button', { type: 'button', onclick: () => { [...box.querySelectorAll('button')].forEach(x => x.setAttribute('aria-pressed', x === b)); pick(v); } }, t); b.setAttribute('aria-pressed', v === now); box.append(b); });
    return box;
  };

  // ---- Zoom: one picture at different resolutions
  function scene() {
    const c = h('canvas', { width: 256, height: 256 }), x = c.getContext('2d');
    const circle = (cx, cy, r, f) => { x.fillStyle = f; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
    const tri = (p, f) => { x.fillStyle = f; x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.fill(); };
    x.fillStyle = '#8fd0f5'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#5fae57'; x.fillRect(0, 200, 256, 56);
    tri([[48, 120], [56, 26], [124, 78]], '#e88b2e'); tri([[208, 120], [200, 26], [132, 78]], '#e88b2e');
    tri([[64, 96], [68, 52], [102, 78]], '#f7b9b0'); tri([[192, 96], [188, 52], [154, 78]], '#f7b9b0');
    circle(128, 140, 84, '#e88b2e'); circle(128, 174, 40, '#fbe6cc');
    circle(94, 126, 20, '#fff'); circle(162, 126, 20, '#fff'); circle(97, 128, 11, '#1d2330'); circle(159, 128, 11, '#1d2330'); circle(101, 123, 4, '#fff'); circle(163, 123, 4, '#fff');
    tri([[116, 156], [140, 156], [128, 170]], '#d4566a');
    x.strokeStyle = '#1d2330'; x.lineWidth = 3; [[60, 160, 20, 150], [60, 172, 20, 178], [196, 160, 236, 150], [196, 172, 236, 178], [128, 170, 128, 184], [128, 184, 112, 192], [128, 184, 144, 192]].forEach(l => { x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(l[2], l[3]); x.stroke(); });
    return c;
  }
  function zoom() {
    const src = scene(), out = h('canvas', { width: 384, height: 384 }), say = h('p', { className: 'msg' });
    const draw = n => {
      const small = h('canvas', { width: n, height: n }), s = small.getContext('2d'), d = src.getContext('2d').getImageData(0, 0, 256, 256).data, k = 256 / n;
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        const t = [0, 0, 0]; for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) for (let j = 0; j < 3; j++) t[j] += d[((r * k + y) * 256 + c * k + x) * 4 + j];
        s.fillStyle = `rgb(${t.map(v => Math.round(v / k / k))})`; s.fillRect(c, r, 1, 1);
      }
      const x = out.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(small, 0, 0, 384, 384);
      say.textContent = `This picture is ${n} pixels wide and ${n} pixels tall.`;
    };
    panel.replaceChildren(h('h2', {}, 'Zoom'), h('p', {}, 'Every button shows the same picture. Only the number of pixels changes.'),
      picker('Resolution', [4, 8, 16, 32, 64, 128].map(n => [n, `${n} × ${n}`]), 4, draw), out, say); draw(4);
  }

  // ---- Switches: 4 bits
  function switches() {
    const on = [0, 0, 0, 0], val = [8, 4, 2, 1], say = h('p', { className: 'msg' }), row = h('div', { className: 'switches' }); let show = false;
    const upd = () => { const t = on.reduce((a, b, i) => a + b * val[i], 0); say.textContent = `Binary: ${on.join('')}` + (show ? `\nDecimal: ${on.map((b, i) => b * val[i]).join(' + ')} = ${t}` : ''); };
    val.forEach((v, i) => { const b = h('button', { type: 'button', onclick: () => { on[i] ^= 1; b.setAttribute('aria-pressed', !!on[i]); b.firstChild.textContent = on[i]; upd(); } }, h('span', {}, '0'), h('small', {}, `worth ${v}`)); b.setAttribute('aria-pressed', false); row.append(b); });
    panel.replaceChildren(h('h2', {}, 'Switches'), h('p', {}, 'Each switch is one bit. Click it to turn it on (1) or off (0).'), row, say,
      picker('Decimal number', [[false, 'Hide it'], [true, 'Show it']], false, v => { show = v; upd(); })); upd();
  }

  // ---- Pictures: code to picture, and picture to code
  const ARCADE = ['', '#ffffff', '#ff2121', '#ff93c4', '#ff8135', '#fff609', '#249ca3', '#78dc52', '#003fad', '#87f2ff', '#8e2ec4', '#a4839f', '#5c406c', '#e5cdc4', '#91463d', '#000000'];
  const KINDS = {
    1: { name: '1 bit: black and white', len: 1, codes: ['0', '1'], colors: ['#ffffff', '#000000'] },
    2: { name: '2 bits: four colors', len: 2, codes: ['00', '01', '10', '11'], colors: ['#ffffff', '#ffd23f', '#d4202a', '#000000'] },
    4: { name: '16 Arcade colors', len: 1, codes: [...'0123456789abcdef'], colors: ARCADE },
  };
  const EMPTY = 'repeating-conic-gradient(#d5d8e0 0 25%,#fff 0 50%) 0 0/12px 12px';
  const st = { kind: 1, w: 8, h: 8, mode: 'draw', cells: [], text: '', brush: 1, code: false };
  function pictures() {
    const K = KINDS[st.kind], N = st.w * st.h; if (st.cells.length !== N) st.cells = Array(N).fill(0);
    const size = Math.min(40, Math.floor(400 / Math.max(st.w, st.h))), bg = v => K.colors[v] || EMPTY;
    const set = (k, v) => { st[k] = v; if (k === 'kind') { st.brush = 1; st.cells = []; st.text = ''; } if (k === 'w' || k === 'h') st.cells = []; st.code = false; pictures(); };
    const number = (k, t) => h('label', {}, t + ' ', h('input', { type: 'number', min: 1, max: 16, value: st[k], className: 'num2', onchange: e => set(k, Math.max(1, Math.min(16, Math.round(+e.target.value) || 8))) }));
    const grid = h('div', { className: 'gridbox' }); grid.style.gridTemplateColumns = `repeat(${st.w},${size}px)`;
    const paint = cells => grid.replaceChildren(...cells.map((v, i) => {
      const b = h('button', { type: 'button', disabled: st.mode !== 'draw', onclick: () => { st.cells[i] = st.cells[i] === st.brush ? 0 : st.brush; b.style.background = bg(st.cells[i]); label(); out(); } });
      const label = () => b.setAttribute('aria-label', `Row ${Math.floor(i / st.w) + 1}, column ${i % st.w + 1}: ${v === undefined ? 'missing' : K.codes[st.mode === 'draw' ? st.cells[i] : v]}`);
      b.style.cssText = `width:${size}px;height:${size}px;background:${v === undefined ? '#c9b8ea' : bg(v)}`; label(); return b;
    }));
    const msg = h('div', { className: 'msg' }); msg.style.fontFamily = 'monospace'; msg.style.fontSize = '18px';
    const out = () => { msg.hidden = !st.code; msg.textContent = Array.from({ length: st.h }, (_, r) => st.cells.slice(r * st.w, r * st.w + st.w).map(v => K.codes[v]).join(K.len > 1 ? ' ' : '')).join('\n'); };
    const key = h('div', { className: 'key' }, ...K.codes.map((c, i) => { const s = h('span', {}, h('i'), c + (i === 0 && st.kind === 4 ? ' empty' : '')); s.firstChild.style.background = bg(i); return s; }));
    const side = h('div');
    if (st.mode === 'draw') {
      paint(st.cells); out();
      side.append(picker('Paint with', K.codes.map((c, i) => [i, c]).filter(([i]) => i || st.kind > 1), st.brush, v => { st.brush = v; }), h('p', {}, 'Click a square to paint it. Click it again to clear it.'),
        h('div', { className: 'pick' }, h('button', { type: 'button', onclick: () => { st.code = !st.code; out(); } }, 'Show or hide the code'), h('button', { type: 'button', onclick: () => { if (confirm('Clear the whole picture?')) { st.cells = []; pictures(); } } }, 'Clear')), msg);
    } else {
      const err = h('p', { className: 'msg' }), box = h('textarea', { value: st.text, spellcheck: false, oninput: () => { st.text = box.value; read(); } }); box.setAttribute('aria-label', 'Picture code, one row on each line');
      const read = () => {
        const rows = st.text.toLowerCase().split('\n').map(r => r.replace(/[\s,]/g, '').replace(/\./g, st.kind === 4 ? '0' : '.')).filter((r, i, a) => r || i < a.length - 1), cells = Array(N).fill(undefined), bad = [];
        const word = st.kind === 4 ? 'numbers or letters' : 'bits';
        rows.forEach((r, y) => {
          const odd = [...r].find(ch => !(st.kind === 4 ? '0123456789abcdef' : '01').includes(ch));
          if (odd) return bad.push(`Row ${y + 1} has “${odd}” in it. That isn’t part of this code.`);
          if (y >= st.h) return;
          if (r.length !== st.w * K.len) bad.push(`Row ${y + 1} has ${r.length} ${word}. It needs ${st.w * K.len}.`);
          for (let x = 0; x < st.w; x++) { const v = K.codes.indexOf(r.slice(x * K.len, x * K.len + K.len)); if (v >= 0) cells[y * st.w + x] = v; }
        });
        if (rows.length !== st.h) bad.push(`You have ${rows.length} rows. The picture needs ${st.h}.`);
        paint(cells); err.textContent = !st.text.trim() ? 'Type your code. Press Enter after each row.' : bad.length ? bad.slice(0, 4).join('\n') : 'Every row is the right length.';
      };
      side.append(box, err); read();
    }
    panel.replaceChildren(h('h2', {}, 'Pictures'), picker('Colors', Object.entries(KINDS).map(([k, v]) => [+k, v.name]), st.kind, v => set('kind', v)),
      h('div', { className: 'pick' }, number('w', 'Width'), number('h', 'Height')), picker('I want to', [['draw', 'Click to draw'], ['type', 'Type the code']], st.mode, v => set('mode', v)),
      h('h3', {}, 'Code key'), key, h('div', { className: 'lab' }, h('div', {}, grid), side));
  }

  // ---- Mix: red, green and blue light
  function mix() {
    const c = [0, 0, 0], hx = () => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    const mine = h('div', { className: 'swatch' }), goal = h('div', { className: 'swatch' }), say = h('p', { className: 'msg' }), res = h('p', { className: 'msg', hidden: true }); let showHex = false, target = null, last = -1;
    const T = [[255, 140, 0], [120, 0, 160], [255, 150, 190], [0, 120, 120], [130, 80, 30], [170, 230, 60], [90, 90, 90], [0, 60, 150]];
    const ins = [], box = h('input', { className: 'num2', maxLength: 7, value: '', oninput: () => { const m = /^#?([0-9a-f]{6})$/i.exec(box.value.trim()); if (m) { for (let i = 0; i < 3; i++) c[i] = parseInt(m[1].slice(i * 2, i * 2 + 2), 16); upd(true); } } }); box.style.width = '120px'; box.setAttribute('aria-label', 'Hex code');
    const hexRow = h('div', { className: 'pick', hidden: true }, h('b', {}, 'Type a hex code'), box);
    const upd = typed => { mine.style.background = `rgb(${c})`; ins.forEach((p, i) => p.forEach(e => { if (document.activeElement !== e || typed) e.value = c[i]; })); if (!typed) box.value = hx();
      say.textContent = `Red ${c[0]}, green ${c[1]}, blue ${c[2]}` + (showHex ? `\nHex code: ${hx()}` : ''); };
    const rows = ['Red', 'Green', 'Blue'].map((n, i) => { const ch = e => { c[i] = Math.max(0, Math.min(255, Math.round(+e.target.value) || 0)); upd(); };
      const a = h('input', { type: 'range', min: 0, max: 255, value: 0, oninput: ch }), b = h('input', { type: 'number', min: 0, max: 255, value: 0, oninput: ch }); a.setAttribute('aria-label', n + ' slider'); b.setAttribute('aria-label', n + ' number'); a.style.accentColor = ['#d4202a', '#2e8b3a', '#1f4fd8'][i]; ins.push([a, b]); return h('div', { className: 'slide' }, h('span', {}, n), a, b); });
    const goalBox = h('div', { hidden: true }, h('b', {}, 'Match this color'), goal);
    panel.replaceChildren(h('h2', {}, 'Mix'), h('p', {}, 'Slide or type how much red, green and blue light to use, from 0 to 255.'), h('div', { className: 'lab' }, h('div', {}, h('b', {}, 'My color'), mine), goalBox), ...rows, say,
      picker('Hex code', [[false, 'Hide it'], [true, 'Show it']], false, v => { showHex = v; hexRow.hidden = !v; upd(); }), hexRow,
      h('div', { className: 'pick' }, h('button', { type: 'button', onclick: () => { do last = Math.floor(Math.random() * T.length); while (T[last] === target); target = T[last]; goal.style.background = `rgb(${target})`; goalBox.hidden = false; res.hidden = true; } }, 'Give me a color to match'),
        h('button', { type: 'button', onclick: () => { res.hidden = false; if (!target) return res.textContent = 'Click “Give me a color to match” first.'; const d = target.map((v, i) => v - c[i]), far = d.map(Math.abs); if (Math.max(...far) <= 25) return res.textContent = 'You matched it!'; const i = far.indexOf(Math.max(...far)); res.textContent = `Not yet. Try ${d[i] > 0 ? 'more' : 'less'} ${['red', 'green', 'blue'][i]}.`; } }, 'Check my match')), res); upd();
  }

  // ---- See: a picture as numbers
  const CAT = ['0100000010', '0110000110', '0111111110', '0111111110', '0121111210', '0111111110', '0111221110', '0011111100', '0001111000', '0000000000'];
  const near = (v, r, c) => v + ((r * 7 + c * 13) % 9) - 4;
  const pics = {
    a: Array.from({ length: 10 }, (_, r) => Array.from({ length: 10 }, (_, c) => near(+CAT[r][c] === 0 ? 235 : +CAT[r][c] === 1 ? 90 : 15, r, c))),
    b: Array.from({ length: 10 }, (_, r) => Array.from({ length: 10 }, (_, c) => { const v = +((CAT[r - 1] || '')[c - 1] || 0); return near(v === 0 ? 60 : v === 1 ? 190 : 245, r, c); })),
  };
  function see() {
    let p = 'a', view = 'n', edges = false; const t = h('table', { className: 'nums' });
    const draw = () => t.replaceChildren(...pics[p].map(row => h('tr', {}, ...row.map((v, i) => { const d = h('td', {}, view === 'p' ? '' : String(v)); if (view !== 'n') { d.style.background = `rgb(${v},${v},${v})`; d.style.color = v > 128 ? '#000' : '#fff'; } if (edges && i && Math.abs(v - row[i - 1]) > 60) d.className = 'edge'; return d; }))));
    panel.replaceChildren(h('h2', {}, 'See'), h('p', {}, 'This is what a computer gets: one number for each pixel. 0 is black, 255 is white, and the numbers between are grays.'),
      picker('Photo', [['a', 'Photo 1'], ['b', 'Photo 2']], p, v => { p = v; draw(); }), picker('Show', [['n', 'Numbers only'], ['b', 'Numbers and grays'], ['p', 'Picture only']], view, v => { view = v; draw(); }),
      picker('Edges', [[false, 'Hide edges'], [true, 'Mark edges']], false, v => { edges = v; draw(); }), t); draw();
  }

  const TABS = { zoom: ['Zoom', zoom], switches: ['Switches', switches], pictures: ['Pictures', pictures], mix: ['Mix', mix], see: ['See', see] };
  const go = () => { const id = TABS[location.hash.slice(1)] ? location.hash.slice(1) : 'zoom'; $('#tabs').replaceChildren(...Object.entries(TABS).map(([k, [n]]) => { const b = h('button', { type: 'button', role: 'tab', onclick: () => { location.hash = k; } }, n); b.setAttribute('aria-selected', k === id); return b; })); TABS[id][1](); };
  addEventListener('hashchange', go); go();
  window.pixelLab = { pics, KINDS, st, pictures };   // for the tests in General/design/pixel-pictures
})();
