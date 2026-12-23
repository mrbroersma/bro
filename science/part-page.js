// Unit page: lists the parts in #parts. Part page (part.html?p=N): shows one part day by day. Data: units/unit-N/parts.js
(function () {
  var n = +document.body.dataset.unit, P = window.PARTS || [];
  var u = window.UNITS.filter(function (x) { return x.num === n; })[0], s = window.SUBJECTS[u.subject];
  document.documentElement.style.setProperty("--c", s.color);
  document.documentElement.style.setProperty("--cd", s.dark);
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) p.appendChild(arguments[i]); return p; }

  var list = document.getElementById("parts");
  if (list) {
    P.forEach(function (x, i) {
      var a = el("a", "part-card" + (x.draft ? " draft" : "")); a.href = "part.html?p=" + (i + 1);
      add(a, el("span", "part-num", "Part " + (i + 1) + (x.draft ? " · Draft" : "")), el("b", "", x.title), el("span", "part-q", x.question), el("span", "part-len", x.length));
      list.appendChild(a);
    });
    return;
  }

  var k = +(new URLSearchParams(location.search).get("p") || 1), x = P[k - 1];
  if (!x) { document.getElementById("title").textContent = "Part not found"; return; }
  document.title = "Part " + k + ": " + x.title + " · Unit " + n + " · 8th Grade Science";
  document.getElementById("eyebrow").textContent = "Unit " + n + " · Part " + k + (x.draft ? " · Draft" : "");
  document.getElementById("title").textContent = x.title;
  document.getElementById("goal").textContent = x.question;
  document.getElementById("info").textContent = x.length;

  var waiting = [];
  var KIND = {
    slides: ["slides", "📽", "Slides", "Today’s slides"], packet: ["notes", "🖨", "Student Packet", "The paper pages"],
    guide: ["guide", "🔬", "Activity Guide", "Open my copy"], groupLab: ["guide", "👥", "Group Lab Data", "One shared copy for your group"]
  };
  function button(kind, day) {
    if (!x[kind]) return null;
    var d = KIND[kind], a = el("a", "mbtn " + d[0]); a.target = "_blank"; a.rel = "noopener";
    var sub = kind === "slides" && !day ? "All of Part " + k : d[3];
    if (kind === "slides") a.href = "https://docs.google.com/presentation/d/" + x.slides + "/edit" + (day ? "#slide=id.p" + day.slide : "");
    else if (kind === "packet") a.href = "https://docs.google.com/document/d/" + x.packet + "/preview";
    else {
      a.href = window.NEW_SCRIPT_URL + "?a=" + encodeURIComponent(x[kind]) + (window.SCI_PREVIEW ? "&preview=1" : "");
      if (window.SCI_PREVIEW) sub = "Open the master (preview)"; else waiting.push({ key: x[kind], el: a });
    }
    var ic = el("span", "ic", d[1]); ic.setAttribute("aria-hidden", "true");
    return add(a, ic, el("span", "lb", d[2]), el("span", "sub", sub));
  }

  var mats = document.getElementById("materials");
  ["guide", "groupLab", "slides", "packet"].forEach(function (m) { var b = button(m); if (b) mats.appendChild(b); });
  if (!mats.children.length) document.getElementById("mat-panel").hidden = true;
  document.getElementById("draft-note").hidden = !x.draft;

  var ol = document.getElementById("days");
  x.days.forEach(function (d, i) {
    if (typeof d === "string") d = { title: d };
    var li = el("li", "day" + (/^(Quiz|Unit test)/.test(d.title) ? " quiz" : "")), body = el("div", "day-body");
    li.appendChild(el("span", "day-n", "Day " + (i + 1)));
    var h = el("h3", "", d.title); if (d.kind) h.appendChild(el("span", "day-kind", d.kind)); body.appendChild(h);
    if (d.do) body.appendChild(el("p", "", d.do));
    if (d.out) body.appendChild(add(el("p", "day-out"), el("b", "", "Have out: "), document.createTextNode(d.out.join(" · "))));
    var row = el("div", "mbtns"); (d.use || []).forEach(function (m) { var b = button(m, d); if (b) row.appendChild(b); });
    if (row.children.length) body.appendChild(row);
    ol.appendChild(add(li, body));
  });

  function fill(id, rows, make) { if (!rows) return; var box = document.getElementById(id); rows.forEach(function (r) { box.appendChild(make(r)); }); document.getElementById(id + "-panel").hidden = false; }
  fill("targets", x.targets, function (t) { return el("li", "", "I can " + t.charAt(0).toLowerCase() + t.slice(1)); });
  fill("standards", x.standards, function (c) {
    var s = (window.STANDARDS || {})[c] || { text: "" };
    return add(el("li"), el("b", "", c + (s.essential ? " (Essential)" : "") + ": "), document.createTextNode(s.text));
  });
  fill("vocab", x.vocab, function (v) { return add(el("div"), el("dt", "", v[0]), el("dd", "", v[1])); });
  if (x.verse) { var v = document.getElementById("verse"); v.textContent = "✝ " + x.verse; v.hidden = false; }

  var nav = document.getElementById("nav");
  [[k - 1, "nav-prev", "← Part "], [k + 1, "nav-next", "Part "]].forEach(function (y) {
    var o = P[y[0] - 1]; if (!o) return;
    var a = el("a", y[1]); a.href = "part.html?p=" + y[0];
    nav.appendChild(add(a, el("span", "", y[2] + y[0] + (y[1] === "nav-next" ? " →" : "")), el("b", "", o.title)));
  });

  // Guides stay locked until Open is checked in the registry.
  if (waiting.length && window.STATUS_URL) {
    waiting.forEach(function (g) { g.el.classList.add("wait"); });
    fetch(window.STATUS_URL, { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (csv) {
      var st = {}; csv.split(/\r?\n/).forEach(function (l) { var c = l.split(","); if (c.length > 1) st[c[0].trim().toLowerCase()] = c[1].trim().toUpperCase(); });
      waiting.forEach(function (g) {
        g.el.classList.remove("wait");
        if (st[g.key.toLowerCase()] !== "FALSE") return;
        g.el.classList.add("locked"); g.el.removeAttribute("href");
        g.el.querySelector(".ic").textContent = "🔒"; g.el.querySelector(".sub").textContent = "Your teacher will open this";
      });
    }).catch(function () { waiting.forEach(function (g) { g.el.classList.remove("wait"); }); });
  }
})();
