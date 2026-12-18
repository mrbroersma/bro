// Day 5: a ready-to-use picture (with its license) on each client's "Image they need" card.
// Loaded by exam.js. Finds the paragraph holding a client's image text and adds the picture and credit under it.
(function () {
  var IMG = {
    auto: ["Car and Tire at the Shop", "exam-auto.svg"],
    league: ["Soccer Ball by the Goal", "exam-league.svg"],
    church: ["Sunrise and Cross", "exam-church.svg"],
    retail: ["New Arrivals Clothing Rack", "exam-retail.svg"],
    farm: ["Cornfield, Barn and Tractor", "exam-farm.svg"]
  };
  var AUTHOR = "CFDA Class Art", LIC = "CC BY 4.0", LIC_URL = "https://creativecommons.org/licenses/by/4.0/";
  function el(tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; }
  function build(info) {
    var src = new URL("img/" + info[1], document.baseURI).href;
    var box = el("div", "border:2px dashed #C2410C;border-radius:12px;padding:14px;margin:12px 0;background:#FFF7ED;color:#1F2937");
    box.appendChild(el("div", "font-weight:700;margin-bottom:8px", "Use this picture for your client (it is free to use with credit):"));
    var pic = el("img", "width:100%;max-width:520px;display:block;border-radius:8px;border:1px solid #D1D5DB");
    pic.alt = info[0]; pic.src = src;
    var tmp = new Image();
    tmp.onload = function () {
      try {
        var c = document.createElement("canvas"); c.width = 1200; c.height = 800;
        c.getContext("2d").drawImage(tmp, 0, 0, 1200, 800);
        pic.src = c.toDataURL("image/png");
      } catch (e) {}
    };
    tmp.src = src;
    box.appendChild(pic);
    box.appendChild(el("div", "margin:10px 0 4px", "How to use it: right-click the picture, choose Copy image, then click on Slide 28 and press Ctrl + V."));
    var cr = el("div", "background:#fff;border:1px solid #D1D5DB;border-radius:8px;padding:10px 12px;line-height:1.6");
    cr.appendChild(el("div", "font-weight:700", "Credit (copy this into the Credit box):"));
    cr.appendChild(el("div", "", "Title: " + info[0]));
    cr.appendChild(el("div", "", "Author: " + AUTHOR));
    cr.appendChild(el("div", "", "Source: " + src));
    var l = el("div", "", "License: " + LIC + " ");
    var a = el("a", "", "(read the license)"); a.href = LIC_URL; a.target = "_blank"; a.rel = "noopener";
    l.appendChild(a); cr.appendChild(l);
    box.appendChild(cr);
    return box;
  }
  function scan() {
    if (typeof COURSE === "undefined" || !COURSE.exam) return;
    var nodes = document.querySelectorAll("p, div, li, span");
    COURSE.exam.clients.forEach(function (cl) {
      var info = IMG[cl.id]; if (!info) return;
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n.children.length === 0 && !n.getAttribute("data-exam-img") && n.textContent.trim() === cl.image) {
          n.setAttribute("data-exam-img", "1");
          n.insertAdjacentElement("afterend", build(info));
        }
      }
    });
  }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== "loading") scan(); else document.addEventListener("DOMContentLoaded", scan);
})();
