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
  var colors=['#5FE06F','#FFB59E','#CFBDFF'], ci=0;
   var btns=document.querySelectorAll('[data-x21]'), slides=document.querySelectorAll('[data-xs]');
   btns.forEach(function(b){ b.addEventListener('click', function(){
     ci=parseInt(b.getAttribute('data-x21'),10)||0;
     btns.forEach(function(x,i){ x.classList.toggle('is-active',i===ci); });
     slides.forEach(function(x,i){ x.classList.toggle('is-active',i===ci); });
   }); });
   var cv=document.getElementById('x21-cv');
   if(cv && cv.getContext){
     var ctx=cv.getContext('2d'), w=0, h=0, pts=[], mx=-999, my=-999;
     function sz(){ var r=cv.getBoundingClientRect(); w=r.width; h=r.height; cv.width=w; cv.height=h;
       pts=[]; for(var i=0;i<62;i++) pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6}); }
     sz(); window.addEventListener('resize', sz);
     cv.parentElement.addEventListener('pointermove', function(e){ var r=cv.getBoundingClientRect(); mx=e.clientX-r.left; my=e.clientY-r.top; }, {passive:true});
     cv.parentElement.addEventListener('pointerleave', function(){ mx=-999; my=-999; });
     function loop(){
       ctx.clearRect(0,0,w,h); var col=colors[ci];
       for(var i=0;i<pts.length;i++){
         var p=pts[i]; if(!reduced){ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>w) p.vx*=-1; if(p.y<0||p.y>h) p.vy*=-1; }
         var md=Math.hypot(p.x-mx,p.y-my);
         if(md<190){ ctx.strokeStyle=col; ctx.globalAlpha=(1-md/190)*.6; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(mx,my); ctx.stroke(); }
         for(var j=i+1;j<pts.length;j++){
           var q=pts[j], d=Math.hypot(p.x-q.x,p.y-q.y);
           if(d<130){ ctx.strokeStyle=col; ctx.globalAlpha=(1-d/130)*.24; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke(); }
         }
         ctx.globalAlpha=.8; ctx.fillStyle=col; ctx.beginPath(); ctx.arc(p.x,p.y,2.2,0,Math.PI*2); ctx.fill();
       }
       ctx.globalAlpha=1; if(!reduced) requestAnimationFrame(loop);
     }
     loop();
   }
})();