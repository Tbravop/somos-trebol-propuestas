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
  var burger = document.querySelector('.js-burger');
  var mobile = document.querySelector('.js-mobile');
  if (burger && mobile) {
    var setOpen = function (open) {
      mobile.classList.toggle('is-open', open);
      mobile.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', function () { setOpen(!mobile.classList.contains('is-open')); });
    mobile.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  }
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.js-reveal'));
  function revealCheck() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach(function (el) {
      if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < vh + 50) el.classList.add('is-in');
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
  var data = window.TREBOL_DATA || {};
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));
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
  var form = document.querySelector('.js-form');
  var status = document.querySelector('.js-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = data[currentLang] || {};
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      status.className = 'js-status form-status';
      if (!name || !email || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add('is-error'); status.textContent = dict.form_error || 'Completa todos los campos.'; return;
      }
      status.classList.add('is-success'); status.textContent = dict.form_success || 'Mensaje enviado (modo local).';
      form.reset();
    });
  }
  var btns=document.querySelectorAll('[data-x22]'), slides=document.querySelectorAll('[data-xs]');
   btns.forEach(function(b){ b.addEventListener('click', function(){
     var i=parseInt(b.getAttribute('data-x22'),10)||0;
     btns.forEach(function(x,idx){ x.classList.toggle('is-active',idx===i); });
     slides.forEach(function(x,idx){ x.classList.toggle('is-active',idx===i); });
   }); });
   var hero=document.getElementById('inicio'), lens=document.getElementById('x22-lens');
   if(hero && lens && !reduced){ hero.addEventListener('pointermove', function(e){
     var r=hero.getBoundingClientRect(); lens.style.left=(e.clientX-r.left)+'px'; lens.style.top=(e.clientY-r.top)+'px';
   }, {passive:true}); }
})();