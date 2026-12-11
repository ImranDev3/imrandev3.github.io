/* Imran Hossain — Portfolio interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ================= Projects data ================= */
  var GH = "https://github.com/ImranDev3/";
  var CATS = { trading: "Trading & Fintech", ai: "AI & Automation", tools: "Developer Tools" };
  var PROJECTS = [
    { name: "EdgeJournal", repo: "EdgeJournal", cat: "trading", live: "https://imrandev3.github.io/EdgeJournal/",
      desc: "Free open-source trading journal with calendar, gallery, analytics, reports, prop-firm tracker, live forex news ticker and Google Sheets auto-database — paid-journal features, free forever.",
      tech: ["JavaScript", "Canvas", "Apps Script", "PWA"] },
    { name: "GILD-AI Terminal", repo: "Gild-AI-Terminal", cat: "trading", stars: 3,
      desc: "Automated XAU/USD (Gold) trading system with algorithmic signals, risk management and a professional terminal interface.",
      tech: ["Python", "Algorithmic Trading", "XAU/USD"] },
    { name: "Bybit Trading Bot", repo: "bybit-trading-bot", cat: "trading", stars: 3,
      desc: "Professional crypto perpetuals bot for Bybit — multiple strategies, strict risk management and real-time alerts.",
      tech: ["Python", "Bybit API", "Perpetuals"] },
    { name: "RiskMaster Platinum", repo: "risk-master-analytics", cat: "trading",
      desc: "Institutional-grade web risk-management suite for traders — multi-target R:R, position sizing and risk analytics.",
      tech: ["JavaScript", "Risk Analytics", "Web App"] },
    { name: "Trade Alert Bot", repo: "trade-alert-bot", cat: "trading",
      desc: "Telegram bot for crypto and forex price alerts with real-time Binance market notifications.",
      tech: ["Python", "Telegram", "Binance API"] },
    { name: "Market Pulse Analytics", repo: "market-pulse-analytics", cat: "trading", stars: 1,
      desc: "Real-time market analytics dashboard with live charts, signals and trade insights.",
      tech: ["JavaScript", "Live Charts", "Dashboard"] },
    { name: "TradingView Themes", repo: "tradingview-themes", cat: "trading", stars: 1,
      desc: "A collection of clean, professional chart themes and color schemes for TradingView traders.",
      tech: ["JavaScript", "TradingView", "UI Design"] },
    { name: "Finance Tracker", repo: "Finance-Tracker-", cat: "trading", live: "https://financetrackeruu.netlify.app/",
      desc: "Luxury personal income & expense tracker with animated balance hero, savings goals, charts and local storage.",
      tech: ["HTML", "CSS", "JavaScript", "Canvas"] },
    { name: "AgentMemory OpenCode Skill", repo: "agentmemory-opencode-skill", cat: "ai", stars: 2,
      desc: "Persistent memory layer for AI coding agents — remembers your codebase, decisions and context across sessions.",
      tech: ["TypeScript", "AI Agents", "MCP"] },
    { name: "ZeroCostAI", repo: "ZeroCostAI-", cat: "ai",
      desc: "Free AI coding assistant CLI routing across 9 providers — OpenAI, Claude, Gemini, Groq and more.",
      tech: ["TypeScript", "CLI", "LLM APIs"] },
    { name: "AutoReply Pro", repo: "fb-auto-reply", cat: "ai", stars: 3,
      desc: "AI-powered auto-reply bot for Facebook Messenger and WhatsApp with a multi-tenant SaaS dashboard.",
      tech: ["JavaScript", "AI Chat", "SaaS"] },
    { name: "FB-AutoFinder AI", repo: "FB-AutoFinder-AI", cat: "ai", stars: 3,
      desc: "Open-source discovery engine for finding high-traffic Facebook groups, powered by smart analysis.",
      tech: ["JavaScript", "AI", "Automation"] },
    { name: "AI Content Factory", repo: "ai-content-factory", cat: "ai", stars: 2,
      desc: "Free-tier AI content and poster generator — social posts, blogs and video scripts in minutes.",
      tech: ["JavaScript", "Generative AI", "Web App"] },
    { name: "Auto Dub", repo: "autodub", cat: "ai",
      desc: "Automated video dubbing pipeline that turns source audio into dubbed tracks with AI voices.",
      tech: ["Python", "AI Audio", "Automation"] },
    { name: "Open Download Manager", repo: "open-download-manager", cat: "tools",
      desc: "Blazing-fast multi-platform download manager built with Electron, React and a native C++ core.",
      tech: ["Electron", "React", "C++"] },
    { name: "2FA Authenticator", repo: "2fa-Authenticator-", cat: "tools",
      desc: "Client-side TOTP authenticator with encrypted backups and WebAuthn support — your codes never leave your device.",
      tech: ["JavaScript", "WebAuthn", "Security"] },
    { name: "AlertNews", repo: "alertnews", cat: "tools",
      desc: "Native Android news-alert app built with Kotlin for fast, focused market and headline updates.",
      tech: ["Kotlin", "Android", "Mobile"] },
    { name: "Chrome Multi-Profile Manager", repo: "chrome-multi-profile-manager", cat: "tools", stars: 3,
      desc: "Launch and control multiple isolated Chrome profiles from one clean desktop tool.",
      tech: ["Python", "Desktop App", "Automation"] }
  ];

  var starSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47L2.6 9.45l6.5-.95L12 2.6z"/></svg>';
  var extSvg = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ghSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.27.41.36.78 1.06.78 2.14v3.17c0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var grid = $("#projectGrid");
  if (grid) {
    grid.innerHTML = PROJECTS.map(function (p) {
      var stars = p.stars ? '<span class="project-stars">' + starSvg + p.stars + "</span>" : "";
      var chips = p.tech.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
      var live = p.live ? '<a class="link-live" href="' + p.live + '" target="_blank" rel="noopener">Live Demo ' + extSvg + "</a>" : "";
      return '<article class="glass project-card" data-cat="' + p.cat + '">' +
        '<div class="project-top"><span class="project-cat">' + CATS[p.cat] + "</span>" + stars + "</div>" +
        '<h3><a href="' + GH + p.repo + '" target="_blank" rel="noopener">' + esc(p.name) + "</a></h3>" +
        '<p class="project-desc">' + esc(p.desc) + "</p>" +
        '<div class="tech-chips">' + chips + "</div>" +
        '<div class="project-links"><a class="link-repo" href="' + GH + p.repo + '" target="_blank" rel="noopener">' + ghSvg + "Repository</a>" + live + "</div>" +
        "</article>";
    }).join("");
  }

  /* ================= Filter tabs ================= */
  var tabs = $$(".filter-tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      var f = tab.getAttribute("data-filter");
      var shown = 0;
      $$(".project-card", grid).forEach(function (card) {
        var match = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("hide", !match);
        if (match) {
          card.classList.remove("pop");
          void card.offsetWidth;
          card.style.animationDelay = (shown * 55) + "ms";
          card.classList.add("pop");
          shown++;
        }
      });
    });
  });

  /* ================= Card tilt (desktop) ================= */
  if (!reduced && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    $$(".project-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(900px) rotateX(" + (-y * 6) + "deg) rotateY(" + (x * 6) + "deg) translateY(-6px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }

  /* ================= Typing roles ================= */
  var roles = ["Funded Trader", "Financial & Market Analyst", "Web Developer", "Open-Source Builder"];
  var typed = $("#typedRole");
  if (typed && !reduced) {
    var ri = 0, ci = roles[0].length, deleting = false;
    (function type() {
      var word = roles[ri];
      typed.textContent = word.slice(0, ci);
      var delay = deleting ? 42 : 82;
      if (!deleting && ci === word.length) { delay = 1900; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 380; }
      ci += deleting ? -1 : 1;
      setTimeout(type, delay);
    })();
  } else if (typed) {
    typed.textContent = roles.join(" · ");
  }

  /* ================= Ticker duplicate for seamless loop ================= */
  var track = $("#tickerTrack");
  if (track) track.innerHTML += track.innerHTML;

  /* ================= Scroll reveal + skill bars ================= */
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        revealIO.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = (Math.min(i % 4, 3) * 70) + "ms";
    revealIO.observe(el);
  });

  var barIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.style.width = en.target.getAttribute("data-w") + "%";
        barIO.unobserve(en.target);
      }
    });
  }, { threshold: 0.4 });
  $$(".bar i").forEach(function (b) { barIO.observe(b); });

  /* ================= Count-up stats ================= */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduced) { el.textContent = target + suffix; return; }
    var start = null, dur = 1500;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var countIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { countUp(en.target); countIO.unobserve(en.target); }
    });
  }, { threshold: 0.5 });
  $$("[data-count]").forEach(function (el) { countIO.observe(el); });

  /* ================= Nav: scrolled, progress, active, burger ================= */
  var nav = $("#nav"), progress = $("#scrollProgress"), backTop = $("#backTop");
  var sections = ["about", "markets", "projects", "skills", "contact"].map(function (id) {
    return { id: id, el: document.getElementById(id), link: $('[data-nav="' + id + '"]') };
  }).filter(function (s) { return s.el && s.link; });

  function onScroll() {
    var y = window.scrollY || 0;
    nav.classList.toggle("scrolled", y > 24);
    backTop.classList.toggle("show", y > 640);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    var current = null;
    sections.forEach(function (s) {
      if (s.el.getBoundingClientRect().top <= window.innerHeight * 0.42) current = s;
    });
    sections.forEach(function (s) { s.link.classList.toggle("active", s === current); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var burger = $("#burger"), navLinks = $("#navLinks");
  burger.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("a", navLinks).forEach(function (a) {
    a.addEventListener("click", function () {
      navLinks.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  /* ================= Cursor glow ================= */
  var glow = $("#cursorGlow");
  if (glow && !reduced && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    var gx = -600, gy = -600, tx = gx, ty = gy;
    document.addEventListener("mousemove", function (e) {
      tx = e.clientX; ty = e.clientY; glow.style.opacity = "1";
    });
    (function moveGlow() {
      gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08;
      glow.style.transform = "translate(" + (gx - 260) + "px," + (gy - 260) + "px)";
      requestAnimationFrame(moveGlow);
    })();
  }

  /* ================= Hero candlestick + equity canvas ================= */
  var canvas = $("#heroCanvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var W = canvas.width, H = canvas.height;
    var candles = [], price = 100, N = 34;
    function seed() {
      candles = []; price = 100;
      for (var i = 0; i < N; i++) pushCandle();
    }
    function pushCandle() {
      var open = price;
      var drift = 0.55 + Math.sin(candles.length / 5.2) * 0.9;
      var close = open + drift + (Math.random() - 0.44) * 4.6;
      var high = Math.max(open, close) + Math.random() * 2.4;
      var low = Math.min(open, close) - Math.random() * 2.4;
      candles.push({ o: open, h: high, l: low, c: close });
      if (candles.length > N) candles.shift();
      price = close;
    }
    function draw(progress) {
      ctx.clearRect(0, 0, W, H);
      var pad = 16, top = 14, bottom = H - 22;
      var min = Infinity, max = -Infinity;
      candles.forEach(function (c) { min = Math.min(min, c.l); max = Math.max(max, c.h); });
      var range = (max - min) || 1;
      function Y(v) { return top + (1 - (v - min) / range) * (bottom - top); }
      /* grid */
      ctx.strokeStyle = "rgba(124,58,237,.10)"; ctx.lineWidth = 1;
      for (var g = 0; g <= 4; g++) {
        var gy2 = top + (bottom - top) * g / 4;
        ctx.beginPath(); ctx.moveTo(pad, gy2); ctx.lineTo(W - pad, gy2); ctx.stroke();
      }
      var slot = (W - pad * 2) / N, bw = Math.max(5, slot * 0.56);
      var visible = Math.max(2, Math.floor(N * progress));
      /* gradient area under equity line */
      var grad = ctx.createLinearGradient(0, top, 0, bottom);
      grad.addColorStop(0, "rgba(192,132,252,.34)");
      grad.addColorStop(1, "rgba(124,58,237,.02)");
      ctx.beginPath();
      for (var i = 0; i < visible; i++) {
        var x = pad + slot * i + slot / 2, y = Y(candles[i].c);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      var lastX = pad + slot * (visible - 1) + slot / 2;
      ctx.lineTo(lastX, bottom); ctx.lineTo(pad + slot / 2, bottom); ctx.closePath();
      ctx.fillStyle = grad; ctx.fill();
      /* candles */
      for (var j = 0; j < visible; j++) {
        var c = candles[j], cx = pad + slot * j + slot / 2;
        var up = c.c >= c.o;
        ctx.strokeStyle = up ? "#7c3aed" : "#a78bca";
        ctx.fillStyle = up ? "#7c3aed" : "#d6c8f5";
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cx, Y(c.h)); ctx.lineTo(cx, Y(c.l)); ctx.stroke();
        var y1 = Y(Math.max(c.o, c.c)), y2 = Y(Math.min(c.o, c.c));
        ctx.beginPath();
        ctx.rect(cx - bw / 2, y1, bw, Math.max(2.5, y2 - y1));
        ctx.fill();
      }
      /* equity line */
      var lg = ctx.createLinearGradient(pad, 0, W - pad, 0);
      lg.addColorStop(0, "#7c3aed"); lg.addColorStop(1, "#c084fc");
      ctx.strokeStyle = lg; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.beginPath();
      for (var k = 0; k < visible; k++) {
        var lx = pad + slot * k + slot / 2, ly = Y(candles[k].c);
        if (k === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
      }
      ctx.stroke();
      /* glowing end point */
      var ex = lastX, ey = Y(candles[visible - 1].c);
      var pulse = reduced ? 5 : 5 + Math.sin(Date.now() / 280) * 1.8;
      ctx.beginPath(); ctx.arc(ex, ey, pulse + 6, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(192,132,252,.22)"; ctx.fill();
      ctx.beginPath(); ctx.arc(ex, ey, 4.6, 0, Math.PI * 2);
      ctx.fillStyle = "#7c3aed"; ctx.fill();
      ctx.lineWidth = 2.4; ctx.strokeStyle = "#fff"; ctx.stroke();
    }
    seed();
    if (reduced) {
      draw(1);
    } else {
      var t0 = null;
      (function animate(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / 1600, 1);
        draw(0.15 + 0.85 * (1 - Math.pow(1 - p, 3)));
        requestAnimationFrame(animate);
      })(performance.now());
      setInterval(function () { pushCandle(); }, 1400);
    }
  }

  /* ================= Activity visual (decorative) ================= */
  var act = $("#activityCanvas");
  if (act && act.getContext) {
    var actx = act.getContext("2d");
    function drawActivity(progress) {
      var W2 = act.width, H2 = act.height;
      actx.clearRect(0, 0, W2, H2);
      var cols = 52, rows = 7, gap = 3;
      var cell = Math.min((W2 - gap * (cols - 1)) / cols, (H2 - gap * (rows - 1)) / rows);
      var ox = (W2 - (cell * cols + gap * (cols - 1))) / 2;
      var oy = (H2 - (cell * rows + gap * (rows - 1))) / 2;
      var shades = ["#f3e8ff", "#ddd6fe", "#c4b5fd", "#a855f7", "#7c3aed"];
      var seedVal = 42;
      function rand() { seedVal = (seedVal * 1103515245 + 12345) % 2147483648; return seedVal / 2147483648; }
      for (var x = 0; x < cols; x++) {
        for (var y = 0; y < rows; y++) {
          var wave = Math.sin(x / 6.5) * 0.5 + Math.cos(y / 1.8 + x / 14) * 0.5;
          var v = rand() * 0.62 + wave * 0.30 + (x / cols) * 0.28;
          var idx = Math.max(0, Math.min(4, Math.floor(v * 5)));
          var appear = (x / cols) <= progress;
          actx.fillStyle = appear ? shades[idx] : "#f5f0ff";
          var rx = ox + x * (cell + gap), ry = oy + y * (cell + gap), r = Math.min(3, cell / 3);
          actx.beginPath();
          actx.moveTo(rx + r, ry);
          actx.arcTo(rx + cell, ry, rx + cell, ry + cell, r);
          actx.arcTo(rx + cell, ry + cell, rx, ry + cell, r);
          actx.arcTo(rx, ry + cell, rx, ry, r);
          actx.arcTo(rx, ry, rx + cell, ry, r);
          actx.closePath(); actx.fill();
        }
      }
    }
    if (reduced) {
      drawActivity(1);
    } else {
      var actIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            var start = null;
            (function step(ts) {
              if (!start) start = ts;
              var p = Math.min((ts - start) / 1500, 1);
              drawActivity(p);
              if (p < 1) requestAnimationFrame(step);
            })(performance.now());
            actIO.unobserve(en.target);
          }
        });
      }, { threshold: 0.3 });
      actIO.observe(act);
      drawActivity(0);
    }
  }
})();
