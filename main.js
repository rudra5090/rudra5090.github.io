/* =============================================================
   main.js — interactivity + rendering from data.js
   Vanilla JS, no dependencies. Progressive enhancement.
   ============================================================= */
(function () {
  "use strict";
  var D = window.RUDRA || {};
  var docEl = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function elFrom(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------------- Theme ---------------- */
  (function theme() {
    $$(".theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = docEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
        docEl.setAttribute("data-theme", next);
        store("rudra-theme", next);
        window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
      });
    });
  })();

  /* ---------------- Loader ---------------- */
  (function loader() {
    var box = $("#loader");
    if (!box) return;
    var bar = $(".loader__bar span", box);
    var lines = $$(".loader__line", box);
    function finish() { box.classList.add("done"); setTimeout(function () { box.remove(); }, 550); }
    if (reduce) { finish(); return; }
    var i = 0;
    (function step() {
      if (i < lines.length) { lines[i].classList.add("in"); if (bar) bar.style.width = Math.round(((i + 1) / lines.length) * 100) + "%"; i++; setTimeout(step, 170); }
      else { setTimeout(finish, 260); }
    })();
    // hard cap so it never blocks
    setTimeout(finish, 2000);
    window.addEventListener("load", function () { setTimeout(finish, 400); });
  })();

  /* ---------------- Custom cursor ---------------- */
  (function cursor() {
    if (!fine || reduce) return;
    var dot = elFrom('<div class="cursor-dot"></div>');
    var ring = elFrom('<div class="cursor-ring"></div>');
    document.body.appendChild(dot); document.body.appendChild(ring);
    var rx = 0, ry = 0, x = 0, y = 0;
    document.addEventListener("mousemove", function (e) {
      x = e.clientX; y = e.clientY;
      dot.style.left = x + "px"; dot.style.top = y + "px";
      if (!document.body.classList.contains("cursor-ready")) document.body.classList.add("cursor-ready");
    });
    (function loop() { rx += (x - rx) * 0.18; ry += (y - ry) * 0.18; ring.style.left = rx + "px"; ring.style.top = ry + "px"; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", function (e) {
      if (e.target.closest("a,button,input,textarea,.pcard,.dna__node,.os-icon,.filter")) document.body.classList.add("cursor-hover");
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest("a,button,input,textarea,.pcard,.dna__node,.os-icon,.filter")) document.body.classList.remove("cursor-hover");
    });
  })();

  /* ---------------- Nav ---------------- */
  (function nav() {
    var bar = $("#nav");
    if (bar) window.addEventListener("scroll", function () { bar.classList.toggle("scrolled", window.scrollY > 24); }, { passive: true });
    var burger = $("#burger"), mnav = $("#mobileNav");
    if (burger && mnav) {
      burger.addEventListener("click", function () {
        var open = mnav.classList.toggle("open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      $$("a", mnav).forEach(function (a) { a.addEventListener("click", function () { mnav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; }); });
    }
    // active link via section observer
    var links = $$(".nav__links a");
    var map = {};
    links.forEach(function (a) { var id = a.getAttribute("href"); if (id && id.charAt(0) === "#") map[id.slice(1)] = a; });
    var secs = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (secs.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { links.forEach(function (l) { l.classList.remove("active"); }); var a = map[en.target.id]; if (a) a.classList.add("active"); } });
      }, { rootMargin: "-45% 0px -50% 0px" });
      secs.forEach(function (s) { io.observe(s); });
    }
  })();

  /* ---------------- Reveal on scroll ---------------- */
  (function reveal() {
    var items = $$(".reveal, .reveal-s");
    if (!items.length) return;
    if (reduce || !("IntersectionObserver" in window)) { items.forEach(function (i) { i.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (i) { io.observe(i); });
  })();

  /* ---------------- Fill profile links ---------------- */
  (function profile() {
    var p = D.profile || {};
    $$(".js-github").forEach(function (a) { if (p.github) a.href = p.github; });
    $$(".js-linkedin").forEach(function (a) { setLink(a, p.linkedin); });
    $$(".js-email").forEach(function (a) { if (p.email && p.email.indexOf("[ADD") === -1) { a.href = "mailto:" + p.email; a.textContent = p.email; } });
    $$(".js-resume").forEach(function (a) { if (p.resume) a.href = p.resume; });
    $$(".js-location").forEach(function (n) { if (p.location) n.textContent = p.location; });
    function setLink(a, url) { if (url && url.indexOf("[ADD") === -1) { a.href = url; } else { a.setAttribute("aria-disabled", "true"); a.classList.add("is-placeholder"); } }
  })();

  /* ---------------- Renderers ---------------- */
  function render(id, html) { var c = document.getElementById(id); if (c) c.innerHTML = html; return c; }

  // Ideas
  if (D.ideas) render("ideas", D.ideas.map(function (i) {
    return '<article class="idea"><div class="idea__n mono">' + esc(i.n) + '</div><h3 class="idea__t">' + esc(i.t) + '</h3><p class="idea__d">' + esc(i.d) + '</p></article>';
  }).join(""));

  // Developer DNA
  (function dna() {
    if (!D.dna) return;
    var nodes = render("dnaNodes", D.dna.map(function (d, idx) {
      return '<button class="dna__node' + (idx === 0 ? " active" : "") + '" data-i="' + idx + '">' + esc(d.key) + '</button>';
    }).join(""));
    var panel = $("#dnaPanel");
    function paint(idx) {
      var d = D.dna[idx];
      if (!panel || !d) return;
      panel.innerHTML = '<h3>' + esc(d.key) + '</h3><div class="role mono">' + esc(d.role) + '</div><ul class="dna__uses">' + d.uses.map(function (u) { return "<li>" + esc(u) + "</li>"; }).join("") + "</ul>";
    }
    paint(0);
    if (nodes) nodes.addEventListener("click", function (e) {
      var b = e.target.closest(".dna__node"); if (!b) return;
      $$(".dna__node", nodes).forEach(function (n) { n.classList.remove("active"); });
      b.classList.add("active"); paint(+b.getAttribute("data-i"));
    });
  })();

  // Project covers (SVG)
  function cover(kind) {
    if (kind === "yolo") return '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Object detection preview"><rect width="400" height="250" fill="#161410"/><g stroke="#2a2a24" stroke-width="1">' + gridLines() + '</g><rect x="120" y="60" width="90" height="120" fill="none" stroke="#E8A24A" stroke-width="2.5"/><rect x="118" y="46" width="66" height="16" fill="#E8A24A"/><text x="123" y="58" font-family="monospace" font-size="11" fill="#161410">helmet .94</text><rect x="238" y="95" width="70" height="95" fill="none" stroke="#5BC98D" stroke-width="2.5"/><rect x="236" y="81" width="60" height="16" fill="#5BC98D"/><text x="241" y="93" font-family="monospace" font-size="11" fill="#161410">worker .88</text><circle cx="60" cy="200" r="3" fill="#E8A24A"/><circle cx="340" cy="40" r="3" fill="#5BC98D"/></svg>';
    if (kind === "car") return '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Regression chart preview"><rect width="400" height="250" fill="#161410"/><g stroke="#2a2a24" stroke-width="1">' + gridLines() + '</g><line x1="40" y1="210" x2="370" y2="210" stroke="#4a463c" stroke-width="1.5"/><line x1="40" y1="40" x2="40" y2="210" stroke="#4a463c" stroke-width="1.5"/><polyline points="45,190 100,168 150,150 200,120 255,100 310,72 360,55" fill="none" stroke="#E8A24A" stroke-width="2.5"/>' + scatter() + '</svg>';
    if (kind === "maint") return '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Predictive maintenance signal preview"><rect width="400" height="250" fill="#161410"/><g stroke="#2a2a24" stroke-width="1">' + gridLines() + '</g><line x1="30" y1="72" x2="380" y2="72" stroke="#E8A24A" stroke-width="1.5" stroke-dasharray="6 5" opacity=".75"/><text x="34" y="65" font-family="monospace" font-size="10" fill="#E8A24A">failure threshold</text><line x1="30" y1="210" x2="380" y2="210" stroke="#4a463c" stroke-width="1.5"/><polyline points="30,150 45,142 60,156 75,139 90,159 105,135 120,163 135,131 150,167 165,125 180,171 195,119 210,177 225,111 240,183 255,103 270,189 285,93 300,193 315,81 330,197 345,66 353,60" fill="none" stroke="#5BC98D" stroke-width="2"/><circle cx="353" cy="60" r="5" fill="#E8A24A"/><circle cx="353" cy="60" r="11" fill="none" stroke="#E8A24A" stroke-width="1.5" opacity=".5"/></svg>';
    if (kind === "segment") return '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Customer segmentation clusters preview"><rect width="400" height="250" fill="#161410"/><g stroke="#2a2a24" stroke-width="1">' + gridLines() + '</g><line x1="40" y1="210" x2="370" y2="210" stroke="#4a463c" stroke-width="1.5"/><line x1="40" y1="40" x2="40" y2="210" stroke="#4a463c" stroke-width="1.5"/>' + clusters() + '</svg>';
    if (kind === "database") return '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Relational database table preview"><rect width="400" height="250" fill="#161410"/><g stroke="#2a2a24" stroke-width="1">' + gridLines() + '</g><rect x="72" y="52" width="256" height="146" rx="5" fill="#1d1b17" stroke="#6FA8C7" stroke-width="2"/><path d="M72 88h256M72 124h256M72 160h256M158 52v146M242 52v146" stroke="#5a554b" stroke-width="1.5"/><rect x="72" y="52" width="256" height="36" rx="5" fill="#6FA8C7" opacity=".2"/><circle cx="91" cy="70" r="4" fill="#5BC98D"/><circle cx="105" cy="70" r="4" fill="#E8A24A"/><text x="117" y="74" font-family="monospace" font-size="11" fill="#d9d1c3">students</text><g fill="#8a8172"><circle cx="91" cy="106" r="3"/><circle cx="91" cy="142" r="3"/><circle cx="91" cy="178" r="3"/></g><g stroke="#6FA8C7" stroke-width="2" fill="none"><path d="M285 106h24v36h-24M285 142v36h24"/><circle cx="285" cy="106" r="3" fill="#6FA8C7"/><circle cx="285" cy="142" r="3" fill="#6FA8C7"/></g></svg>';
    return '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Project placeholder"><rect width="400" height="250" fill="#1a1815"/><g stroke="#2a2a24" stroke-width="1">' + gridLines() + '</g><text x="200" y="130" text-anchor="middle" font-family="monospace" font-size="15" fill="#8a8172">[ ADD PROJECT ]</text></svg>';
    function gridLines() { var s = ""; for (var i = 1; i < 10; i++) s += '<line x1="' + i * 40 + '" y1="0" x2="' + i * 40 + '" y2="250"/>'; for (var j = 1; j < 6; j++) s += '<line x1="0" y1="' + j * 42 + '" x2="400" y2="' + j * 42 + '"/>'; return s; }
    function scatter() { var pts = [[60, 195], [110, 160], [140, 158], [190, 128], [230, 112], [260, 92], [300, 80], [340, 60], [90, 175], [210, 118]]; return pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#5BC98D" opacity=".85"/>'; }).join(""); }
    function clusters() {
      var g = [
        { c: "#E8A24A", cx: 110, cy: 172, pts: [[95, 180], [118, 166], [104, 186], [130, 172], [112, 158], [90, 170], [122, 182]] },
        { c: "#6FA8C7", cx: 205, cy: 142, pts: [[195, 150], [212, 134], [186, 144], [206, 158], [222, 146], [190, 130], [214, 152]] },
        { c: "#5BC98D", cx: 300, cy: 92, pts: [[290, 84], [311, 96], [300, 74], [321, 90], [286, 101], [305, 106], [295, 88]] }
      ];
      return g.map(function (k) {
        var dots = k.pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.4" fill="' + k.c + '" opacity=".85"/>'; }).join("");
        var centroid = '<circle cx="' + k.cx + '" cy="' + k.cy + '" r="6" fill="none" stroke="' + k.c + '" stroke-width="2"/>' +
          '<line x1="' + (k.cx - 9) + '" y1="' + k.cy + '" x2="' + (k.cx + 9) + '" y2="' + k.cy + '" stroke="' + k.c + '" stroke-width="1.2"/>' +
          '<line x1="' + k.cx + '" y1="' + (k.cy - 9) + '" x2="' + k.cx + '" y2="' + (k.cy + 9) + '" stroke="' + k.c + '" stroke-width="1.2"/>';
        return dots + centroid;
      }).join("");
    }
  }

  // Projects + filters
  (function projects() {
    if (!D.projects) return;
    render("filters", (D.filters || []).map(function (f, i) {
      return '<button class="filter' + (i === 0 ? " active" : "") + '" type="button" aria-pressed="' + (i === 0 ? "true" : "false") + '" data-f="' + f.key + '">' + esc(f.label) + "</button>";
    }).join(""));
    render("projects", D.projects.map(function (p) {
      var metrics = (p.metrics && p.metrics.length) ? '<div class="pcard__metrics">' + p.metrics.map(function (m) { return "<div><b data-count>" + esc(m.v) + "</b><span>" + esc(m.l) + "</span></div>"; }).join("") + "</div>" : "";
      var tags = (p.tech || []).map(function (t) { return '<span class="ptag">' + esc(t) + "</span>"; }).join("");
      var links = "";
      if (p.caseStudy) links += '<a class="plink plink--solid" href="' + esc(p.caseStudy) + '">Case study</a>';
      if (p.github && p.github.indexOf("[ADD") === -1) links += '<a class="plink" href="' + esc(p.github) + '" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>';
      if (p.demo && p.demo.indexOf("[ADD") === -1) links += '<a class="plink" href="' + esc(p.demo) + '" target="_blank" rel="noopener">Live demo <span aria-hidden="true">↗</span></a>';
      return '<article class="pcard' + (p.featured ? ' pcard--featured' : '') + '" data-cats="' + esc((p.cats || []).join(" ")) + '">' +
        '<div class="pcard__media"><span class="pcard__n mono">' + esc(p.n) + '</span><span class="pcard__cat mono">' + esc((p.cats && p.cats[0] || "").toUpperCase()) + '</span>' + (p.featured ? '<span class="pcard__flag mono">FEATURED</span>' : '') + cover(p.cover) + '</div>' +
        '<div class="pcard__body"><h3 class="pcard__title">' + esc(p.name) + '</h3><p class="pcard__desc">' + esc(p.desc) + '</p>' +
        '<p class="pcard__solve">' + esc(p.problem) + '</p>' + metrics + '<div class="pcard__tags">' + tags + '</div></div>' +
        '<div class="pcard__links">' + links + '</div></article>';
    }).join(""));
    var fbar = $("#filters");
    if (fbar) fbar.addEventListener("click", function (e) {
      var b = e.target.closest(".filter"); if (!b) return;
      $$(".filter", fbar).forEach(function (f) { f.classList.remove("active"); });
      b.classList.add("active");
      b.setAttribute("aria-pressed", "true");
      var key = b.getAttribute("data-f");
      $$(".pcard").forEach(function (c) {
        var cats = c.getAttribute("data-cats") || "";
        c.classList.toggle("hide", !(key === "all" || cats.split(" ").indexOf(key) !== -1));
      });
      $$(".filter", fbar).forEach(function (f) { if (f !== b) f.setAttribute("aria-pressed", "false"); });
    });
  })();

  // How I think
  if (D.think) render("thinkFlow", D.think.map(function (t, i) {
    return '<div class="flow__step"><div class="k mono">' + (i < 9 ? "0" : "") + (i + 1) + '</div><div class="v">' + esc(t) + '</div></div>' +
      (i < D.think.length - 1 ? '<div class="flow__arrow" aria-hidden="true">→</div>' : "");
  }).join(""));

  // Failures
  if (D.fails) render("fails", D.fails.map(function (f) {
    return '<article class="fail">' +
      '<div class="fail__row"><span class="lbl">PROBLEM</span><p>' + esc(f.problem) + '</p></div><div class="fail__sep"></div>' +
      '<div class="fail__row"><span class="lbl">INVESTIGATE</span><p>' + esc(f.investigation) + '</p></div><div class="fail__sep"></div>' +
      '<div class="fail__row"><span class="lbl">FIX</span><p>' + esc(f.fix) + '</p></div><div class="fail__sep"></div>' +
      '<div class="fail__row res"><span class="lbl">RESULT</span><p>' + esc(f.result) + '</p></div></article>';
  }).join(""));

  // Lab
  if (D.lab) render("labTrack", D.lab.map(function (e) {
    return '<article class="exp"><div class="exp__side"><span class="exp__num mono">' + esc(e.n) + '</span>' +
      '<span class="exp__status ' + esc(e.status) + '"><span class="d"></span>' + esc(e.statusLabel) + '</span></div>' +
      '<div><h3 class="exp__t">' + esc(e.t) + '</h3><div class="exp__tech mono">' + esc(e.tech) + '</div>' +
      '<p class="exp__d">' + esc(e.d) + '</p><div class="exp__res">Result: <b>' + esc(e.result) + '</b></div></div></article>';
  }).join(""));

  // Building
  if (D.building) render("building", D.building.map(function (b) {
    return '<div class="build"><div class="build__t">' + esc(b.t) + '</div><div class="build__meta mono"><span>' + b.meta.map(esc).join('</span><span>') + '</span></div>' +
      '<div class="progress"><span style="width:' + (b.progress || 0) + '%"></span></div></div>';
  }).join(""));

  // Learning
  if (D.learning) render("learning", D.learning.map(function (l) {
    return '<div class="learn__row"><span class="name">' + esc(l.name) + '</span><span class="chip chip--' + esc(l.status) + '">' + esc(l.status) + '</span></div>';
  }).join(""));

  // Stack — each skill can carry the projects that prove it
  function projName(id) {
    var m = (D.projects || []).filter(function (x) { return x.id === id; })[0];
    return m ? m.name : "";
  }
  function itemName(i) { return typeof i === "string" ? i : (i && i.n) || ""; }
  if (D.stack) render("stack", D.stack.map(function (s) {
    var items = s.items.map(function (i) {
      var name = itemName(i);
      var used = (typeof i === "string" ? null : i.in) || [];
      var names = used.map(projName).filter(Boolean);
      if (!names.length) return "<span>" + esc(name) + "</span>";
      return '<span class="skill--proof" title="Used in: ' + esc(names.join(", ")) +
        '" aria-label="' + esc(name) + ' — used in ' + esc(names.join(", ")) + '">' + esc(name) +
        '<i class="skill__n mono" aria-hidden="true">' + names.length + '</i></span>';
    }).join("");
    return '<div class="stack__cat"><h4>' + esc(s.cat) + '</h4><div class="stack__items">' + items + "</div></div>";
  }).join(""));

  // Skills, proven by projects
  if (D.skillProof) render("skillProof", D.skillProof.map(function (p) {
    var chips = (p.skills || []).map(function (k) { return '<span class="pf__chip">' + esc(k) + "</span>"; }).join("");
    var ext = /^https?:/i.test(p.href || "");
    var link = p.href ? '<a class="pf__link" href="' + esc(p.href) + '"' +
      (ext ? ' target="_blank" rel="noopener"' : "") + '>' + esc(p.hrefLabel || "Open") +
      ' <span aria-hidden="true">→</span></a>' : "";
    return '<article class="pf">' +
      '<div class="pf__cover" aria-hidden="true">' + cover(p.cover || p.id) + "</div>" +
      '<div class="pf__body">' +
      '<h4 class="pf__t">' + esc(p.name) + "</h4>" +
      '<p class="pf__d">' + esc(p.tagline) + "</p>" +
      '<div class="pf__label mono">Skills it proves</div>' +
      '<div class="pf__chips">' + chips + "</div>" +
      (p.evidence ? '<div class="pf__ev mono">' + esc(p.evidence) + "</div>" : "") +
      link + "</div></article>";
  }).join(""));

  // LeetCode
  (function lc() {
    if (!D.leetcode) return;
    var l = D.leetcode;
    render("lcStats",
      stat("total", l.total, "Solved") + stat("easy", l.easy, "Easy") + stat("med", l.medium, "Medium") + stat("hard", l.hard, "Hard"));
    render("lcTopics", l.topics.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join(""));
    render("lcRecent", l.recent.map(function (r) { return '<div class="lc__item"><span class="tick">✓</span>' + esc(r) + "</div>"; }).join(""));
    function stat(cls, num, lbl) {
      var pending = num == null || String(num).indexOf("[ADD") !== -1;
      return '<div class="lc__stat ' + cls + (pending ? " is-pending" : "") + '"><div class="num">' +
        (pending ? "&ndash;" : esc(num)) + '</div><div class="lbl mono">' + lbl + "</div></div>";
    }
  })();

  // Journey
  if (D.journey) render("journeyTrack", D.journey.map(function (j) {
    return '<div class="jstep' + (j.future ? " future" : "") + '"><div class="jstep__yr mono">' + esc(j.yr) + '</div><div class="jstep__t">' + esc(j.t) + '</div><p class="jstep__d">' + esc(j.d) + '</p></div>';
  }).join(""));

  // Experience & education
  // [ADD ...] notes in the data are reminders for Rudra, not copy for visitors.
  // They render only when previewing locally (file:// or localhost), so the
  // published site shows clean prose while the notes still nag during editing.
  var isLocalPreview = location.protocol === "file:" ||
    /^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/.test(location.hostname) ||
    /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
  function editorial(text) {
    var todos = [];
    var clean = String(text == null ? "" : text)
      .replace(/\[ADD[^\]]*\]/g, function (m) { todos.push(m); return ""; })
      .replace(/\s{2,}/g, " ").trim();
    return { text: clean, todos: todos };
  }
  function entries(arr) {
    return arr.map(function (e) {
      var tags = (e.tags || []).map(function (t) { return '<span class="ptag">' + esc(t) + "</span>"; }).join("");
      var d = editorial(e.d);
      var note = (isLocalPreview && d.todos.length)
        ? '<p class="todo mono">TODO ' + esc(d.todos.join(" ")) + "</p>" : "";
      var caseLink = e.caseStudy ? '<a class="entry__case" href="' + esc(e.caseStudy) + '">Explore the project <span aria-hidden="true">→</span></a>' : "";
      return '<article class="entry' + (e.org && e.org.indexOf("Jindal Stainless") !== -1 ? ' entry--featured' : '') + '"><div class="entry__yr mono">' + esc(e.yr) + '</div><h3 class="entry__t">' + esc(e.t) + '</h3>' +
        '<div class="entry__org">' + esc(e.org) + '</div><p class="entry__d">' + esc(d.text) + '</p>' + note + caseLink +
        '<div class="entry__tags">' + tags + '</div></article>';
    }).join("");
  }
  if (D.experience) render("experienceList", entries(D.experience));
  if (D.education) render("education", entries(D.education));

  // Certifications
  if (D.certs) render("certs", D.certs.map(function (c) {
    var link = (c.link && c.link.indexOf("[ADD") === -1) ? '<a class="plink" href="' + esc(c.link) + '" target="_blank" rel="noopener">Credential</a>' : "";
    var meta = [c.issuer, c.yr].filter(function (x) { return x && String(x).trim(); }).map(esc).join(" · ");
    return '<article class="cert"><div class="cert__badge mono">' + esc(c.badge) + '</div><h3 class="cert__t">' + esc(c.t) + '</h3>' + (meta ? '<div class="cert__meta">' + meta + '</div>' : "") + (link ? '<div style="margin-top:.8rem">' + link + '</div>' : "") + '</article>';
  }).join(""));

  // Achievements
  if (D.achievements) render("achievements", D.achievements.map(function (a) {
    return '<article class="cert"><div class="cert__badge mono">' + esc(a.badge) + '</div><h3 class="cert__t">' + esc(a.t) + '</h3><div class="cert__meta">' + esc(a.yr) + '</div></article>';
  }).join(""));

  // Contact links
  (function contactLinks() {
    var c = $("#contactLinks"); if (!c || !D.profile) return;
    var p = D.profile;
    var ok = function (s) { return s && String(s).indexOf("[ADD") === -1; };
    var rows = [];
    rows.push(clink("Email", ok(p.email) ? p.email : "[ADD EMAIL]", ok(p.email) ? "mailto:" + p.email : "", mailIcon()));
    if (ok(p.phone)) rows.push(clink("Phone", p.phone, "tel:" + p.phone.replace(/[^\d+]/g, ""), phoneIcon()));
    rows.push(clink("GitHub", "github.com/" + (p.githubUser || ""), p.github, ghIcon()));
    rows.push(clink("LinkedIn", ok(p.linkedin) ? p.linkedin.replace(/^https?:\/\//, "").replace(/\/$/, "") : "[ADD LINKEDIN]", ok(p.linkedin) ? p.linkedin : "", inIcon()));
    c.innerHTML = rows.join("");
    function clink(k, v, href, ico) {
      var attrs = href ? 'href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "") : 'aria-disabled="true"';
      return '<a class="clink" ' + attrs + '><span class="ico" aria-hidden="true">' + ico + '</span><span class="clink__txt"><span class="k mono">' + esc(k) + '</span><span class="v">' + esc(v) + '</span></span></a>';
    }
    function svg(inner) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>'; }
    function mailIcon() { return svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'); }
    function phoneIcon() { return svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'); }
    function ghIcon() { return svg('<path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.9 3.1 5.9 3.4 5.9 3.4a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.5 9.8c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'); }
    function inIcon() { return svg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7"/>'); }
  })();

  /* ---------------- Counters ---------------- */
  (function counters() {
    if (reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return; io.unobserve(en.target);
        var el = en.target, raw = el.textContent.trim(), m = raw.match(/^([\d.]+)(.*)$/);
        if (!m) return; var target = parseFloat(m[1]), suffix = m[2], dec = (m[1].split(".")[1] || "").length, t0 = null;
        function tick(ts) { if (!t0) t0 = ts; var pr = Math.min((ts - t0) / 900, 1), val = (target * (0.2 + 0.8 * pr)) * (pr < 1 ? 1 : 1); el.textContent = (pr < 1 ? (target * pr).toFixed(dec) : target.toFixed(dec)) + suffix; if (pr < 1) requestAnimationFrame(tick); }
        el.textContent = "0" + (dec ? "." + Array(dec + 1).join("0") : "") + suffix;
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach(function (el) { io.observe(el); });
  })();

  /* ---------------- GitHub live ---------------- */
  (function github() {
    var p = D.profile || {}; var user = p.githubUser;
    var statsEl = $("#ghStats"), reposEl = $("#ghRepos");
    if (!user || (!statsEl && !reposEl)) return;
    function fallback() {
      if (statsEl) statsEl.innerHTML = box("—", "Repos") + box("—", "Followers") + box("—", "Following") + box("—", "Stars");
      if (reposEl) reposEl.innerHTML = '<div class="gh__skeleton">Live GitHub data will load here when online. View everything on <a class="js-github" href="' + esc(p.github) + '" target="_blank" rel="noopener" style="color:var(--accent)">github.com/' + esc(user) + '</a>.</div>';
    }
    function box(n, l) { return '<div class="gh__stat"><div class="num">' + esc(n) + '</div><div class="lbl">' + esc(l) + '</div></div>'; }
    if (!("fetch" in window)) { fallback(); return; }
    Promise.all([
      fetch("https://api.github.com/users/" + user).then(function (r) { if (!r.ok) throw 0; return r.json(); }),
      fetch("https://api.github.com/users/" + user + "/repos?sort=updated&per_page=100").then(function (r) { if (!r.ok) throw 0; return r.json(); })
    ]).then(function (res) {
      var u = res[0], repos = Array.isArray(res[1]) ? res[1] : [];
      var stars = repos.reduce(function (s, r) { return s + (r.stargazers_count || 0); }, 0);
      if (statsEl) statsEl.innerHTML = box(u.public_repos != null ? u.public_repos : "—", "Repos") + box(u.followers != null ? u.followers : "—", "Followers") + box(u.following != null ? u.following : "—", "Following") + box(stars, "Stars");
      if (reposEl) {
        var top = repos.filter(function (r) { return !r.fork; }).sort(function (a, b) { return (b.stargazers_count - a.stargazers_count) || (new Date(b.updated_at) - new Date(a.updated_at)); }).slice(0, 5);
        if (!top.length) top = repos.slice(0, 5);
        reposEl.innerHTML = top.length ? top.map(function (r) {
          return '<a class="repo" href="' + esc(r.html_url) + '" target="_blank" rel="noopener"><div class="repo__top"><span class="repo__name">' + esc(r.name) + '</span><span class="repo__stars mono">★ ' + (r.stargazers_count || 0) + '</span></div>' +
            (r.description ? '<div class="repo__desc">' + esc(r.description) + '</div>' : "") +
            (r.language ? '<div class="repo__lang mono"><span class="d"></span>' + esc(r.language) + '</div>' : "") + '</a>';
        }).join("") : '<div class="gh__skeleton">No public repositories yet — they will appear here as you push projects.</div>';
      }
    }).catch(fallback);
  })();

  /* ---------------- Magnetic buttons ---------------- */
  (function magnetic() {
    if (!fine || reduce) return;
    $$("[data-magnetic]").forEach(function (b) {
      b.addEventListener("mousemove", function (e) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.18 + "px," + (e.clientY - r.top - r.height / 2) * 0.28 + "px)"; });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
  })();

  /* ---------------- Back to top ---------------- */
  var toTop = $("#toTop");
  if (toTop) toTop.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  /* ---------------- Footer year & clocks ---------------- */
  $$(".js-year").forEach(function (n) { n.textContent = new Date().getFullYear(); });

  /* ---------------- Contact form ---------------- */
  (function form() {
    var f = $("#contactForm"); if (!f) return;
    var status = $("#formStatus", f);
    function err(name, msg) { var fld = $('[name="' + name + '"]', f); var box = $("#err-" + name, f); if (fld) fld.setAttribute("aria-invalid", msg ? "true" : "false"); if (box) box.textContent = msg || ""; return !msg; }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = { name: f.name.value.trim(), email: f.email.value.trim(), subject: f.subject.value.trim(), message: f.message.value.trim() };
      var ok = true;
      ok &= err("name", data.name ? "" : "Please enter your name.");
      ok &= err("email", /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) ? "" : "Enter a valid email address.");
      ok &= err("subject", data.subject ? "" : "Add a short subject.");
      ok &= err("message", data.message.length >= 10 ? "" : "Message should be at least 10 characters.");
      if (!ok) { if (status) { status.textContent = "Please fix the highlighted fields."; status.className = "form__status"; } return; }
      var to = (D.profile && D.profile.email && D.profile.email.indexOf("[ADD") === -1) ? D.profile.email : "";
      if (to) {
        window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(data.subject) + "&body=" + encodeURIComponent(data.message + "\n\n— " + data.name + " (" + data.email + ")");
        if (status) { status.textContent = "Opening your email app…"; status.className = "form__status ok"; }
      } else if (status) { status.textContent = "Thanks, " + data.name + "! Add your email in data.js to receive messages directly."; status.className = "form__status ok"; }
      f.reset();
    });
  })();

  /* ---------------- Terminal ---------------- */
  (function terminal() {
    var term = $("#terminal"), body = $("#termBody"), input = $("#termInput");
    var fab = $("#termFab"), closeBtn = $("#termClose");
    if (!term || !body || !input) return;
    var p = D.profile || {};
    var hist = [], hi = -1;
    function open() { term.classList.add("open"); if (fab) fab.style.display = "none"; input.focus(); }
    function close() { term.classList.remove("open"); if (fab) fab.style.display = ""; }
    if (fab) fab.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    function print(html, cls) { var d = document.createElement("div"); d.className = cls || "out"; d.innerHTML = html; body.appendChild(d); body.scrollTop = body.scrollHeight; }
    function line(cmd) { print('<span class="ps">rudra@portfolio:~$</span> <span class="cmd">' + esc(cmd) + "</span>", "cmdline"); }
    var cmds = {
      help: function () { return "Available commands:\n  about      projects   skills     github\n  leetcode   certs      resume     contact\n  journey    whoami     clear      rudra.os\n  theme"; },
      about: function () { return (p.display || "") + "\nComputer Science student · Developer · ML Enthusiast\nBuilding intelligent software; exploring ML, computer vision, and cloud."; },
      whoami: function () { return "Rudranarayan Debata\nComputer Science Student\nDeveloper · ML Enthusiast · Problem Solver"; },
      projects: function () { return (D.projects || []).filter(function (x) { return x.name.indexOf("[ADD") === -1; }).map(function (x) { return "  " + x.n + "  " + x.name + "  (" + (x.tech || []).slice(0, 3).join(", ") + ")"; }).join("\n") || "  No projects yet."; },
      skills: function () {
        var out = (D.stack || []).map(function (s) { return s.cat + ": " + s.items.map(itemName).join(", "); }).join("\n");
        var pv = (D.skillProof || []).map(function (x) { return "  " + x.name + " → " + (x.skills || []).join(", "); }).join("\n");
        return out + (pv ? "\n\nProven by projects:\n" + pv : "");
      },
      certs: function () { return (D.certs || []).map(function (c) { return "  " + c.t + (c.issuer ? "  (" + c.issuer + ")" : "") + (c.yr ? "  " + c.yr : ""); }).join("\n") || "  None listed."; },
      github: function () { setTimeout(function () { if (p.github) window.open(p.github, "_blank", "noopener"); }, 400); return "Opening " + (p.github || "GitHub") + " …"; },
      leetcode: function () { var l = D.leetcode || {}; var n = function (v) { return (v == null || String(v).indexOf("[ADD") !== -1) ? "not published yet" : v; }; return "Solved: " + n(l.total) + "  (E " + n(l.easy) + " / M " + n(l.medium) + " / H " + n(l.hard) + ")\nTopics: " + (l.topics || []).join(", ") + "\nRecent: " + (l.recent || []).join(", "); },
      resume: function () { setTimeout(function () { if (p.resume) window.open(p.resume, "_blank", "noopener"); }, 400); return "Opening resume (" + (p.resume || "assets/Rudranarayan_Debata_CV.pdf") + ") …"; },
      contact: function () { return "Email:    " + p.email + "\nGitHub:   " + p.github + "\nLinkedIn: " + p.linkedin; },
      journey: function () { return (D.journey || []).map(function (j) { return "  " + j.yr + " — " + j.t; }).join("\n"); },
      theme: function () { var b = $(".theme-toggle"); if (b) b.click(); return "Theme toggled."; },
      "rudra.os": function () { var t = $("[data-os-open]"); if (t) setTimeout(function () { t.click(); }, 300); return "Booting RUDRA.OS …"; },
      clear: function () { body.innerHTML = ""; return null; },
      sudo: function () { return "Nice try. Curiosity noted. 🙂"; },
      ls: function () { return "about  projects  skills  lab  github  leetcode  certs  resume  contact"; }
    };
    function run(raw) {
      var cmd = raw.trim(); if (!cmd) return;
      line(cmd); hist.push(cmd); hi = hist.length;
      var fn = cmds[cmd.toLowerCase()];
      if (fn) { var out = fn(); if (out != null) print(out.replace(/\n/g, "<br>"), "out"); }
      else print('Command not found: <span class="accent">' + esc(cmd) + '</span>. Type <span class="accent">help</span>.', "out");
    }
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { run(input.value); input.value = ""; }
      else if (e.key === "ArrowUp") { if (hi > 0) { hi--; input.value = hist[hi] || ""; } e.preventDefault(); }
      else if (e.key === "ArrowDown") { if (hi < hist.length - 1) { hi++; input.value = hist[hi] || ""; } else { hi = hist.length; input.value = ""; } e.preventDefault(); }
      else if (e.key === "Escape") close();
    });
    print('Welcome to <span class="accent">RUDRA TERMINAL</span>. Type <span class="accent">help</span> to begin.', "out");
  })();

  /* ---------------- RUDRA.OS ---------------- */
  (function os() {
    var overlay = $("#osOverlay"), desktop = $("#osDesktop"), win = $("#osWindow"), clock = $("#osClock");
    if (!overlay || !desktop || !win) return;
    var p = D.profile || {};
    var apps = [
      { id: "about", label: "About", icon: "◆", body: function () { return "<h3>About</h3><p>" + esc((D.ideas || []).map(function (i) { return i.d; }).join(" ")) + "</p>"; } },
      { id: "projects", label: "Projects", icon: "▤", body: function () { return "<h3>Projects</h3>" + (D.projects || []).filter(function (x) { return x.name.indexOf("[ADD") === -1; }).map(function (x) { return "<p><b>" + esc(x.name) + "</b><br>" + esc(x.desc) + "</p>"; }).join(""); } },
      { id: "skills", label: "Skills", icon: "⬡", body: function () { return "<h3>Skills</h3>" + (D.stack || []).map(function (s) { return "<p><b>" + esc(s.cat) + ":</b> " + esc(s.items.map(itemName).join(", ")) + "</p>"; }).join("") + (D.skillProof || []).map(function (x) { return "<p><b>" + esc(x.name) + ":</b> " + esc((x.skills || []).join(", ")) + "</p>"; }).join(""); } },
      { id: "lab", label: "Lab", icon: "⚗", body: function () { return "<h3>Rudra Lab</h3>" + (D.lab || []).map(function (l) { return "<p><b>" + esc(l.n + " " + l.t) + "</b> — " + esc(l.statusLabel) + "<br>" + esc(l.result) + "</p>"; }).join(""); } },
      { id: "github", label: "GitHub", icon: "❯", action: function () { if (p.github) window.open(p.github, "_blank", "noopener"); } },
      { id: "leetcode", label: "LeetCode", icon: "∑", body: function () { var l = D.leetcode || {}; return "<h3>Problem Solving</h3><p>Recent:</p><p>" + (l.recent || []).map(esc).join("<br>") + "</p>"; } },
      { id: "resume", label: "Resume", icon: "⌘", action: function () { if (p.resume) window.open(p.resume, "_blank", "noopener"); } },
      { id: "terminal", label: "Terminal", icon: "▮", action: function () { close(); var t = $("#termFab"); if (t) t.click(); } }
    ];
    desktop.innerHTML = apps.map(function (a) { return '<button class="os-icon" data-app="' + a.id + '"><span class="g" aria-hidden="true">' + a.icon + '</span><span class="lbl">' + esc(a.label) + '</span></button>'; }).join("");
    function open() { overlay.classList.add("open"); document.body.style.overflow = "hidden"; tick(); }
    function close() { overlay.classList.remove("open"); win.classList.remove("open"); document.body.style.overflow = ""; }
    function openWin(app) {
      if (app.action) { app.action(); return; }
      win.innerHTML = '<div class="os-window__bar"><span class="t mono">' + esc(app.label) + '.app</span><button class="x icon-btn" aria-label="Close window" data-win-close>✕</button></div><div class="os-window__body">' + app.body() + '</div>';
      win.classList.add("open");
      drag($(".os-window__bar", win), win);
      $("[data-win-close]", win).addEventListener("click", function () { win.classList.remove("open"); });
    }
    desktop.addEventListener("click", function (e) { var b = e.target.closest(".os-icon"); if (!b) return; var app = apps.filter(function (a) { return a.id === b.getAttribute("data-app"); })[0]; if (app) openWin(app); });
    $$("[data-os-open]").forEach(function (b) { b.addEventListener("click", open); });
    $$("[data-os-close]").forEach(function (b) { b.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    function tick() { if (!clock) return; var d = new Date(); clock.textContent = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); if (overlay.classList.contains("open")) setTimeout(tick, 1000 * 20); }
    function drag(handle, target) {
      if (!handle || !fine) return; var sx, sy, ox, oy, on = false;
      handle.addEventListener("pointerdown", function (e) { on = true; sx = e.clientX; sy = e.clientY; var r = target.getBoundingClientRect(); ox = r.left; oy = r.top; target.style.transform = "none"; target.style.left = ox + "px"; target.style.top = oy + "px"; handle.setPointerCapture(e.pointerId); });
      handle.addEventListener("pointermove", function (e) { if (!on) return; target.style.left = (ox + e.clientX - sx) + "px"; target.style.top = (oy + e.clientY - sy) + "px"; });
      handle.addEventListener("pointerup", function () { on = false; });
    }
  })();

  /* ---------------- Hero canvas: node network ---------------- */
  (function heroNet() {
    var c = $("#hero-canvas"); if (!c || reduce) return;
    var ctx = c.getContext("2d"), w, h, nodes = [], raf, running = true;
    function accent() { return getComputedStyle(docEl).getPropertyValue("--accent").trim() || "#E8A24A"; }
    var color = accent();
    function size() { var r = c.parentElement.getBoundingClientRect(); w = c.width = r.width * devicePixelRatio; h = c.height = r.height * devicePixelRatio; }
    function init() { size(); nodes = []; var n = Math.min(46, Math.floor(w / devicePixelRatio / 26)); for (var i = 0; i < n; i++) nodes.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18 }); }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i]; a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1;
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy), max = 130 * devicePixelRatio;
          if (d < max) { ctx.globalAlpha = (1 - d / max) * .22; ctx.strokeStyle = color; ctx.lineWidth = devicePixelRatio; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.globalAlpha = .5; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(a.x, a.y, 1.6 * devicePixelRatio, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1; if (running) raf = requestAnimationFrame(draw);
    }
    init(); draw();
    window.addEventListener("resize", function () { cancelAnimationFrame(raf); init(); if (running) draw(); });
    window.addEventListener("themechange", function () { color = accent(); });
    document.addEventListener("visibilitychange", function () { running = !document.hidden; if (running) { raf = requestAnimationFrame(draw); } else cancelAnimationFrame(raf); });
    var host = c.closest(".hero");
    if (host && "IntersectionObserver" in window) { new IntersectionObserver(function (e) { running = e[0].isIntersecting && !document.hidden; if (running) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } else cancelAnimationFrame(raf); }).observe(host); }
  })();

})();
