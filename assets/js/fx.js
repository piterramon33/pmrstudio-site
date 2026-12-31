/* PMR Studio — motion layer (progress bar, counters, phone demo, case filters).
   Progressive enhancement: every final value/text is already in the HTML.
   Never rewrites the text of data-i18n elements. */
(function () {
  "use strict";
  var d = document, root = d.documentElement;
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var hasIO = "IntersectionObserver" in window;

  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || d).querySelectorAll(sel)); }
  function safe(name, fn) { try { fn(); } catch (e) { console.error("fx " + name + " failed:", e); } }

  root.classList.add("fx");

  // 1) Scroll progress bar
  safe("progress", function () {
    var bar = d.querySelector("[data-progress]");
    if (!bar) return;
    var queued = false;
    function update() {
      queued = false;
      var h = root.scrollHeight - window.innerHeight;
      bar.style.setProperty("--p", h > 0 ? Math.min(1, window.scrollY / h) : 0);
    }
    window.addEventListener("scroll", function () {
      if (!queued) { queued = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  // 2) Counters: <span data-count="70" data-prefix="−" data-suffix="%">−70%</span>
  safe("counters", function () {
    var els = $$("[data-count]");
    if (!els.length || reduce || !hasIO) return;
    function run(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      if (isNaN(target)) return;
      var pre = el.getAttribute("data-prefix") || "", suf = el.getAttribute("data-suffix") || "";
      var t0 = null, dur = 1300;
      function frame(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / dur);
        var eased = 1 - Math.pow(1 - k, 3);
        el.textContent = pre + Math.round(target * eased) + suf;
        if (k < 1) window.requestAnimationFrame(frame);
      }
      window.requestAnimationFrame(frame);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (ent.isIntersecting) { io.unobserve(ent.target); run(ent.target); }
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  });

  // 3) Phone demo: reveal the bubbles one by one, then loop
  safe("demo", function () {
    var chat = d.querySelector("[data-demo]");
    if (!chat) return;
    var steps = $$("[data-step]", chat);
    if (!steps.length) return;
    function showAll() { steps.forEach(function (s) { s.classList.add("on"); }); }
    if (reduce || !hasIO) { showAll(); return; }

    var timers = [], started = false;
    function clear() { timers.forEach(window.clearTimeout); timers = []; }
    function play() {
      clear();
      steps.forEach(function (s) { s.classList.remove("on"); });
      var at = 500;
      steps.forEach(function (s, i) {
        timers.push(window.setTimeout(function () { s.classList.add("on"); }, at));
        at += (i % 2 === 0) ? 1300 : 1700;
      });
      timers.push(window.setTimeout(play, at + 6500));
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (ent.isIntersecting && !started) { started = true; play(); }
      });
    }, { threshold: 0.35 });
    io.observe(chat);
    // failsafe: never leave the chat empty
    window.setTimeout(function () { if (!started) showAll(); }, 4000);
  });

  // 4) Portfolio filters
  safe("filters", function () {
    var btns = $$("[data-filter]");
    var cards = $$("[data-cat]");
    if (!btns.length || !cards.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        btns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        cards.forEach(function (card) {
          var cats = (card.getAttribute("data-cat") || "").split(" ");
          var show = f === "all" || cats.indexOf(f) !== -1;
          card.classList.toggle("is-hidden", !show);
          if (show) card.classList.add("is-visible");
        });
      });
    });
  });

  // 5) Card spotlight follows the pointer
  safe("spotlight", function () {
    if (reduce || !(window.matchMedia && window.matchMedia("(hover: hover)").matches)) return;
    d.addEventListener("pointermove", function (e) {
      var card = e.target && e.target.closest ? e.target.closest(".card") : null;
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  });
})();

/* Package buttons: WhatsApp link with a prefilled message in the active language */
(function () {
  "use strict";
  function update() {
    try {
      var lang = document.documentElement.lang || "en";
      var all = window.PMR_I18N || {};
      var tpl = (all[lang] && all[lang].pk_wa) || (all.en && all.en.pk_wa) || "";
      var links = document.querySelectorAll("a[data-wa-pack]");
      for (var i = 0; i < links.length; i++) {
        var a = links[i];
        var base = a.getAttribute("href").split("?")[0];
        a.setAttribute("href", tpl ? base + "?text=" + encodeURIComponent(tpl.replace("{pack}", a.getAttribute("data-wa-pack"))) : base);
      }
    } catch (e) { console.error("fx pack links failed:", e); }
  }
  document.addEventListener("pmr:langchange", update);
  update();
})();
