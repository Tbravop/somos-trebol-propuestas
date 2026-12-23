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

  var burger = document.getElementById('p8-burger');
  var mobile = document.getElementById('p8-mobile');
  if (burger && mobile) {
    var toggle = function (open) {
      mobile.classList.toggle('is-open', open);
      mobile.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', function () { toggle(!mobile.classList.contains('is-open')); });
    mobile.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
  }

  // Diagonal Hero switcher
  var diag = document.getElementById('p8-diag');
  var swBtns = Array.prototype.slice.call(document.querySelectorAll('[data-sw]'));
  var hCopies = Array.prototype.slice.call(document.querySelectorAll('[data-hc]'));
  var gCards = Array.prototype.slice.call(document.querySelectorAll('[data-gc]'));
  swBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var idx = parseInt(b.getAttribute('data-sw'), 10) || 0;
      if (diag) diag.setAttribute('data-d', String(idx));
      swBtns.forEach(function (x, i) { x.classList.toggle('is-active', i === idx); x.setAttribute('aria-selected', String(i === idx)); });
      hCopies.forEach(function (x, i) { x.classList.toggle('is-active', i === idx); });
      gCards.forEach(function (x, i) { x.classList.toggle('is-active', i === idx); });
    });
  });

  // Expanding book accordion
  var books = Array.prototype.slice.call(document.querySelectorAll('.p8-book'));
  books.forEach(function (bk, idx) {
    var open = function () { books.forEach(function (b, i) { b.classList.toggle('is-open', i === idx); }); };
    bk.addEventListener('mouseenter', open);
    bk.addEventListener('click', open);
    bk.addEventListener('focus', open);
  });

  // Reliable reveals
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.p8-reveal'));
  function revealCheck() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach(function (el) {
      if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < vh + 40) el.classList.add('is-in');
    });
  }
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: '0px 0px -20px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    window.addEventListener('scroll', revealCheck, { passive: true });
    revealCheck();
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  // i18n
  var data = window.TREBOL_DATA || {};
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.p8-lang__btn'));
  var currentLang = 'es';
  function applyLang(lang) {
    currentLang = data[lang] ? lang : 'es';
    var dict = data[currentLang];
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'); if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-placeholder'); if (dict[k]) el.setAttribute('placeholder', dict[k]);
    });
    langBtns.forEach(function (b) {
      var act = b.getAttribute('data-lang') === currentLang;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-pressed', String(act));
    });
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); }); });

  // Form
  var form = document.getElementById('p8-form');
  var status = document.getElementById('p8-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = data[currentLang] || {};
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      status.className = 'p8-status';
      if (!name || !email || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add('is-error'); status.textContent = dict.form_error || 'Completa todos los campos.'; return;
      }
      status.classList.add('is-success'); status.textContent = dict.form_success || 'Mensaje enviado (modo local).';
      form.reset();
    });
  }
})();
