/* ============================================================
   RETELA STRATEGIC INTELLIGENCE — shared behaviour
   No libraries. Each block is guarded, so a page only runs
   the parts it actually contains.
   ============================================================ */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var body = document.body;
  var head = document.getElementById('head');
  var docEl = document.documentElement;

  /* ---------------- loader ---------------- */
  function ready() { body.classList.add('loaded'); }
  if (reduce) { ready(); }
  else {
    window.addEventListener('load', function () { setTimeout(ready, 780); });
    setTimeout(ready, 2400);
  }

  /* ---------------- reveal ---------------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------- count up ---------------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var b = el.querySelector('b');
    if (!b || isNaN(target)) return;
    if (reduce) { b.textContent = target; return; }
    var t0 = performance.now(), dur = 1300;
    (function tick(t) {
      var p = Math.min(1, (t - t0) / dur);
      b.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  var counted = new WeakSet();
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting || counted.has(e.target)) return;
          counted.add(e.target); countUp(e.target); cio.unobserve(e.target);
        });
      }, { threshold: 0.55 });
      counters.forEach(function (c) { cio.observe(c); });
    } else { counters.forEach(countUp); }
  }

  /* ---------------- word highlight ---------------- */
  var wordBlocks = [];
  document.querySelectorAll('[data-words]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    var spans = words.map(function (w) {
      var s = document.createElement('span');
      s.className = 'w'; s.textContent = w + ' ';
      el.appendChild(s); return s;
    });
    wordBlocks.push({ el: el, spans: spans });
  });

  /* ---------------- header, rail, progress ---------------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-theme]'));
  var railLinks = document.querySelectorAll('.rail a');
  var navLinks = document.querySelectorAll('.nav a');
  var rprog = document.querySelector('.rprog');
  var lastY = window.scrollY, ticking = false;

  function onScroll() {
    var y = window.scrollY;

    if (rprog) {
      var max = docEl.scrollHeight - window.innerHeight;
      rprog.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }

    if (head) {
      var probe = 74, light = false, midLight = false;
      sections.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) light = s.getAttribute('data-theme') === 'light';
        if (r.top <= window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5) midLight = s.getAttribute('data-theme') === 'light';
      });
      head.classList.toggle('is-light', light);
      body.classList.toggle('on-light', midLight);
      head.classList.toggle('is-solid', y > 40);
      if (body.classList.contains('home')) {
        if (y > 560 && y > lastY + 4) head.classList.add('is-hidden');
        else if (y < lastY - 4 || y < 300) head.classList.remove('is-hidden');
      }
    }
    lastY = y;

    wordBlocks.forEach(function (wb) {
      var r = wb.el.getBoundingClientRect();
      var start = window.innerHeight * 0.88, end = window.innerHeight * 0.36;
      var prog = (start - r.top) / ((start - end) + r.height * 0.5);
      prog = Math.max(0, Math.min(1, prog));
      var n = Math.round(prog * wb.spans.length);
      wb.spans.forEach(function (s, i) {
        s.classList.toggle('on', i < n);
        s.classList.toggle('hot', i < n && i > n - 4);
      });
    });

    var active = 'top';
    sections.forEach(function (s) {
      if (s.id && s.getBoundingClientRect().top <= window.innerHeight * 0.5) active = s.id;
    });
    if (railLinks.length) {
      railLinks.forEach(function (a) {
        a.classList.toggle('on', a.getAttribute('data-rail') === active);
      });
    }

    /* pinned horizontal bridge */
    var bridge = document.querySelector('[data-hscroll]');
    if (bridge && window.innerWidth > 720) {
      var br = bridge.getBoundingClientRect();
      var total = bridge.offsetHeight - window.innerHeight;
      var bp = Math.max(0, Math.min(1, -br.top / (total || 1)));
      var track = document.getElementById('bridgeTrack');
      if (track) {
        var dist = Math.max(0, track.scrollWidth - window.innerWidth + 40);
        track.style.transform = 'translate3d(' + (-bp * dist) + 'px,0,0)';
      }
      var bar = document.getElementById('bridgeBar');
      if (bar) bar.style.width = (bp * 100) + '%';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });

  function sizeBridge() {
    var bridge = document.querySelector('[data-hscroll]');
    if (!bridge) return;
    if (window.innerWidth <= 720) { bridge.style.height = 'auto'; return; }
    var track = document.getElementById('bridgeTrack');
    if (!track) return;
    var dist = Math.max(0, track.scrollWidth - window.innerWidth);
    bridge.style.height = Math.max(window.innerHeight * 1.35, window.innerHeight + dist) + 'px';
    onScroll();
  }
  window.addEventListener('resize', sizeBridge);
  window.addEventListener('load', sizeBridge);
  setTimeout(sizeBridge, 300);
  setTimeout(sizeBridge, 1200);

  /* ---------------- star field (hero) ---------------- */
  var cv = document.getElementById('stars');
  if (cv) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    var pts = [], t = 0, raf = 0, vis = true;

    function sizeCanvas() {
      var r = cv.parentElement.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = W * DPR; cv.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    sizeCanvas();

    function buildPoints() {
      pts = [];
      for (var i = 0; i < 110; i++) {
        pts.push({
          a: Math.random() * Math.PI * 2,
          r: 0.22 + Math.random() * 0.46,
          s: (0.0003 + Math.random() * 0.0012) * (Math.random() < 0.5 ? -1 : 1),
          z: Math.random(),
          o: 0.1 + Math.random() * 0.5,
          tilt: 0.32 + Math.random() * 0.3
        });
      }
    }
    buildPoints();

    function draw() {
      t += 1;
      ctx.clearRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2, base = Math.min(W, H);
      pts.forEach(function (p) {
        p.a += p.s;
        var rr = base * p.r * (0.94 + Math.sin(t * 0.0035 + p.z * 6) * 0.035);
        var x = cx + Math.cos(p.a) * rr;
        var y = cy + Math.sin(p.a) * rr * p.tilt;
        var d = (Math.sin(p.a) + 1) / 2;
        ctx.beginPath();
        ctx.arc(x, y, 0.5 + d * 1.25, 0, Math.PI * 2);
        var warm = p.z > 0.68;
        ctx.fillStyle = warm
          ? 'rgba(242,185,43,' + (p.o * (0.35 + d * 0.55)) + ')'
          : 'rgba(245,241,232,' + (p.o * 0.34 * (0.4 + d * 0.6)) + ')';
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    }
    if (!reduce) {
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }, { threshold: 0 }).observe(cv);
      }
      draw();
      setInterval(function () {
        if (!vis && raf) { cancelAnimationFrame(raf); raf = 0; }
        else if (vis && !raf) { draw(); }
      }, 900);
    } else {
      draw();
    }
    window.addEventListener('resize', function () { sizeCanvas(); if (reduce) draw(); }, { passive: true });
  }

  /* ---------------- card spotlight + magnet buttons ---------------- */
  document.querySelectorAll('.rep-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
  if (!reduce && fine) {
    document.querySelectorAll('[data-magnet]').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = 'translate(' + (x * 5) + 'px,' + (y * 3) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------------- domains accordion ---------------- */
  var domButtons = document.querySelectorAll('.dom-row .dom-btn');
  domButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var row = btn.closest('.dom-row');
      var open = row.classList.contains('is-open');
      document.querySelectorAll('.dom-row.is-open').forEach(function (r) {
        r.classList.remove('is-open');
        r.querySelector('.dom-btn').setAttribute('aria-expanded', 'false');
      });
      if (!open) { row.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------------- instruments ---------------- */
  var instruments = document.querySelectorAll('.inst');
  if (instruments.length) {
    if ('IntersectionObserver' in window && !reduce) {
      var iio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); iio.unobserve(e.target); }
        });
      }, { threshold: 0.22 });
      instruments.forEach(function (el) { iio.observe(el); });
    } else {
      instruments.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* five-period financial trend */
  var finBox = document.querySelector('[data-fin-periods]');
  if (finBox) {
    var FIN = [{ rev: 42, cash: 24 }, { rev: 54, cash: 30 }, { rev: 62, cash: 37 }, { rev: 76, cash: 48 }, { rev: 91, cash: 66 }];
    var pBtns = finBox.querySelectorAll('button[data-p]');
    var cols = document.querySelectorAll('.fin-col');
    var revOut = document.querySelector('[data-fin="rev"]');
    var cashOut = document.querySelector('[data-fin="cash"]');

    function setPeriod(p) {
      p = Math.max(0, Math.min(FIN.length - 1, p));
      pBtns.forEach(function (b) {
        var on = Number(b.getAttribute('data-p')) === p;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      cols.forEach(function (c) {
        var on = Number(c.getAttribute('data-p')) === p;
        c.classList.toggle('on', on);
      });
      if (revOut) revOut.textContent = FIN[p].rev;
      if (cashOut) cashOut.textContent = FIN[p].cash;
    }
    pBtns.forEach(function (b) {
      b.addEventListener('click', function () { setPeriod(Number(b.getAttribute('data-p'))); });
    });
    setPeriod(3);
  }

  /* ---------------- mobile menu ---------------- */
  var menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = !body.classList.contains('menu-open');
      body.classList.toggle('menu-open', open);
      body.classList.toggle('is-locked', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.m-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        body.classList.remove('menu-open', 'is-locked');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        body.classList.remove('menu-open', 'is-locked');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------- Harare clock ---------------- */
  var clock = document.querySelectorAll('[data-clock]');
  if (clock.length) {
    function tickClock() {
      try {
        var now = new Date();
        var s = now.toLocaleTimeString('en-GB', { timeZone: 'Africa/Harare', hour: '2-digit', minute: '2-digit' });
        clock.forEach(function (el) { el.textContent = s + ' CAT'; });
      } catch (e) { /* keep dash */ }
    }
    tickClock();
    setInterval(tickClock, 20000);
  }

  /* ---------------- back to top ---------------- */
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    var lastTopY = window.scrollY;
    var toggleTop = function () {
      var y = window.scrollY;
      var down = y > lastTopY + 2;
      var mobile = window.matchMedia('(max-width:820px)').matches;
      var nearBottom = (y + window.innerHeight) > (document.documentElement.scrollHeight - 240);
      toTop.classList.toggle('on', y > 700 && !nearBottom && !(mobile && down));
      lastTopY = y;
    };
    window.addEventListener('scroll', toggleTop, { passive: true });
    toggleTop();
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  onScroll();
})();
