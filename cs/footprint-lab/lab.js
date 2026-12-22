// Footprint Lab (Grade 7 Unit 4). Everyone and everything in here is made up, except the map. Nothing is saved or sent anywhere.
(() => {
  const $ = id => document.getElementById(id), panel = $('panel');
  const all = (q, f) => panel.querySelectorAll(q).forEach(f);

  // ---- Day: which parts of a footprint did Jordan choose?
  const DAY = [
    ['7:05', '🐶', 'Jordan posts a photo of the dog.', 1, 'Jordan chose to share it.'],
    ['7:30', '🗺️', 'The map app saves every place the phone goes.', 0, 'Jordan never pressed a “save” button. The app did it.'],
    ['8:10', '💻', 'A website notes what kind of device Jordan is using.', 0, 'Websites can tell this as soon as you visit.'],
    ['12:15', '💬', 'Jordan writes a comment on a friend’s video.', 1, 'Jordan typed it and pressed send.'],
    ['3:40', '👟', 'A store’s website remembers which shoes Jordan looked at.', 0, 'Jordan only looked. The website kept a record.'],
    ['4:00', '📝', 'Jordan types a name and birthday to join a game.', 1, 'Jordan filled in the form.'],
    ['5:20', '⭐', 'Jordan gives a pizza place five stars.', 1, 'A review is something you choose to share.'],
    ['8:00', '📺', 'A video app counts how long Jordan watches each video.', 0, 'Jordan didn’t tell the app. It measured.']];
  function tabDay() {
    const said = {};
    panel.innerHTML = `<h2>Jordan’s day online</h2><p>Jordan is made up. For each card, decide: did Jordan <b>choose</b> to share it (active), or was it <b>collected</b> without Jordan doing anything (passive)?</p><div class="cards">${DAY.map((d, i) => `<div class="c" id="d${i}"><div class="e">${d[1]}</div><small>${d[0]}</small><b>${d[2]}</b><div class="pick" role="group" aria-label="${d[2]}"><button data-i="${i}" data-v="1" aria-pressed="false">Active</button><button data-i="${i}" data-v="0" aria-pressed="false">Passive</button></div></div>`).join('')}</div><button class="btn" id="ck">Check my sorting</button><div id="r" aria-live="polite"></div>`;
    all('[data-i]', b => b.onclick = () => { said[b.dataset.i] = +b.dataset.v; all(`[data-i="${b.dataset.i}"]`, x => x.setAttribute('aria-pressed', x === b)); $('d' + b.dataset.i).className = 'c'; const n = $('d' + b.dataset.i).querySelector('.why'); if (n) n.remove(); });
    $('ck').onclick = () => { const left = DAY.length - Object.keys(said).length; if (left) { $('r').innerHTML = `<div class="msg">Sort every card first. ${left} left.</div>`; return; }
      let ok = 0; DAY.forEach((d, i) => { const good = said[i] === d[3], c = $('d' + i); ok += good; c.className = 'c ' + (good ? 'ok' : 'no'); const o = c.querySelector('.why'); if (o) o.remove(); c.insertAdjacentHTML('beforeend', `<small class="why"><b>${good ? '✓' : 'Look again:'} ${d[3] ? 'Active.' : 'Passive.'}</b> ${d[4]}</small>`); });
      $('r').innerHTML = `<div class="msg"><b>${ok} of ${DAY.length}.</b> Half of Jordan’s footprint today was collected without Jordan sharing anything.</div>`; };
  }

  // ---- Clues: build a profile of a made-up person
  const CLUES = [['🎮', 'Game username', 'goalie_casey'], ['🎂', 'Photo, posted May 4', 'A birthday cake with 13 candles.'], ['🎺', 'Comment', '“Band ran late again. See everyone at Lakeview Middle tomorrow!”'], ['🌮', 'Review', '“Best tacos in Maple Grove. We walk here every Friday after school.”'], ['🐾', 'Photo', 'A dog. The tag on its collar says Biscuit.'], ['🌙', 'Game profile', 'Usually online 8:00 to 10:00 at night.'], ['🥅', 'Team web page', 'Maple Grove Hawks, number 1: Casey R., goalkeeper.'], ['🏠', 'Video called “Our new house!”', 'The number on the front door is 214.']];
  function tabClues() {
    panel.innerHTML = `<h2>Clues about Casey</h2><p>Casey is made up. Each card is something Casey, a friend or a team put online. Turn over one card at a time. Each one looks harmless by itself.</p><div class="cards">${CLUES.map((c, i) => `<div class="c" id="c${i}"><div class="e">${c[0]}</div><small>${c[1]}</small><div class="pick"><button data-i="${i}">Turn over</button></div></div>`).join('')}</div><div id="r" class="msg" aria-live="polite">Cards turned over: 0 of ${CLUES.length}</div>`;
    let n = 0; all('[data-i]', b => b.onclick = () => { const i = b.dataset.i; b.parentNode.remove(); $('c' + i).insertAdjacentHTML('beforeend', `<b>${CLUES[i][2]}</b>`); n++; $('r').innerHTML = `Cards turned over: ${n} of ${CLUES.length}` + (n === CLUES.length ? '. <b>Now put them together in your guide.</b>' : ''); });
  }

  // ---- Post: what changes when you add a detail, and when the audience changes?
  const BITS = [['name', 'Full name', 'Riley Santos'], ['shirt', 'School shirt', 'Shirt says Lakeview Middle'], ['where', 'Place', '📍 Maple Field'], ['when', 'Day and time', 'Every Tuesday at 4:00!'], ['phone', 'Phone number', 'Need a ride? Text 555-0142'], ['friend', 'Friend’s name', 'With my friend Ana']];
  const WHO = { family: 'Close family', school: 'People at school', anyone: 'Anyone' };
  function tabPost() {
    const on = {}; let who = 'family';
    panel.innerHTML = `<h2>Build a post</h2><p>Riley is made up, and so is the phone number. Add details to the post. Then change who can see it.</p><div class="lab"><div><div class="post"><div class="ph">⚽</div><p><b id="nm"></b> We won! Best game ever.</p><div id="det"></div></div></div><div><label>Add or remove a detail</label><div class="pick" id="b">${BITS.map(b => `<button data-b="${b[0]}" aria-pressed="false">${b[1]}</button>`).join('')}</div><label>Who can see it?</label><div class="pick">${Object.entries(WHO).map(([k, v]) => `<button data-w="${k}" aria-pressed="${k === who}">${v}</button>`).join('')}</div><div id="r" aria-live="polite"></div></div></div>`;
    const go = () => {
      $('nm').textContent = on.name ? 'Riley Santos' : 'riley';
      $('det').innerHTML = BITS.filter(b => on[b[0]] && b[0] !== 'name').map(b => `<p>${b[2]}</p>`).join('');
      const good = { family: ['Family gets to celebrate with Riley.'], school: ['Friends can say “Nice game!”'], anyone: ['Lots of people might like it.'] }[who], bad = [];
      if (on.where && on.when) { if (who === 'family') good.push('They know where and when to come and cheer.'); else bad.push(`${who === 'anyone' ? 'A stranger' : 'Anyone at school'} knows exactly where Riley will be next Tuesday at 4:00.`); }
      else if (on.where && who === 'anyone') bad.push('A stranger knows a place Riley goes.'); else if (on.when && who === 'anyone') bad.push('A stranger knows when Riley is busy.');
      if (who === 'anyone') { if (on.shirt) bad.push('A stranger knows which school Riley goes to.'); if (on.name) bad.push('This post can show up when someone searches Riley’s name, even years from now.'); if (on.name && on.shirt) bad.push('Name plus school makes Riley easy to find.'); }
      if (on.phone) { if (who === 'family') good.push('Family can text about a ride. They probably have the number already.'); else bad.push(who === 'anyone' ? 'Any stranger can call or text Riley.' : 'The number can be passed around the whole school.'); }
      if (on.friend && who !== 'family') bad.push('Ana is in the post too. Did Ana say yes?');
      if (who !== 'anyone') bad.push('Somebody could still take a screenshot and share it.');
      $('r').innerHTML = `<div class="msg"><b>What Riley gets</b><ul class="see">${good.map(x => `<li>${x}</li>`).join('')}</ul><b>What it could cost</b><ul class="see">${(bad.length ? bad : ['Not much. There are no details to put together.']).map(x => `<li>${x}</li>`).join('')}</ul></div>`; };
    all('[data-b]', b => b.onclick = () => { on[b.dataset.b] = !on[b.dataset.b]; b.setAttribute('aria-pressed', on[b.dataset.b]); go(); });
    all('[data-w]', b => b.onclick = () => { who = b.dataset.w; all('[data-w]', x => x.setAttribute('aria-pressed', x === b)); go(); });
    go();
  }

  // ---- Settings of a made-up app. Every one starts at the default.
  const SETS = [
    ['post', 'Who can see my posts', ['Anyone', 'Friends'], 'Strangers can see every post.', 'Fewer people see and like your posts.'],
    ['msg', 'Who can message me', ['Anyone', 'Friends'], 'Strangers can send you messages.', 'Someone new has to add you as a friend first.'],
    ['loc', 'Location', ['On', 'Off'], 'Your posts show where you are.', 'No place names on your posts.'],
    ['find', 'Let people find me by phone number', ['On', 'Off'], 'Anyone with your number can find your account.', 'Friends have to ask for your username.'],
    ['con', 'Contacts', ['On', 'Off'], 'The app has a copy of your friends’ names and numbers.', 'You add friends one at a time.'],
    ['mic', 'Microphone', ['On', 'Off'], 'The app is allowed to use your microphone.', 'You turn it on when you want to record.'],
    ['two', 'Two-step verification', ['Off', 'On'], 'A stolen password is enough to get in.', 'Signing in on a new device takes a few more seconds.'],
    ['act', 'Show when I’m online', ['On', 'Off'], 'People can tell when you’re awake and on your phone.', 'Friends can’t see if you’re there.']];
  function tabSettings() {
    const st = SETS.map(() => 0);
    panel.innerHTML = `<h2>PicPond settings</h2><p>PicPond is a made-up photo app. This is a brand-new account. Every setting is still at its <b>default</b>, the way the company set it.</p><div class="lab"><div id="s"></div><div><div class="msg" id="r" aria-live="polite"></div><button class="btn" id="re">Back to the defaults</button></div></div>`;
    const go = f => { $('s').innerHTML = SETS.map((x, i) => `<div class="set"><div><b>${x[1]}</b></div><button data-i="${i}" class="${st[i] ? '' : 'open'}" aria-label="${x[1]}: ${x[2][st[i]]}. Click to change.">${x[2][st[i]]}</button></div>`).join('');
      const a = SETS.filter((x, i) => !st[i]), b = SETS.filter((x, i) => st[i]);
      $('r').innerHTML = `<b>Right now</b><ul class="see">${a.length ? a.map(x => `<li>${x[3]}</li>`).join('') : '<li>You changed every setting.</li>'}</ul>${b.length ? `<b>What you gave up</b><ul class="see">${b.map(x => `<li>${x[4]}</li>`).join('')}</ul>` : ''}`;
      all('[data-i]', q => q.onclick = () => { st[q.dataset.i] ^= 1; go(q.dataset.i); }); if (f !== undefined) panel.querySelector(`[data-i="${f}"]`).focus(); };
    $('re').onclick = () => { st.fill(0); go(); }; go();
  }

  // ---- Feed: likes change what comes next
  const T = { Dogs: ['🐕', ['Puppy learns to swim', 'Dog waits at the bus stop', 'Three dogs, one couch', 'Dog steals a sandwich', 'Puppy hears a trumpet', 'Dog opens the fridge']], Soccer: ['⚽', ['Amazing long shot', 'Goalie saves two in a row', 'Trick to try at recess', 'Muddiest game ever', 'Tiny kids’ soccer game', 'Goal from midfield']], Baking: ['🧁', ['Cookies in 60 seconds', 'Cake that looks like a shoe', 'Bread rising, sped up', 'Giant cinnamon roll', 'Frosting fail', 'Pie with 12 apples']], Drawing: ['✏️', ['Draw a dragon', 'One-line drawings', 'Chalk art on a sidewalk', 'Comic in four boxes', 'How to shade a ball', 'Sketchbook tour']], Space: ['🪐', ['Sunrise from orbit', 'How big is Jupiter?', 'Rocket lands standing up', 'Dust storm on Mars', 'Moon through a telescope', 'Eating in space']], Music: ['🎵', ['Song played on glasses', 'Drum solo on buckets', 'Learn one chord', 'Marching band flips', 'Piano with mittens on', 'Beat made from door sounds']] };
  function tabFeed() {
    const names = Object.keys(T), w = {}, at = {}; names.forEach((n, i) => { w[n] = 1; at[n] = 0; }); let round = 0, feed = [], act = {}, show = false;
    const pct = () => { const s = names.reduce((a, n) => a + w[n], 0); return names.map(n => [n, Math.round(100 * w[n] / s)]).sort((a, b) => b[1] - a[1]); };
    const next = () => { round++; act = {}; const s = names.reduce((a, n) => a + w[n], 0), top = Math.max(...names.map(n => w[n])), flat = names.every(n => Math.abs(w[n] - w.Dogs) < 1e-9);
      let pick = [];
      if (flat) pick = names.slice(); else { const q = names.map(n => [n, 5 * w[n] / s]); q.forEach(x => { for (let i = 0; i < Math.floor(x[1]); i++) pick.push(x[0]); }); q.sort((a, b) => (b[1] % 1) - (a[1] % 1)).forEach(x => { if (pick.length < 5) pick.push(x[0]); }); const rest = names.filter(n => !pick.includes(n)); pick.push(rest.length ? rest[round % rest.length] : names[round % 6]); }
      feed = pick.map(n => [n, T[n][1][at[n]++ % 6]]); draw(); };
    const draw = () => {
      panel.innerHTML = `<h2>A feed that learns</h2><p>This feed is made up. The only thing it knows is what you click here.</p><div class="msg"><b>Round ${round}.</b> Click a button on any post, or just scroll past. Then load more.</div><div class="cards">${feed.map((f, i) => `<div class="c"><div class="e">${T[f[0]][0]}</div><small>${f[0]}</small><b>${f[1]}</b><div class="pick" role="group" aria-label="${f[1]}">${[['like', '👍 Like'], ['stay', '👀 Watch it all'], ['no', '🚫 Not interested']].map(a => `<button data-i="${i}" data-a="${a[0]}" aria-pressed="${act[i] === a[0]}">${a[1]}</button>`).join('')}</div></div>`).join('')}</div><div class="pick"><button id="mo">Load more posts</button><button id="sh" aria-pressed="${show}">${show ? 'Hide' : 'Show'} what the app guesses</button><button id="re">Start over</button></div><div id="g" aria-live="polite"></div>`;
      if (show) $('g').innerHTML = `<div class="msg"><b>The app’s guess: what you want to see</b>${pct().map(p => `<div class="bar"><span>${p[0]}</span><span><i style="width:${p[1]}%"></i></span><span>${p[1]}%</span></div>`).join('')}The guess changes each time you load more posts.</div>`;
      all('[data-a]', b => b.onclick = () => { const i = b.dataset.i; act[i] = act[i] === b.dataset.a ? '' : b.dataset.a; all(`[data-i="${i}"]`, x => x.setAttribute('aria-pressed', act[i] === x.dataset.a)); });
      $('sh').onclick = () => { show = !show; draw(); }; $('re').onclick = tabFeed;
      $('mo').onclick = () => { const any = Object.values(act).some(Boolean); names.forEach(n => { const a = feed.map((f, i) => f[0] === n ? act[i] || '' : null).filter(x => x !== null); if (a.includes('no')) w[n] *= 0.45; else if (a.includes('like')) w[n] += 2 + 0.5 * a.filter(x => x === 'like').length; else if (a.includes('stay')) w[n] += 2; else if (any && a.length) w[n] *= 0.85; }); next(); scrollTo({ top: panel.offsetTop - 70 }); }; };
    next();
  }

  // ---- Map: homes with no internet, by Indiana county (Census)
  const COL = ['#FBD9BF', '#F3AE7A', '#E07F3A', '#B5520F', '#6E2F08'], CUT = [5, 8, 11, 15];
  const step = v => CUT.filter(c => v >= c).length, KEY = ['Under 5%', '5% to 7.9%', '8% to 10.9%', '11% to 14.9%', '15% or more'];
  function tabMap() {
    const C = INDIANA.counties, f = n => n.toLocaleString('en-US');
    panel.innerHTML = `<h2>Homes with no internet in Indiana</h2><p>Darker means a bigger share of homes with no internet at all. Click a county, or choose one from the list.</p><div class="lab"><div><svg class="map" viewBox="-4 -4 262 414" role="img" aria-label="Map of Indiana counties. Use the list to choose a county.">${C.map((c, i) => `<path d="${c[5]}" data-i="${i}" fill="${COL[step(c[3])]}"><title>${c[0]} County: ${c[3]}%</title></path>`).join('')}</svg><div class="key">${KEY.map((k, i) => `<span><i style="background:${COL[i]}"></i>${k}</span>`).join('')}</div></div><div><label for="co">County</label><select id="co"><option value="">Choose a county</option>${C.map((c, i) => `<option value="${i}">${c[0]}</option>`).join('')}</select><div id="r" aria-live="polite"></div><div class="msg"><b>All of Indiana:</b> ${INDIANA.state[2]}% of homes have no internet. That’s ${f(INDIANA.state[1])} homes.<br><b>United States:</b> ${INDIANA.us[2]}%</div><p><small>Numbers: U.S. Census Bureau, American Community Survey, ${INDIANA.years}, table B28002. They come from a survey, so they’re close, not exact. The map shows how many homes have no internet. It doesn’t say why.</small></p></div></div>`;
    const go = i => { if (i === '') return; const c = C[i]; $('co').value = i; all('path', p => p.classList.toggle('on', p.dataset.i === String(i))); const p = panel.querySelector(`path[data-i="${i}"]`); p.parentNode.appendChild(p);
      $('r').innerHTML = `<div class="msg"><b>${c[0]} County</b><div class="bignum">${c[3]}%</div>of homes have no internet. That’s about ${f(Math.round(c[2] / 10) * 10)} of ${f(Math.round(c[1] / 10) * 10)} homes.<br>Another <b>${c[4]}%</b> have only a phone data plan.</div>`; };
    all('path', p => p.onclick = () => go(p.dataset.i)); $('co').onchange = e => go(e.target.value);
  }

  const TABS = { day: ['Day', tabDay], clues: ['Clues', tabClues], post: ['Post', tabPost], settings: ['Settings', tabSettings], feed: ['Feed', tabFeed], map: ['Map', tabMap] };
  $('tabs').innerHTML = Object.entries(TABS).map(([k, t]) => `<button role="tab" data-t="${k}">${t[0]}</button>`).join('');
  const open = () => { const k = TABS[location.hash.slice(1)] ? location.hash.slice(1) : 'day'; $('tabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === k)); TABS[k][1](); };
  $('tabs').onclick = e => { const k = e.target.dataset.t; if (k) { history.replaceState(null, '', '#' + k); open(); } };
  addEventListener('hashchange', open); open();
})();
