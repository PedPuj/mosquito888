/* Mosquito888 page logic. Everything you can edit lives in content.js. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function safeUrl(u) { u = String(u || "").trim(); return /^(https?:\/\/|[\w.\/-]+$)/i.test(u) ? u : ""; }
  function list(v) { return Array.isArray(v) ? v : []; }
  function todo(tag, text) { return '<div class="todo"><span class="tag">Placeholder · ' + esc(tag) + "</span><br>" + esc(text) + "</div>"; }
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var CONTACT_ = list(window.CONTACT), STATS_ = list(window.STATS), REVIEWS_ = list(window.REVIEWS),
      VIDEOS_ = list(window.VIDEOS), DAYS_ = list(window.DAYS), TIPS_ = list(window.TIPS), PHRASES_ = list(window.PHRASES),
      LESSONS_ = window.LESSONS || {}, LOOK_ = window.LOOK || {};
  var LABELS = { planning: "Trip planning", support: "Live travel support", business: "Business visit support", canton: "Canton Fair interpreting" };

  if (LOOK_.rainbow === "mixed") document.documentElement.classList.add("mixed");
  $("#year").textContent = new Date().getFullYear();

  var tt;
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("show"); }, 2200); }
  function copy(text, okMsg) {
    try { navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, function () { toast(text); }); } catch (e) { toast(text); }
  }

  // ---------- contact ----------
  var contactHTML = CONTACT_.filter(function (c) { return c && String(c.value || "").trim(); }).map(function (c) {
    var v = String(c.value).trim(), t = String(c.type || "");
    if (/mail/i.test(t)) return '<span><b>Email</b><a href="mailto:' + esc(v) + '">' + esc(v) + "</a></span>";
    if (/whatsapp/i.test(t)) return '<span><b>WhatsApp</b><a href="https://wa.me/' + esc(v.replace(/\D/g, "")) + '" target="_blank" rel="noopener">' + esc(v) + "</a></span>";
    if (/wechat/i.test(t)) return '<span><b>WeChat</b><button class="chip" type="button" data-copy="' + esc(v) + '" title="Copy WeChat ID">' + esc(v) + " · copy</button></span>";
    return "<span><b>" + esc(t) + "</b>" + esc(v) + "</span>";
  }).join("");
  ["#foot-lines", "#contact-lines"].forEach(function (s) { $(s).innerHTML = contactHTML; $(s).hidden = !contactHTML; });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-copy]");
    if (b) copy(b.dataset.copy, "WeChat ID copied: " + b.dataset.copy);
  });

  // ---------- instagram ----------
  var handle = String(window.INSTAGRAM || "").replace(/^@/, "").trim();
  if (handle) {
    var ig = '<a class="insta" href="https://www.instagram.com/' + esc(encodeURIComponent(handle)) + '/" target="_blank" rel="noopener">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="#232733" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="#fde3df"/><circle cx="12" cy="12" r="4" fill="#fff"/><circle cx="17.5" cy="6.5" r="1.2" fill="#232733" stroke="none"/></svg>' +
      "Follow me on Instagram · @" + esc(handle) + "</a>";
    $("#insta-about").innerHTML = ig; $("#insta-foot").innerHTML = ig;
  }

  // ---------- stats ----------
  $("#stats").innerHTML = STATS_.map(function (s) { return '<div class="stat"><b>' + esc(s.number) + "</b><span>" + esc(s.label) + "</span></div>"; }).join("");
  $("#stats").hidden = !STATS_.length;

  // ---------- story ----------
  $("#story").innerHTML = window.STORY
    ? '<div class="story real"><span class="hand">a moment with guests</span>' + esc(window.STORY) + "</div>"
    : todo("your story", "Write one real moment with a guest in STORY in content.js.");

  // ---------- reviews ----------
  $("#reviews-grid").innerHTML = REVIEWS_.map(function (r, i) {
    if (!r || !String(r.text || "").trim()) {
      return '<figure class="review todo"><span class="tag">Placeholder · review ' + (i + 1) + "</span>A guest review goes here: their words and first name, added in REVIEWS in content.js.</figure>";
    }
    return '<figure class="review"><blockquote>' + esc(r.text) + "</blockquote><figcaption>" + esc(r.name || "A guest") + (r.about ? "<span>" + esc(r.about) + "</span>" : "") + "</figcaption></figure>";
  }).join("");

  // ---------- videos ----------
  function embed(u) {
    var m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    if (m) return { type: "frame", src: "https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0" };
    m = u.match(/bilibili\.com\/video\/(BV\w+)/) || u.match(/[?&]bvid=(BV\w+)/);
    if (m) return { type: "frame", src: "https://player.bilibili.com/player.html?bvid=" + m[1] + "&autoplay=0" };
    if (/\.(mp4|webm|mov)(\?|$)/i.test(u)) return { type: "file", src: u };
    return null;
  }
  $("#videos").innerHTML = VIDEOS_.map(function (v, i) {
    var u = safeUrl(v.url), e = u && embed(u), shape = v.vertical ? "vslot" : "vslot wide", inner;
    if (e && e.type === "frame") inner = '<div class="slot has ' + shape + '"><iframe src="' + esc(e.src) + '" title="' + esc(v.title) + '" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
    else if (e) inner = '<div class="slot has ' + shape + '"><video controls playsinline preload="metadata" src="' + esc(e.src) + '"></video></div>';
    else inner = '<div class="slot ' + shape + '"><span class="tag">Placeholder · video ' + (i + 1) + "<br>add its link in VIDEOS</span></div>";
    return "<figure>" + inner + "<figcaption><b>" + esc(v.title) + "</b>" + esc(v.note || "") + "</figcaption></figure>";
  }).join("");
  $("#videos-sec").hidden = !VIDEOS_.length;
  function vhint() { var r = $("#videos"); $("#vhint").hidden = r.scrollWidth <= r.clientWidth + 4; }
  vhint(); addEventListener("resize", vhint);

  // ---------- lessons ----------
  (function () {
    var facts = [LESSONS_.levels, LESSONS_.length].filter(Boolean), link = safeUrl(LESSONS_.preplyLink), h = "", missing = [];
    if (facts.length) h += '<div class="lesson-facts">' + facts.map(function (f) { return '<span class="tagline">' + esc(f) + "</span>"; }).join("") + "</div>";
    if (link) h += '<div class="cta-row" style="margin-top:18px"><a class="btn" href="' + esc(link) + '" target="_blank" rel="noopener">Book a lesson on Preply</a></div>';
    if (!LESSONS_.levels) missing.push("levels");
    if (!LESSONS_.length) missing.push("lesson length");
    if (!link) missing.push("Preply link");
    if (missing.length) h += '<div style="margin-top:18px">' + todo("lessons", "Still to add in LESSONS in content.js: " + missing.join(", ") + ".") + "</div>";
    $("#lessons").innerHTML = h;
  })();

  // ---------- doodles ----------
  $$("img.doodle[data-doodle]").forEach(function (img) {
    var file = "images/doodles/" + img.dataset.doodle;
    img.onerror = function () {
      if (LOOK_.showDoodleSpots) {
        var d = document.createElement("div");
        d.className = img.className + " spot"; d.textContent = "doodle · " + img.dataset.doodle;
        img.replaceWith(d);
      } else img.remove();
    };
    img.src = file;
  });

  // ---------- pop-up sheets ----------
  var stack = [];
  function openSheet(id, opener) {
    var s = $("#sheet-" + id); if (!s) return;
    if (stack.indexOf(s) < 0) stack.push(s);
    s.hidden = false; s._opener = opener;
    document.documentElement.classList.add("lock");
    $(".sheet-card", s).scrollTop = 0;
    var cb = $("[data-close]", s); if (cb) cb.focus({ preventScroll: true });
  }
  function closeSheet(s) {
    var i = stack.indexOf(s); if (i < 0) return;
    stack.splice(i, 1); s.hidden = true;
    if (!stack.length) document.documentElement.classList.remove("lock");
    if (s._opener && s._opener.focus) s._opener.focus({ preventScroll: true });
  }
  function preselect(pre) {
    if (!pre) return;
    pre.split(",").forEach(function (v) { var cb = $('input[name="interest"][value="' + v + '"]'); if (cb) cb.checked = true; });
  }
  $$("[data-open]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.open === "request") preselect(b.dataset.pre);
      openSheet(b.dataset.open, b);
    });
  });
  $$(".sheet").forEach(function (s) {
    s.addEventListener("click", function (e) { if (e.target === s) closeSheet(s); });
    $("[data-close]", s).addEventListener("click", function () { closeSheet(s); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && stack.length) closeSheet(stack[stack.length - 1]); });

  // ---------- travel tips ----------
  var GROUP_COLOR = { "Planning": "--c5", "Money & apps": "--c2", "Getting around": "--c4", "Food": "--c1", "Etiquette": "--c6" };
  var groups = ["All"]; TIPS_.forEach(function (t) { if (groups.indexOf(t.group) < 0) groups.push(t.group); });
  $("#tips-grid").innerHTML = TIPS_.map(function (t) {
    return '<article class="tip" data-k="' + esc(t.group) + '" style="--kc:var(' + (GROUP_COLOR[t.group] || "--c3") + ')"><span class="k">' + esc(t.group) + "</span><h3>" + esc(t.title) + "</h3><ul>" +
      list(t.points).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></article>";
  }).join("");
  var filter = $("#tip-filter");
  filter.innerHTML = groups.map(function (c, i) { return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>"; }).join("");
  $$(".chip", filter).forEach(function (b, i) {
    b.addEventListener("click", function () {
      $$(".chip", filter).forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
      $$(".tip").forEach(function (el) { el.hidden = !(i === 0 || el.dataset.k === groups[i]); });
    });
  });

  // ---------- phrases ----------
  $("#phrases").innerHTML = PHRASES_.map(function (p, i) {
    return '<button class="phrase" type="button" data-i="' + i + '"><span class="zh" lang="zh-CN">' + esc(p[0]) + '</span><span class="py">' + esc(p[1]) + '</span><span class="en">' + esc(p[2]) + "</span></button>";
  }).join("") + '<div class="hint">Tap a phrase to copy the Chinese text.</div>';
  $$(".phrase").forEach(function (b) { b.addEventListener("click", function () { var t = PHRASES_[b.dataset.i][0]; copy(t, "Copied: " + t); }); });

  // ---------- photo slots (show the photo once the file exists) ----------
  $$("[data-src]").forEach(function (el) {
    var im = new Image(); im.alt = el.dataset.alt || "";
    im.onload = function () { el.insertBefore(im, el.firstChild); el.classList.add("has"); };
    im.src = el.dataset.src;
  });

  // ---------- today in China ----------
  var dayOffset = 0;
  function mod(n, m) { return ((n % m) + m) % m; }
  function renderDay() {
    if (!DAYS_.length) { $("#today").hidden = true; return; }
    var now = new Date();
    var base = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000) + dayOffset;
    var d = DAYS_[mod(base, DAYS_.length)];
    var date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset);
    var lab = date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    $("#d-label").textContent = dayOffset === 0 ? "Today · " + lab : lab;
    $("#daily").innerHTML =
      '<article class="dcard char"><span class="k">Character of the day</span><div class="big-zh" lang="zh-CN">' + esc(d.character) + '</div><div class="dpy">' + esc(d.pinyin) + "</div><h3>" + esc(d.meaning) + "</h3><p>" + esc(d.characterNote) + "</p></article>" +
      '<article class="dcard"><span class="k">' + esc(d.cultureLabel || "Custom") + " of the day</span><h3>" + esc(d.cultureTitle) + "</h3><p>" + esc(d.cultureText) + "</p></article>" +
      '<article class="dcard"><span class="k">Travel tip of the day</span><h3>' + esc(d.tipTitle) + "</h3><p>" + esc(d.tip) + "</p></article>";
  }
  $("#d-prev").addEventListener("click", function () { dayOffset--; renderDay(); });
  $("#d-next").addEventListener("click", function () { dayOffset++; renderDay(); });
  $("#d-today").addEventListener("click", function () { dayOffset = 0; renderDay(); });
  renderDay();

  // ---------- request form ----------
  var form = $("#form");
  function val(id) { return $("#" + id).value.trim(); }
  function setErr(id, m) { $("#e-" + id).textContent = m; $("#" + id).classList.toggle("bad", !!m); }
  function checked(name, map) { return $$('input[name="' + name + '"]:checked').map(function (c) { return map ? map[c.value] : c.value; }); }
  function buildMessage() {
    return ["New request from Mosquito888", "", "Name: " + val("name"), "Contact: " + val("contact"),
      "Help with: " + (checked("interest", LABELS).join(", ") || "Not specified"),
      "Cities: " + (checked("city").join(", ") || "Not specified"),
      "Dates: " + (val("dates") || "Not specified"), "Travelers: " + (val("people") || "Not specified"),
      "Budget: " + (val("budget") || "Not specified"), "", "Notes:", val("notes") || "-"].join("\n");
  }
  function showResult(title, text, msg) {
    $("#result-title").textContent = title; $("#result-text").textContent = text; $("#msg").value = msg;
    $("#result").hidden = false;
    $("#result").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var ok = true;
    if (!val("name")) { setErr("name", "Please tell me your name."); ok = false; } else setErr("name", "");
    if (!val("contact")) { setErr("contact", "Add an email, WhatsApp or WeChat so I can reply."); ok = false; } else setErr("contact", "");
    if (!ok) { toast("Please fill in the highlighted fields"); return; }
    // The bad-language warning is being added by another helper: hook it in here.
    var msg = buildMessage(), btn = $("#submit"), endpoint = safeUrl(window.FORM_ENDPOINT);
    if (endpoint) {
      btn.disabled = true; btn.textContent = "Sending…";
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify({ name: val("name"), contact: val("contact"), message: msg }) })
        .then(function (r) { if (!r.ok) throw new Error("bad"); showResult("Request sent", "Thank you. I will reply within a day or two.", msg); form.reset(); })
        .catch(function () { showResult("Almost there", "Sending did not work. Please copy this message and send it to me directly.", msg); })
        .then(function () { btn.disabled = false; btn.textContent = "Send my request"; });
    } else {
      showResult("Your request is ready", "Copy this message and send it to me. I will reply with ideas and a quote.", msg);
    }
  });
  ["name", "contact"].forEach(function (id) { $("#" + id).addEventListener("input", function () { setErr(id, ""); }); });
  $("#copy").addEventListener("click", function () {
    var b = this, ta = $("#msg");
    function done() { b.textContent = "Copied ✓"; b.classList.add("done"); toast("Message copied"); setTimeout(function () { b.textContent = "Copy message"; b.classList.remove("done"); }, 2000); }
    function fallback() { ta.focus(); ta.select(); toast("Press Ctrl/Cmd+C to copy"); }
    try { navigator.clipboard.writeText(ta.value).then(done, fallback); } catch (e) { fallback(); }
  });

  // ---------- reveal on scroll ----------
  if ("IntersectionObserver" in window && !reduce) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.1 });
    $$(".rv").forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in"); else io.observe(el);
    });
  }

  // ---------- nav highlight ----------
  if ("IntersectionObserver" in window) {
    var links = {}; $$(".links a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && links[e.target.id]) { Object.keys(links).forEach(function (k) { links[k].classList.toggle("on", k === e.target.id); }); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { so.observe(s); });
  }
})();
