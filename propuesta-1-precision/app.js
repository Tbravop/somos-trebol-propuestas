/* instant-hash-jump */
(function(){if(window.location.hash){var t=document.querySelector(window.location.hash);if(t){document.documentElement.style.scrollBehavior='auto';setTimeout(function(){t.scrollIntoView({behavior:'auto'});document.querySelectorAll('.js-reveal,.p4-reveal,.p5-reveal,.p6-reveal,.p7-reveal,.p8-reveal,.p9-reveal,.p4-mask-reveal,.p5-mask-reveal,.p6-mask-reveal').forEach(function(e){e.classList.add('is-in');});},80);}}})();
(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-sticky', window.scrollY > 18); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu
  var burger = document.getElementById('p1-burger');
  var mobileMenu = document.getElementById('p1-mobile-menu');
  if (burger && mobileMenu) {
    var setMenu = function (open) {
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', function () { setMenu(!mobileMenu.classList.contains('is-open')); });
    mobileMenu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }

  // Division console switcher
  var units = [
    { key: 'it', code: 'TREBOL-IT · SOFTWARE ENGINE', color: '#A1C9FF' },
    { key: 'gt', code: 'TREBOL-GT · TALENT NETWORK', color: '#FFB59E' },
    { key: 'ai', code: 'TREBOL-AI · NEURAL LAB', color: '#CFBDFF' }
  ];
  var hero = document.getElementById('inicio');
  var unitCode = document.getElementById('p1-unit-code');
  var panels = Array.prototype.slice.call(document.querySelectorAll('.p1-panel'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-unit-btn]'));
  var currentUnit = 0;

  function setUnit(idx) {
    currentUnit = (idx + units.length) % units.length;
    var u = units[currentUnit];
    if (hero) hero.setAttribute('data-unit', u.key);
    if (unitCode) unitCode.textContent = u.code;
    panels.forEach(function (p, i) {
      var active = i === currentUnit;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-hidden', String(!active));
    });
    tabs.forEach(function (t, i) {
      var active = i === currentUnit;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-pressed', String(active));
    });
  }
  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setUnit(parseInt(btn.getAttribute('data-unit-btn'), 10) || 0);
    });
  });

  // Live signal canvas (single rAF, paused off-screen & reduced motion)
  var canvas = document.getElementById('p1-signal-canvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var nodes = [];
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var inView = true, raf = null, t = 0;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = Math.max(rect.width, 1);
      h = Math.max(rect.height, 1);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = [];
      var count = w < 700 ? 28 : 54;
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: 1.5 + Math.random() * 2
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      var accent = units[currentUnit].color;

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(221, 229, 216, 0.045)';
      ctx.lineWidth = 1;
      var step = currentUnit === 0 ? 64 : currentUnit === 1 ? 84 : 56;
      for (var gx = 0; gx < w; gx += step) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (var gy = 0; gy < h; gy += step) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      // Connected nodes
      var maxDist = currentUnit === 2 ? 175 : 140;
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx * (currentUnit === 2 ? 1.45 : 1);
          n.y += n.vy * (currentUnit === 2 ? 1.45 : 1);
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j];
          var dx = n.x - m.x, dy = n.y - m.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxDist) {
            ctx.globalAlpha = (1 - d / maxDist) * 0.28;
            ctx.strokeStyle = accent;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = accent;
      for (var k = 0; k < nodes.length; k++) {
        var p = nodes[k];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 0.35;
      var pulseX = (w * 0.65) + Math.cos(t * 0.01) * 60;
      var pulseY = (h * 0.48) + Math.sin(t * 0.013) * 40;
      var grad = ctx.createRadialGradient(pulseX, pulseY, 10, pulseX, pulseY, 260);
      grad.addColorStop(0, accent);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      t++;

      if (!prefersReduced && inView) raf = window.requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView && !prefersReduced && !raf) raf = window.requestAnimationFrame(draw);
        if (!inView && raf) { window.cancelAnimationFrame(raf); raf = null; }
      }).observe(hero);
    }
  }

  // i18n
  var data = window.TREBOL_DATA || {};
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.p1-lang__btn'));
  var currentLang = 'es';
  function applyLang(lang) {
    currentLang = data[lang] ? lang : 'es';
    var dict = data[currentLang];
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-placeholder');
      if (dict[k]) el.setAttribute('placeholder', dict[k]);
    });
    langBtns.forEach(function (b) {
      var active = b.getAttribute('data-lang') === currentLang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); }); });

  // Form
  var form = document.getElementById('p1-form');
  var status = document.getElementById('p1-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = data[currentLang] || {};
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      status.className = 'p1-status';
      if (!name || !email || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add('is-error');
        status.textContent = dict.form_error || 'Completa todos los campos.';
        return;
      }
      status.classList.add('is-success');
      status.textContent = dict.form_success || 'Mensaje enviado (modo local).';
      form.reset();
    });
  }
})();
