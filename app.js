/* ============================================================
   Mystic 2027 · Daily Tarot & Fortune — app logic (vanilla JS)
   ============================================================ */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var I18N = window.I18N;
  var LANGS = window.LANGS || ["en", "ko", "ja", "zh", "vi"];
  var LANG_CODES = window.LANG_CODES || { en: "EN", ko: "KO", ja: "JA", zh: "ZH", vi: "VI" };
  var TAROT_DECK = window.TAROT_DECK || [];
  var TAROT_SYMBOLS = window.TAROT_SYMBOLS || {};
  var ZODIAC_SIGNS = window.ZODIAC_SIGNS || [];
  var ZODIAC_COLORS = window.ZODIAC_COLORS || {};

  var SITE = "https://mystic-2027.vercel.app/";
  var SITE_SHORT = "mystic-2027.vercel.app";
  var LS = { lang: "mystic2027.lang", daily: "mystic2027.daily", sign: "mystic2027.sign", year: "mystic2027.year" };
  var CATS = ["love", "wealth", "career"];
  var CAT_ICONS = ["♥", "◈", "✦"];

  var META = {
    en: { title: "Mystic 2027 · Daily Tarot & 2027 Fortune — Free 3-Card Reading & Zodiac Forecast", desc: "Draw a free 3-card tarot reading for love, wealth and career, then unlock your personalized 2027 zodiac fortune — lucky colors, numbers, a monthly energy meter and advice. In 5 languages." },
    ko: { title: "Mystic 2027 · 데일리 타로 & 2027 운세 — 무료 3장 타로 · 별자리 운세", desc: "사랑·재물·커리어를 위한 무료 3장 타로 리딩과 2027년 별자리 운세 — 행운의 컬러, 숫자, 월별 에너지, 조언까지. 영어·한국어·일본어·중국어·베트남어 지원." },
    ja: { title: "Mystic 2027 · 毎日のタロット＆2027年運勢 — 無料3枚リーディング・星座占い", desc: "恋愛・金運・仕事のための無料3枚タロットリーディングと、2027年の星座占い — ラッキーカラー、数字、月別エナジー、アドバイス。5言語対応。" },
    zh: { title: "Mystic 2027 · 每日塔罗与 2027 运势 — 免费三张牌占卜与星座运势", desc: "免费抽取爱情、财富与事业的三张塔罗牌，并解锁你的 2027 星座运势——幸运色、幸运数字、每月能量与建议。支持 5 种语言。" },
    vi: { title: "Mystic 2027 · Tarot & Tử Vi 2027 hằng ngày — Trải bài 3 lá & cung hoàng đạo miễn phí", desc: "Trải bài tarot 3 lá miễn phí cho tình yêu, tài lộc và sự nghiệp, rồi mở khóa tử vi 2027 cá nhân hóa — màu may mắn, con số, năng lượng từng tháng và lời khuyên. Hỗ trợ 5 ngôn ngữ." }
  };

  var lang = "en";
  var state = {
    cards: [null, null, null],     // { id, rev }
    revealed: [false, false, false],
    restored: false,
    sign: null,
    year: null
  };
  var toastTimer = null;

  /* ---------- utils ---------- */
  function safeGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  function safeRemove(k) { try { window.localStorage.removeItem(k); } catch (e) {} }

  function t(key) {
    var d = I18N[lang] || I18N.en;
    if (d && d[key] !== undefined) return d[key];
    if (I18N.en[key] !== undefined) return I18N.en[key];
    return key;
  }
  function tobj(key) {
    var d = I18N[lang] || I18N.en;
    return (d && d[key]) || I18N.en[key] || {};
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function pickLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q && LANGS.indexOf(q) !== -1) return q;
    } catch (e) {}
    var saved = safeGet(LS.lang);
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    return "en";
  }
  function cardById(id) {
    for (var i = 0; i < TAROT_DECK.length; i++) if (TAROT_DECK[i].id === id) return TAROT_DECK[i];
    return TAROT_DECK[0];
  }
  function revCount() {
    return state.cards.filter(function (c) { return c && c.rev; }).length;
  }
  function revealedCount() {
    return state.revealed.filter(Boolean).length;
  }

  /* ---------- starfield ---------- */
  function buildStars() {
    var host = $("#stars");
    if (!host) return;
    var seed = 20270101;
    var rnd = function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 120; i++) {
      var s = document.createElement("span");
      s.className = "star";
      var size = (0.7 + rnd() * 2.1).toFixed(2);
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.left = (rnd() * 100).toFixed(2) + "%";
      s.style.top = (rnd() * 100).toFixed(2) + "%";
      s.style.setProperty("--tw", (2.4 + rnd() * 4.2).toFixed(2) + "s");
      s.style.setProperty("--td", (rnd() * 4.5).toFixed(2) + "s");
      frag.appendChild(s);
    }
    host.appendChild(frag);
  }

  /* ---------- i18n apply ---------- */
  function applyI18n() {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    var m = META[lang] || META.en;
    document.title = m.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", m.desc);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", m.title);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", m.desc);
    var code = $("#lang-btn-code");
    if (code) code.textContent = LANG_CODES[lang] || lang.toUpperCase();
    $$(".lang-opt").forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  /* ---------- tarot rendering ---------- */
  function symbolSVG(sym) {
    var inner = TAROT_SYMBOLS[sym] || TAROT_SYMBOLS.fool;
    return '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
  }

  function backSVG() {
    return '<svg class="back-emblem" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle class="be-ring" cx="50" cy="50" r="36"/>' +
      '<circle class="be-ring" cx="50" cy="50" r="28" stroke-dasharray="1.5 5"/>' +
      '<path class="be-moon" d="M57.5 30.5A21 21 0 1 0 57.5 69.5A16.5 16.5 0 1 1 57.5 30.5Z" fill="currentColor" stroke="none"/>' +
      '<path class="be-star" d="M66 34l2.4 5.6 5.6 2.4-5.6 2.4L66 50l-2.4-5.6L58 42l5.6-2.4z"/>' +
      '<path class="be-line" d="M50 6v7M50 87v7M6 50h7M87 50h7"/>' +
      '<circle class="be-star" cx="20" cy="28" r="1.6"/>' +
      '<circle class="be-star" cx="82" cy="72" r="1.6"/>' +
      '<circle class="be-star" cx="24" cy="74" r="1.2"/>' +
      "</svg>";
  }

  function frontInner(card) {
    return '<span class="cf-frame">' +
      '<span class="card-num">' + esc(card.num) + "</span>" +
      '<span class="card-art">' + symbolSVG(card.sym) + "</span>" +
      '<span class="card-name">' + esc(card.n[lang]) + "</span>" +
      "</span>";
  }

  function renderGrid(noAnim) {
    var grid = $("#tarot-grid");
    if (!grid) return;
    var html = "";
    for (var i = 0; i < 3; i++) {
      var c = state.revealed[i] ? state.cards[i] : null;
      var card = c ? cardById(c.id) : TAROT_DECK[0];
      var flipped = !!state.revealed[i];
      var cls = "tcard" + (flipped ? " is-flipped" : "") + (c && c.rev ? " rev" : "") + (noAnim ? " no-anim" : "");
      var label = flipped
        ? esc(card.n[lang]) + " — " + esc(t(c.rev ? "tarot.reversed" : "tarot.upright"))
        : esc(t("tarot.love")) + " — " + esc(t("tarot.tapReveal"));
      html += '<div class="slot">' +
        '<div class="slot-label"><span class="slot-ico" aria-hidden="true">' + CAT_ICONS[i] + '</span><span>' + esc(t("tarot." + CATS[i])) + "</span></div>" +
        '<button type="button" class="' + cls + '" data-slot="' + i + '" aria-pressed="' + (flipped ? "true" : "false") + '" aria-label="' + label + '">' +
          '<span class="tcard-inner">' +
            '<span class="card-face card-back">' + backSVG() + '<span class="back-caption">' + esc(t("tarot.tapReveal")) + "</span></span>" +
            '<span class="card-face card-front" style="--c1:' + card.c1 + ";--c2:" + card.c2 + '">' + frontInner(card) + "</span>" +
          "</span>" +
        "</button>" +
      "</div>";
    }
    grid.innerHTML = html;
  }

  function setCardFace(slotEl, c) {
    var card = cardById(c.id);
    var front = slotEl.querySelector(".card-front");
    if (!front) return;
    front.style.setProperty("--c1", card.c1);
    front.style.setProperty("--c2", card.c2);
    front.innerHTML = frontInner(card);
    slotEl.classList.toggle("rev", !!c.rev);
    slotEl.setAttribute("aria-pressed", "true");
    slotEl.setAttribute("aria-label", card.n[lang] + " — " + t(c.rev ? "tarot.reversed" : "tarot.upright"));
  }

  function renderDetails() {
    var host = $("#tarot-details");
    if (!host) return;
    var html = "";
    for (var i = 0; i < 3; i++) {
      var c = state.revealed[i] ? state.cards[i] : null;
      if (!c) {
        html += '<div class="detail placeholder"><span>✦ ' + esc(t("tarot.tapReveal")) + "</span></div>";
        continue;
      }
      var card = cardById(c.id);
      html += '<div class="detail" style="--c1:' + card.c1 + '">' +
        '<div class="d-top"><span class="d-slot">' + esc(t("tarot." + CATS[i])) + '</span>' +
        '<span class="d-badge' + (c.rev ? " rev" : "") + '">' + esc(t(c.rev ? "tarot.reversed" : "tarot.upright")) + "</span></div>" +
        '<h3 class="d-name">' + esc(card.n[lang]) + "</h3>" +
        '<div class="d-keys">' + card.k[lang].map(function (k) { return '<span class="d-key">' + esc(k) + "</span>"; }).join("") + "</div>" +
        '<p class="d-meaning">' + esc(c.rev ? card.r[lang] : card.u[lang]) + "</p>" +
        '<p class="d-advice"><b>' + esc(t("tarot.advice")) + "</b>" + esc(card.a[lang]) + "</p>" +
      "</div>";
    }
    host.innerHTML = html;
  }

  function buildShareText() {
    var lines = [t("share.tarotHeader"), ""];
    for (var i = 0; i < 3; i++) {
      var c = state.cards[i];
      if (!c) continue;
      var card = cardById(c.id);
      lines.push(CAT_ICONS[i] + " " + t("tarot." + CATS[i]) + ": " + card.n[lang] + " (" + t(c.rev ? "tarot.reversed" : "tarot.upright") + ")");
    }
    lines.push("", t("tarot.summary") + ": " + t("tarot.msg" + revCount()), "", t("share.tarotFooter"), SITE);
    return lines.join("\n");
  }

  function updateSpreadUI() {
    var n = revealedCount();
    var all = n === 3;
    var hint = $("#tarot-hint");
    if (hint) hint.textContent = all ? t("tarot.hint3") : (n > 0 ? t("tarot.hint2") : t("tarot.hint"));
    var label = $("#btn-draw-label");
    if (label) label.textContent = all ? t("tarot.again") : t("tarot.draw");
    var share = $("#share-block");
    if (share) share.hidden = !all;
    var note = $("#daily-note");
    if (note) note.hidden = !(all && state.restored);
    var nativeBtn = $("#btn-native");
    if (nativeBtn) nativeBtn.hidden = !(all && typeof navigator.share === "function");
    if (all) {
      var st = $("#summary-text");
      if (st) st.textContent = t("tarot.msg" + revCount());
      var xb = $("#btn-x");
      if (xb) {
        var shortText = [t("share.tarotHeader")];
        for (var i = 0; i < 3; i++) {
          var c = state.cards[i];
          if (c) {
            var card = cardById(c.id);
            shortText.push(CAT_ICONS[i] + " " + card.n[lang] + (c.rev ? " ↺" : ""));
          }
        }
        shortText.push(t("share.tarotFooter") + " " + SITE);
        xb.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(shortText.join("\n"));
      }
    }
  }

  /* ---------- drawing ---------- */
  function drawSlot(i) {
    if (state.revealed[i]) return;
    var used = {};
    state.cards.forEach(function (c) { if (c) used[c.id] = true; });
    var pool = TAROT_DECK.filter(function (c) { return !used[c.id]; });
    if (!pool.length) return;
    var card = pool[Math.floor(Math.random() * pool.length)];
    var c = { id: card.id, rev: Math.random() < 0.3 };
    state.cards[i] = c;
    state.revealed[i] = true;
    state.restored = false;
    var grid = $("#tarot-grid");
    var slotEl = grid ? grid.querySelector('.tcard[data-slot="' + i + '"]') : null;
    if (slotEl) {
      setCardFace(slotEl, c);
      void slotEl.offsetWidth;
      window.requestAnimationFrame(function () { slotEl.classList.add("is-flipped"); });
    }
    renderDetails();
    updateSpreadUI();
    saveDaily();
  }

  function saveDaily() {
    safeSet(LS.daily, JSON.stringify({
      day: todayStr(),
      cards: state.cards.map(function (c) { return c ? { id: c.id, rev: !!c.rev } : null; })
    }));
  }

  function loadDaily() {
    var raw = safeGet(LS.daily);
    if (!raw) return false;
    try {
      var d = JSON.parse(raw);
      if (d && d.day === todayStr() && Array.isArray(d.cards) && d.cards.length === 3) {
        var any = false;
        state.cards = d.cards.map(function (c) {
          if (c && typeof c.id === "number" && c.id >= 0 && c.id < TAROT_DECK.length) return { id: c.id, rev: !!c.rev };
          return null;
        });
        state.revealed = state.cards.map(function (c) { return !!c; });
        any = state.revealed.some(Boolean);
        state.restored = any;
        return any;
      }
    } catch (e) {}
    return false;
  }

  function resetSpread(clearStore) {
    state.cards = [null, null, null];
    state.revealed = [false, false, false];
    state.restored = false;
    if (clearStore) safeRemove(LS.daily);
  }

  function redrawAll(stagger) {
    resetSpread(true);
    renderGrid(false);
    renderDetails();
    updateSpreadUI();
    var delay = stagger === undefined ? 80 : stagger;
    [0, 1, 2].forEach(function (i, n) {
      window.setTimeout(function () { drawSlot(i); }, delay + n * 330);
    });
  }

  function drawRemaining() {
    var todo = [0, 1, 2].filter(function (i) { return !state.revealed[i]; });
    todo.forEach(function (i, n) {
      window.setTimeout(function () { drawSlot(i); }, n * 330);
    });
  }

  /* ---------- toast ---------- */
  function showToast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove("show"); }, 2400);
  }

  function copyText(text, msg) {
    var done = function () { showToast(msg || t("tarot.copied")); };
    var fallback = function () {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
      done();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  /* ---------- share image (canvas) ---------- */
  function svgToImage(sym) {
    return new Promise(function (resolve, reject) {
      var inner = TAROT_SYMBOLS[sym] || TAROT_SYMBOLS.fool;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="#ffedc2" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="color:#ffedc2">' + inner + "</svg>";
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function (e) { reject(e); };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
  }

  function wrapLines(ctx, text, maxWidth) {
    var hasSpaces = /\s/.test(text);
    var tokens = hasSpaces ? text.split(/\s+/) : Array.from(text);
    var sep = hasSpaces ? " " : "";
    var lines = [];
    var cur = "";
    for (var i = 0; i < tokens.length; i++) {
      var test = cur ? cur + sep + tokens[i] : tokens[i];
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = tokens[i];
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawWrapped(ctx, text, cx, startY, maxWidth, lineHeight, maxLines) {
    var lines = wrapLines(ctx, text, maxWidth);
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + "…").width > maxWidth) last = last.slice(0, -1);
      lines[maxLines - 1] = last + "…";
    }
    var y = startY;
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], cx, y);
      y += lineHeight;
    }
    return y;
  }

  function saveShareImage() {
    if (revealedCount() < 3) return;
    var run = function () {
      var W = 1080, H = 1350;
      var cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      var ctx = cv.getContext("2d");
      if (!ctx) return;

      // background
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#0d0924"); g.addColorStop(0.52, "#1a1140"); g.addColorStop(1, "#07050f");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var rg = ctx.createRadialGradient(W / 2, 420, 0, W / 2, 420, 640);
      rg.addColorStop(0, "rgba(139,92,246,0.34)"); rg.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      rg = ctx.createRadialGradient(W / 2, 100, 0, W / 2, 100, 420);
      rg.addColorStop(0, "rgba(240,198,107,0.22)"); rg.addColorStop(1, "rgba(240,198,107,0)");
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, 560);

      // stars
      var seed = 2027;
      var rnd = function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      for (var s = 0; s < 150; s++) {
        ctx.globalAlpha = 0.2 + rnd() * 0.65;
        ctx.fillStyle = "#fff3d6";
        ctx.beginPath();
        ctx.arc(rnd() * W, rnd() * H, 0.6 + rnd() * 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // frames
      ctx.strokeStyle = "rgba(240,198,107,0.55)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(34, 34, W - 68, H - 68, 36); ctx.stroke();
      ctx.strokeStyle = "rgba(240,198,107,0.2)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(50, 50, W - 100, H - 100, 26); ctx.stroke();

      var isCJK = lang === "ko" || lang === "ja" || lang === "zh";
      var displayFont = lang === "ko" ? '"Noto Serif KR", Georgia, serif' : lang === "ja" ? '"Noto Serif JP", Georgia, serif' : lang === "zh" ? '"Noto Serif SC", Georgia, serif' : "Cinzel, Georgia, serif";
      var serifFont = isCJK ? displayFont : '"Cormorant Garamond", Georgia, serif';
      var uiFont = '"Outfit","Be Vietnam Pro","Noto Sans KR","Noto Sans JP","Noto Sans SC",sans-serif';

      // header
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#f0c66b";
      ctx.font = "600 34px Cinzel, Georgia, serif";
      if ("letterSpacing" in ctx) ctx.letterSpacing = "8px";
      ctx.fillText("MYSTIC 2027", W / 2, 122);
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
      ctx.fillStyle = "#aba4be";
      ctx.font = "500 20px " + uiFont;
      ctx.fillText(t("brand.sub"), W / 2, 158);
      ctx.fillStyle = "#fff4dc";
      ctx.font = "600 44px " + displayFont;
      ctx.fillText(t("tarot.title"), W / 2, 232);

      // cards
      var cw = 270, ch = 380, gap = 34;
      var x0 = (W - (cw * 3 + gap * 2)) / 2;
      var cy0 = 282;

      var tasks = state.cards.map(function (c, i) {
        var card = cardById(c.id);
        var x = x0 + i * (cw + gap);

        var cg = ctx.createLinearGradient(x, cy0, x + cw, cy0 + ch);
        cg.addColorStop(0, card.c1); cg.addColorStop(1, card.c2);
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.roundRect(x, cy0, cw, ch, 20); ctx.fill();

        var dg = ctx.createLinearGradient(x, cy0, x + cw, cy0 + ch);
        dg.addColorStop(0, "rgba(255,255,255,0.12)"); dg.addColorStop(0.55, "rgba(0,0,0,0.18)"); dg.addColorStop(1, "rgba(0,0,0,0.5)");
        ctx.fillStyle = dg;
        ctx.beginPath(); ctx.roundRect(x, cy0, cw, ch, 20); ctx.fill();

        ctx.strokeStyle = "rgba(255,235,190,0.6)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x, cy0, cw, ch, 20); ctx.stroke();
        ctx.strokeStyle = "rgba(255,235,190,0.22)"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.roundRect(x + 9, cy0 + 9, cw - 18, ch - 18, 13); ctx.stroke();

        ctx.textAlign = "left";
        ctx.fillStyle = "#ffe7b0";
        ctx.font = "600 22px Cinzel, Georgia, serif";
        ctx.fillText(card.num, x + 22, cy0 + 40);

        return svgToImage(card.sym).then(function (img) {
          var size = 172;
          var cx = x + cw / 2, cy = cy0 + ch / 2 - 8;
          if (c.rev) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(Math.PI);
            ctx.drawImage(img, -size / 2, -size / 2, size, size);
            ctx.restore();
          } else {
            ctx.drawImage(img, cx - size / 2, cy - size / 2, size, size);
          }
          // name inside card
          ctx.textAlign = "center";
          ctx.fillStyle = "#fff5dd";
          ctx.font = "600 22px " + displayFont;
          var nm = wrapLines(ctx, card.n[lang], cw - 40).slice(0, 2);
          for (var k = 0; k < nm.length; k++) ctx.fillText(nm[k], cx, cy0 + ch - 44 + k * 27);
        });
      });

      Promise.all(tasks).then(function () {
        // below-card lines
        for (var i = 0; i < 3; i++) {
          var c = state.cards[i];
          var card = cardById(c.id);
          var x = x0 + i * (cw + gap);
          var cx = x + cw / 2;
          var baseY = cy0 + ch + 40;
          ctx.textAlign = "center";
          ctx.fillStyle = "#f0c66b";
          ctx.font = "600 19px " + uiFont;
          ctx.fillText(CAT_ICONS[i] + " " + t("tarot." + CATS[i]).toUpperCase(), cx, baseY);
          ctx.fillStyle = c.rev ? "#ffc4e2" : "#ffe7b0";
          ctx.font = "600 19px " + uiFont;
          ctx.fillText(t(c.rev ? "tarot.reversed" : "tarot.upright"), cx, baseY + 40);
        }

        // summary
        var sy = 790, sh = 196;
        ctx.fillStyle = "rgba(240,198,107,0.08)";
        ctx.beginPath(); ctx.roundRect(84, sy, W - 168, sh, 24); ctx.fill();
        ctx.strokeStyle = "rgba(240,198,107,0.28)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(84, sy, W - 168, sh, 24); ctx.stroke();
        ctx.fillStyle = "#f0c66b";
        ctx.fillRect(84, sy + 26, 6, sh - 52);

        ctx.textAlign = "left";
        ctx.fillStyle = "#f0c66b";
        ctx.font = "700 20px " + uiFont;
        if ("letterSpacing" in ctx) ctx.letterSpacing = "3px";
        ctx.fillText("✦ " + t("tarot.summary").toUpperCase(), 122, sy + 50);
        if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
        ctx.fillStyle = "#fff4dc";
        ctx.font = "italic 600 31px " + serifFont;
        drawWrapped(ctx, t("tarot.msg" + revCount()), 122, sy + 96, W - 244, 42, 2);

        // footer
        ctx.textAlign = "center";
        ctx.fillStyle = "#f0c66b";
        ctx.font = "600 30px Cinzel, Georgia, serif";
        ctx.fillText(SITE_SHORT, W / 2, 1110);
        ctx.fillStyle = "#aba4be";
        ctx.font = "500 21px " + uiFont;
        ctx.fillText("Mystic 2027 · Daily Tarot & Fortune", W / 2, 1152);

        cv.toBlob(function (blob) {
          if (!blob) return;
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "mystic-2027-tarot.png";
          document.body.appendChild(a);
          a.click();
          a.remove();
          window.setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
          showToast("✦ " + t("tarot.image"));
        }, "image/png");
      }).catch(function () {});
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run, run);
    } else {
      run();
    }
  }

  /* ---------- zodiac ---------- */
  function peakMonths(idx) {
    var e = ZODIAC_SIGNS[idx].energy;
    return e.map(function (v, i) { return [v, i]; })
      .sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; })
      .slice(0, 3)
      .map(function (x) { return x[1]; })
      .sort(function (a, b) { return a - b; });
  }

  function zodiacIndexForYear(y) { return ((y - 4) % 12 + 12) % 12; }
  function cnElementForYear(y) { return ["metal", "metal", "water", "water", "wood", "wood", "fire", "fire", "earth", "earth"][y % 10]; }
  function birthYearNumber(y) {
    var s = String(y).split("").reduce(function (a, d) { return a + Number(d); }, 0);
    while (s > 11) {
      s = String(s).split("").reduce(function (a, d) { return a + Number(d); }, 0);
    }
    if (s === 10) s = 1;
    return s; // 1..9 or 11
  }

  function renderYearSelect() {
    var sel = $("#birth-year");
    if (!sel) return;
    var html = '<option value="">' + esc(t("fortune.yearNone")) + "</option>";
    for (var y = 2026; y >= 1930; y--) html += '<option value="' + y + '">' + y + "</option>";
    sel.innerHTML = html;
    sel.value = state.year ? String(state.year) : "";
  }

  function renderSignGrid() {
    var host = $("#sign-grid");
    if (!host) return;
    host.innerHTML = ZODIAC_SIGNS.map(function (s, i) {
      var on = state.sign === i;
      return '<button type="button" class="sign-chip' + (on ? " active" : "") + '" data-sign="' + i + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="sc-glyph" aria-hidden="true">' + s.glyph + "</span>" +
        '<span class="sc-name">' + esc(s.name[lang]) + "</span>" +
      "</button>";
    }).join("");
  }

  function renderFortune() {
    var empty = $("#fortune-empty");
    var result = $("#fortune-result");
    if (!empty || !result) return;
    if (state.sign === null || !ZODIAC_SIGNS[state.sign]) {
      empty.hidden = false;
      result.hidden = true;
      result.innerHTML = "";
      return;
    }
    var s = ZODIAC_SIGNS[state.sign];
    var colors = s.colors.map(function (k) { return ZODIAC_COLORS[k]; });
    var months = tobj("months");
    var els = tobj("elements");
    var peaks = peakMonths(state.sign);

    var bars = s.energy.map(function (v, i) {
      var pk = peaks.indexOf(i) !== -1;
      return '<div class="ebar' + (pk ? " peak" : "") + '">' +
        '<span class="eval">' + v + "</span>" +
        '<div class="efill" data-h="' + v + '"></div>' +
        '<span class="emonth">' + esc(months[i]) + "</span>" +
      "</div>";
    }).join("");

    var yearBlock = "";
    if (state.year) {
      var ai = zodiacIndexForYear(state.year);
      var ce = cnElementForYear(state.year);
      var bn = birthYearNumber(state.year);
      yearBlock =
        '<div class="stat-block"><div class="stat-label">' + esc(t("fortune.cnZodiac")) + "</div>" +
          '<div class="cn-pill">' + esc(tobj("animals")[ai]) + " · " + esc(tobj("cnelem")[ce]) + " · " + state.year + "</div>" +
          '<p class="cn-trait">' + esc(tobj("traits")[ai]) + "</p></div>" +
        '<div class="stat-block"><div class="stat-label">' + esc(t("fortune.birthNum")) + "</div>" +
          '<div class="num-pills"><span class="num-pill">' + bn + "</span></div>" +
          '<p class="cn-trait">' + esc(tobj("nums")[String(bn)] || "") + "</p></div>";
    }

    var peakNames = peaks.map(function (i) { return months[i]; }).join(" · ");

    result.innerHTML =
      '<div class="fr-top" style="--sc:' + colors[0].hex + '">' +
        '<div class="fr-id">' +
          '<div class="fr-glyph" aria-hidden="true">' + s.glyph + "</div>" +
          "<div><h3 class=\"fr-name\">" + esc(s.name[lang]) + "</h3>" +
          '<div class="fr-meta">' + esc(s.dates[lang]) + " · " + esc(els[s.el]) + "</div></div>" +
        "</div>" +
        '<p class="fr-headline">“' + esc(s.head[lang]) + "”</p>" +
        '<p class="fr-advice">' + esc(s.advice[lang]) + "</p>" +
      "</div>" +
      '<div class="fr-stats">' +
        '<div class="stat-block"><div class="stat-label">' + esc(t("fortune.luckyColors")) + "</div>" +
          '<div class="swatches">' + colors.map(function (c) {
            return '<span class="swatch"><span class="swatch-dot" style="background:' + c.hex + ";--sw:" + c.hex + '"></span>' + esc(c[lang]) + "</span>";
          }).join("") + "</div></div>" +
        '<div class="stat-block"><div class="stat-label">' + esc(t("fortune.luckyNumbers")) + "</div>" +
          '<div class="num-pills">' + s.nums.map(function (n) { return '<span class="num-pill">' + n + "</span>"; }).join("") + "</div>" +
          '<p class="cn-trait">' + esc(t("fortune.peak")) + ": " + esc(peakNames) + "</p></div>" +
        yearBlock +
      "</div>" +
      '<div class="energy-block">' +
        '<div class="stat-label">' + esc(t("fortune.energy")) + "</div>" +
        '<div class="energy-bars">' + bars + "</div>" +
        '<p class="energy-note">' + esc(t("fortune.energyNote")) + "</p>" +
      "</div>" +
      '<div class="fr-mini">' +
        '<div class="mini"><div class="mini-h"><span class="m-ico">♥</span>' + esc(t("fortune.love")) + "</div><p>" + esc(s.love[lang]) + "</p></div>" +
        '<div class="mini"><div class="mini-h"><span class="m-ico">◈</span>' + esc(t("fortune.career")) + "</div><p>" + esc(s.career[lang]) + "</p></div>" +
        '<div class="mini"><div class="mini-h"><span class="m-ico">✦</span>' + esc(t("fortune.wealth")) + "</div><p>" + esc(s.wealth[lang]) + "</p></div>" +
      "</div>" +
      '<div class="fr-actions">' +
        '<button type="button" class="btn btn-ghost btn-sm" id="btn-copy-fortune"><span aria-hidden="true">⧉</span><span>' + esc(t("fortune.copy")) + "</span></button>" +
      "</div>";

    empty.hidden = true;
    result.hidden = false;

    var fills = $$(".ebar .efill", result);
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        fills.forEach(function (b) {
          var h = Number(b.getAttribute("data-h")) || 0;
          b.style.height = "calc((100% - 34px) * " + (h / 100) + ")";
        });
      });
    });
  }

  function buildFortuneShareText() {
    var s = ZODIAC_SIGNS[state.sign];
    if (!s) return "";
    var months = tobj("months");
    var colors = s.colors.map(function (k) { return ZODIAC_COLORS[k][lang]; }).join(", ");
    var peaks = peakMonths(state.sign).map(function (i) { return months[i]; }).join(", ");
    var lines = [
      t("share.fortuneHeader"),
      s.glyph + " " + s.name[lang] + " — " + s.head[lang],
      t("fortune.luckyColors") + ": " + colors,
      t("fortune.luckyNumbers") + ": " + s.nums.join(", "),
      t("fortune.peak") + ": " + peaks
    ];
    if (state.year) {
      var ai = zodiacIndexForYear(state.year);
      lines.push(t("fortune.cnZodiac") + ": " + tobj("animals")[ai] + " · " + tobj("cnelem")[cnElementForYear(state.year)] + " (" + state.year + ")");
    }
    lines.push("", t("share.fortuneFooter"), SITE);
    return lines.join("\n");
  }

  function renderArcana() {
    var host = $("#arcana-list");
    if (!host) return;
    host.innerHTML = TAROT_DECK.map(function (c) {
      return '<span class="arcanum"><i>' + esc(c.num) + "</i>" + esc(c.n[lang]) + "</span>";
    }).join("");
  }

  /* ---------- language ---------- */
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) return;
    lang = l;
    safeSet(LS.lang, l);
    applyI18n();
    renderGrid(state.revealed.some(Boolean));
    renderDetails();
    updateSpreadUI();
    renderYearSelect();
    renderSignGrid();
    renderFortune();
    renderArcana();
  }

  function closeLangMenu() {
    var menu = $("#lang-menu");
    var btn = $("#lang-btn");
    if (!menu || !btn) return;
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }

  /* ---------- init ---------- */
  function init() {
    lang = pickLang();
    buildStars();

    // restore zodiac selection
    var savedSign = safeGet(LS.sign);
    if (savedSign !== null && savedSign !== "") {
      var si = Number(savedSign);
      if (si >= 0 && si < ZODIAC_SIGNS.length) state.sign = si;
    }
    var savedYear = safeGet(LS.year);
    if (savedYear) {
      var yi = Number(savedYear);
      if (yi >= 1930 && yi <= 2026) state.year = yi;
    }

    loadDaily();

    applyI18n();
    renderYearSelect();
    renderSignGrid();
    renderGrid(state.revealed.some(Boolean));
    renderDetails();
    updateSpreadUI();
    renderFortune();
    renderArcana();

    // language picker
    var langBtn = $("#lang-btn");
    var langMenu = $("#lang-menu");
    if (langBtn && langMenu) {
      langBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = langMenu.hidden;
        langMenu.hidden = !open;
        langBtn.setAttribute("aria-expanded", String(open));
      });
      langMenu.addEventListener("click", function (e) {
        var b = e.target.closest(".lang-opt");
        if (!b) return;
        setLang(b.dataset.lang);
        closeLangMenu();
      });
      document.addEventListener("click", function (e) {
        if (!langMenu.hidden && !e.target.closest(".lang-picker")) closeLangMenu();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeLangMenu();
      });
    }

    // tarot interactions
    var grid = $("#tarot-grid");
    if (grid) {
      grid.addEventListener("click", function (e) {
        var btn = e.target.closest(".tcard");
        if (!btn) return;
        var i = Number(btn.dataset.slot);
        if (state.revealed[i]) return;
        drawSlot(i);
      });
    }
    var btnDraw = $("#btn-draw");
    if (btnDraw) {
      btnDraw.addEventListener("click", function () {
        if (revealedCount() === 3) { redrawAll(); return; }
        drawRemaining();
      });
    }
    var btnAgain = $("#btn-again");
    if (btnAgain) btnAgain.addEventListener("click", function () { redrawAll(); });

    var btnCopy = $("#btn-copy");
    if (btnCopy) btnCopy.addEventListener("click", function () { copyText(buildShareText(), t("tarot.copied")); });

    var btnImage = $("#btn-image");
    if (btnImage) btnImage.addEventListener("click", function () { saveShareImage(); });

    var btnNative = $("#btn-native");
    if (btnNative) {
      btnNative.addEventListener("click", function () {
        if (!navigator.share) return;
        navigator.share({ title: "Mystic 2027", text: buildShareText() }).catch(function () {});
      });
    }

    // fortune interactions
    var signGrid = $("#sign-grid");
    if (signGrid) {
      signGrid.addEventListener("click", function (e) {
        var b = e.target.closest(".sign-chip");
        if (!b) return;
        state.sign = Number(b.dataset.sign);
        safeSet(LS.sign, String(state.sign));
        renderSignGrid();
        renderFortune();
      });
    }
    var yearSel = $("#birth-year");
    if (yearSel) {
      yearSel.addEventListener("change", function () {
        var v = yearSel.value;
        state.year = v ? Number(v) : null;
        if (state.year) safeSet(LS.year, String(state.year)); else safeRemove(LS.year);
        renderFortune();
      });
    }
    var result = $("#fortune-result");
    if (result) {
      result.addEventListener("click", function (e) {
        var b = e.target.closest("#btn-copy-fortune");
        if (!b) return;
        copyText(buildFortuneShareText(), t("tarot.copied"));
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
