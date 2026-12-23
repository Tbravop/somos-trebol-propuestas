/* instant-hash-jump */
(function(){if(window.location.hash){var t=document.querySelector(window.location.hash);if(t){document.documentElement.style.scrollBehavior='auto';setTimeout(function(){t.scrollIntoView({behavior:'auto'});document.querySelectorAll('.js-reveal,.p4-reveal,.p5-reveal,.p6-reveal,.p7-reveal,.p8-reveal,.p9-reveal,.p4-mask-reveal,.p5-mask-reveal,.p6-mask-reveal').forEach(function(e){e.classList.add('is-in');});},80);}}})();
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-sticky', window.scrollY > 18); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var burger = document.getElementById('p5-burger');
  var mobile = document.getElementById('p5-mobile');
  if (burger && mobile) {
    var toggle = function (open) {
      mobile.classList.toggle('is-open', open);
      mobile.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', function () { toggle(!mobile.classList.contains('is-open')); });
    mobile.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
  }

  // Hero monumental switcher with curtain wipe
  var words = Array.prototype.slice.call(document.querySelectorAll('[data-w]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-sp]'));
  function setActive(i) {
    words.forEach(function (w, idx) {
      var act = idx === i;
      w.classList.toggle('is-active', act);
      w.setAttribute('aria-selected', String(act));
    });
    panels.forEach(function (p, idx) { p.classList.toggle('is-active', idx === i); });
  }
  words.forEach(function (w) {
    var idx = parseInt(w.getAttribute('data-w'), 10) || 0;
    w.addEventListener('mouseenter', function () { setActive(idx); });
    w.addEventListener('click', function () { setActive(idx); });
  });

  // Floating spring preview on Brand list
  var list = document.getElementById('p5-brand-list');
  var preview = document.getElementById('p5-preview');
  var previewCard = document.getElementById('p5-preview-card');
  var previewImg = document.getElementById('p5-preview-img');
  if (list && preview && previewCard && previewImg && !reduced && window.matchMedia('(pointer: fine)').matches) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, visible = false;
    list.addEventListener('pointermove', function (e) {
      tx = e.clientX + 26;
      ty = e.clientY - 24;
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
    function step() {
      var vx = (tx - cx) * 0.14;
      var vy = (ty - cy) * 0.14;
      cx += vx; cy += vy;
      var rot = Math.max(-8, Math.min(8, vx * 0.35));
      preview.style.left = cx.toFixed(1) + 'px';
      preview.style.top = cy.toFixed(1) + 'px';
      previewCard.style.transform = 'rotate(' + rot.toFixed(2) + 'deg)';
      if (visible || Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        raf = requestAnimationFrame(step);
      } else {
        raf = null;
      }
    }
    list.querySelectorAll('.p5-row').forEach(function (row) {
      row.addEventListener('mouseenter', function (e) {
        visible = true;
        previewImg.src = row.getAttribute('data-logo') || '';
        previewImg.alt = row.getAttribute('data-name') || '';
        previewCard.style.background = row.getAttribute('data-color') || '#fff';
        if (cx === 0 && cy === 0) { cx = e.clientX; cy = e.clientY; }
        preview.classList.add('is-visible');
        if (!raf) raf = requestAnimationFrame(step);
      });
    });
    list.addEventListener('mouseleave', function () {
      visible = false;
      preview.classList.remove('is-visible');
    });
  }

  // Scroll reveals
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.p5-reveal, .p5-mask-reveal'));
  function revealCheck() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach(function (el) {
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
    reveals.forEach(function (el) { io.observe(el); });
    window.addEventListener('scroll', revealCheck, { passive: true });
    revealCheck();
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  // i18n
  var data = window.TREBOL_DATA || {};
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.p5-lang__btn'));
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
  var form = document.getElementById('p5-form');
  var status = document.getElementById('p5-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = data[currentLang] || {};
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      status.className = 'p5-status';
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
