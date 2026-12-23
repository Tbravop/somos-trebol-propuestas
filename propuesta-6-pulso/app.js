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

  var burger = document.getElementById('p6-burger');
  var mobile = document.getElementById('p6-mobile');
  if (burger && mobile) {
    var toggle = function (open) {
      mobile.classList.toggle('is-open', open);
      mobile.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', function () { toggle(!mobile.classList.contains('is-open')); });
    mobile.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
  }

  // 3D Card Deck
  var cards = Array.prototype.slice.call(document.querySelectorAll('.p6-deck__card'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-cp]'));
  var active = 0;

  function setDeck(idx) {
    active = (idx + cards.length) % cards.length;
    cards.forEach(function (card, i) {
      var pos = (i - active + cards.length) % cards.length;
      card.setAttribute('data-pos', String(pos));
    });
    panels.forEach(function (p, i) { p.classList.toggle('is-active', i === active); });
  }
  cards.forEach(function (c, i) {
    c.addEventListener('click', function () { setDeck(i === active ? active + 1 : i); });
  });
  document.querySelectorAll('#p6-next, [data-next-deck]').forEach(function (b) {
    b.addEventListener('click', function () { setDeck(active + 1); });
  });

  // Scroll reveals
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.p6-reveal, .p6-mask-reveal'));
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
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.p6-lang__btn'));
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
      var act = b.getAttribute('data-lang') === currentLang;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-pressed', String(act));
    });
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); }); });

  // Form
  var form = document.getElementById('p6-form');
  var status = document.getElementById('p6-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = data[currentLang] || {};
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      status.className = 'p6-status';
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
