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

  var burger = document.getElementById('p7-burger');
  var mobile = document.getElementById('p7-mobile');
  if (burger && mobile) {
    var toggle = function (open) {
      mobile.classList.toggle('is-open', open);
      mobile.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', function () { toggle(!mobile.classList.contains('is-open')); });
    mobile.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
  }

  // Orbital prism hero
  var hero = document.getElementById('inicio');
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-orb]'));
  var copies = Array.prototype.slice.call(document.querySelectorAll('[data-cp]'));
  function setOrb(idx) {
    if (hero) hero.setAttribute('data-focus', String(idx));
    nodes.forEach(function (n, i) {
      var act = i === idx;
      n.classList.toggle('is-active', act);
      n.setAttribute('aria-pressed', String(act));
    });
    copies.forEach(function (c, i) { c.classList.toggle('is-active', i === idx); });
  }
  nodes.forEach(function (n) {
    n.addEventListener('click', function () { setOrb(parseInt(n.getAttribute('data-orb'), 10) || 0); });
  });

  // Horizontal rail controls
  var rail = document.getElementById('p7-rail');
  var prevBtn = document.getElementById('p7-prev');
  var nextBtn = document.getElementById('p7-next');
  if (rail && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', function () { rail.scrollBy({ left: -360, behavior: 'smooth' }); });
    nextBtn.addEventListener('click', function () { rail.scrollBy({ left: 360, behavior: 'smooth' }); });
  }

  // Pillars interactive split
  var ptabs = Array.prototype.slice.call(document.querySelectorAll('[data-pt]'));
  var pstages = Array.prototype.slice.call(document.querySelectorAll('[data-ps]'));
  ptabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var idx = parseInt(t.getAttribute('data-pt'), 10) || 0;
      ptabs.forEach(function (b, i) {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      pstages.forEach(function (s, i) { s.classList.toggle('is-active', i === idx); });
    });
  });

  // Reliable scroll reveals
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.p7-reveal'));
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
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.p7-lang__btn'));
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
  var form = document.getElementById('p7-form');
  var status = document.getElementById('p7-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = data[currentLang] || {};
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      status.className = 'p7-status';
      if (!name || !email || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add('is-error'); status.textContent = dict.form_error || 'Completa todos los campos.'; return;
      }
      status.classList.add('is-success'); status.textContent = dict.form_success || 'Mensaje enviado (modo local).';
      form.reset();
    });
  }
})();
