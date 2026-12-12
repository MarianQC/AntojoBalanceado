/* Antojo Balanceado · efectos visuales: carrusel, animaciones al hacer scroll, header, carrito animado. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-fx');

  /* ---------- Header: sombra y tamaño compacto al hacer scroll ---------- */
  const header = $('.site-header');
  const toTop = $('.to-top');
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 10);
    toTop?.classList.toggle('show', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ---------- Carrusel de inicio ---------- */
  $$('.hero-carousel').forEach((carousel) => {
    const slides = $$('.hc-slide', carousel);
    const dots = $$('.hc-dot', carousel);
    const DELAY = 6000;
    let index = 0, timer = null, paused = false;

    const show = (n) => {
      index = (n + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const active = i === index;
        s.classList.toggle('is-active', active);
        s.toggleAttribute('inert', !active);
        s.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((d, i) => {
        d.classList.toggle('is-active', i === index);
        d.setAttribute('aria-current', i === index ? 'true' : 'false');
        // reinicia la barra de progreso
        const bar = d.firstElementChild; if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
      });
      carousel.style.setProperty('--tint', slides[index].style.getPropertyValue('--tint'));
    };
    const start = () => { stop(); if (!reduce && !paused) timer = setInterval(() => show(index + 1), DELAY); };
    const stop = () => { clearInterval(timer); timer = null; };

    $('.hc-next', carousel).addEventListener('click', () => { show(index + 1); start(); });
    $('.hc-prev', carousel).addEventListener('click', () => { show(index - 1); start(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { show(i); start(); }));
    carousel.addEventListener('mouseenter', () => { paused = true; carousel.classList.add('paused'); stop(); });
    carousel.addEventListener('mouseleave', () => { paused = false; carousel.classList.remove('paused'); start(); });
    carousel.addEventListener('focusin', () => { paused = true; carousel.classList.add('paused'); stop(); });
    carousel.addEventListener('focusout', () => { paused = false; carousel.classList.remove('paused'); start(); });
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { show(index + 1); start(); }
      if (e.key === 'ArrowLeft') { show(index - 1); start(); }
    });
    // gesto de deslizar en celulares
    let x0 = null;
    carousel.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) { show(index + (dx < 0 ? 1 : -1)); start(); }
      x0 = null;
    });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    if (reduce) carousel.classList.add('no-progress');
    show(0); start();
  });

  /* Botones del carrusel de Nutrición: filtran la tabla y bajan hasta ella */
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-nutri-go]');
    if (!go) return;
    document.querySelector(`.nutrition-filters [data-nutri="${go.dataset.nutriGo}"]`)?.click();
    document.querySelector('#filtros')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  /* ---------- Aparición al hacer scroll ---------- */
  const groups = [
    '.page-hero', '.section-head', '.panel', '.feature', '.product-card', '.blog-card', '.how-step',
    '.stat', '.combo-part', '.combo-summary', 'details', '.chip-cat', '.local-figure', '.article-content section',
    '.table-wrap', '.map-card', '.moment', '.footer-grid > section', '.about-split > div'
  ];
  const targets = $$(groups.join(','));
  if (!reduce && 'IntersectionObserver' in window) {
    // escalonar elementos hermanos
    targets.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => targets.includes(c));
      const i = sibs.indexOf(el);
      el.style.setProperty('--d', `${Math.min(i, 8) * 80}ms`);
      el.classList.add('reveal');
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((el) => io.observe(el));
  }

  /* ---------- Contadores animados ---------- */
  const counters = $$('[data-count]');
  const runCount = (el) => {
    const end = Number(el.dataset.count) || 0;
    if (reduce) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1300;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (counters.length) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { runCount(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  /* ---------- Carrito: el producto "vuela" al carrito y el contador rebota ---------- */
  const cartLink = $('.cart-link');
  const countEl = $('#cart-count');
  const bump = () => {
    if (!cartLink) return;
    cartLink.classList.remove('bump'); void cartLink.offsetWidth; cartLink.classList.add('bump');
  };
  if (countEl) new MutationObserver(bump).observe(countEl, { childList: true, characterData: true, subtree: true });

  const flyFrom = (srcImg) => {
    if (reduce || !srcImg || !cartLink) return;
    const a = srcImg.getBoundingClientRect(), b = cartLink.getBoundingClientRect();
    if (!a.width) return;
    const clone = srcImg.cloneNode();
    clone.className = 'fly-img';
    clone.removeAttribute('loading');
    Object.assign(clone.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    document.body.appendChild(clone);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = clone.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1, borderRadius: '16px' },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 80}px) scale(.45)`, opacity: .95, borderRadius: '50%', offset: .55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.08)`, opacity: .4, borderRadius: '50%' }
    ], { duration: 800, easing: 'cubic-bezier(.55,.06,.35,1)' });
    anim.onfinish = () => clone.remove();
  };
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (btn) { flyFrom(btn.closest('.product-card')?.querySelector('img')); return; }
    if (e.target.closest('#add-combo')) flyFrom($('.combo-part img') || null);
  });
  $('#product-custom-form')?.addEventListener('submit', () => flyFrom($('.product-detail-layout .photo-panel img')));

  /* ---------- Efecto "ripple" en botones ---------- */
  if (!reduce) document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.btn, button:not(.hc-dot):not(.nav-toggle)');
    if (!b) return;
    const r = b.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'ripple';
    const size = Math.max(r.width, r.height) * 2;
    Object.assign(s.style, { width: `${size}px`, height: `${size}px`, left: `${e.clientX - r.left - size / 2}px`, top: `${e.clientY - r.top - size / 2}px` });
    b.appendChild(s);
    setTimeout(() => s.remove(), 600);
  });

  /* ---------- Tarjetas de producto con ligera inclinación 3D (solo escritorio) ---------- */
  if (!reduce && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.product-card');
      $$('.product-card.tilt').forEach((c) => { if (c !== card) { c.classList.remove('tilt'); c.style.transform = ''; } });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('tilt');
      card.style.transform = `perspective(800px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-6px)`;
    });
  }
})();
