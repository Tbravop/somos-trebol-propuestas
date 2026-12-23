/* instant-hash-jump */
(function(){if(window.location.hash){var t=document.querySelector(window.location.hash);if(t){document.documentElement.style.scrollBehavior='auto';setTimeout(function(){t.scrollIntoView({behavior:'auto'});document.querySelectorAll('.js-reveal,.p4-reveal,.p5-reveal,.p6-reveal,.p7-reveal,.p8-reveal,.p9-reveal,.p4-mask-reveal,.p5-mask-reveal,.p6-mask-reveal').forEach(function(e){e.classList.add('is-in');});},80);}}})();
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sticky header
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-sticky', window.scrollY > 20); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu
  var burger = document.getElementById('p4-burger');
  var mobile = document.getElementById('p4-mobile');
  if (burger && mobile) {
    var toggle = function (open) {
      mobile.classList.toggle('is-open', open);
      mobile.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', function () { toggle(!mobile.classList.contains('is-open')); });
    mobile.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
  }

  // Spring pill switcher
  var unitKeys = ['it', 'gt', 'ai'];
  var hero = document.getElementById('inicio');
  var slider = document.getElementById('p4-pill-slider');
  var pills = Array.prototype.slice.call(document.querySelectorAll('[data-u]'));
  var slides = Array.prototype.slice.call(document.querySelectorAll('[data-s]'));
  var current = 0;

  function setUnit(idx) {
    current = (idx + 3) % 3;
    if (hero) hero.setAttribute('data-unit', unitKeys[current]);
    if (slider) slider.style.transform = 'translateX(' + (current * 100) + '%)';
    pills.forEach(function (p, i) {
      var active = i === current;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });
    slides.forEach(function (s, i) {
      var active = i === current;
      s.classList.toggle('is-active', active);
      s.setAttribute('aria-hidden', String(!active));
    });
  }
  pills.forEach(function (p) {
    p.addEventListener('click', function () { setUnit(parseInt(p.getAttribute('data-u'), 10) || 0); });
  });

  // Pointer-reactive volumetric aura
  var aura = document.getElementById('p4-aura');
  if (hero && aura && !reduced) {
    var tx = 50, ty = 46, cx = 50, cy = 46, raf = null;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 100;
      ty = ((e.clientY - r.top) / r.height) * 100;
      if (!raf) raf = requestAnimationFrame(stepAura);
    }, { passive: true });
    function stepAura() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      aura.style.left = cx.toFixed(2) + '%';
      aura.style.top = cy.toFixed(2) + '%';
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(stepAura);
      } else {
        raf = null;
      }
    }
  }

  // 3D Tilt + specular glare on Brand cards
  if (!reduced) {
    document.querySelectorAll('.p4-tilt-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        var rx = (0.5 - y) * 10;
        var ry = (x - 0.5) * 10;
        card.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      }, { passive: true });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });

    // Magnetic buttons
    document.querySelectorAll('.p4-btn-mag').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px)';
      }, { passive: true });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });
  }

  // Scroll reveals + 30+ count-up
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.p4-reveal, .p4-mask-reveal'));
  function revealCheck() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      if (el.getBoundingClientRect().top < vh + 40) el.classList.add('is-in');
    });
  }
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -20px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
    window.addEventListener('scroll', revealCheck, { passive: true });
    revealCheck();

    var countEl = document.querySelector('[data-count-to]');
    if (countEl) {
      var cio = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        cio.disconnect();
        var target = parseInt(countEl.getAttribute('data-count-to'), 10) || 30;
        var start = performance.now();
        function tick(now) {
          var p = Math.min((now - start) / 1100, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          countEl.textContent = String(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }, { threshold: 0.4 });
      cio.observe(countEl);
    }
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  // i18n
  var data = window.TREBOL_DATA || {};
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.p4-lang__btn'));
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
  var form = document.getElementById('p4-form');
  var status = document.getElementById('p4-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = data[currentLang] || {};
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      status.className = 'p4-status';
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
