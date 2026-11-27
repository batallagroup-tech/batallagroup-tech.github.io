/* ==========================================================================
   BATALLA GROUP — SITE CONTROLLER & MOTION ENGINE (2026)
   Theme, Scroll Progress, Staggered Construction Reveals, 3D Tilt & Modals
   ========================================================================== */
(function () {
  'use strict';

  const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyHg-tF6y-hoLYZjLl_jTDqDFwQJiyf0bCljO-JLKDrP64NFwQ4G6-is8Fe4Jyk7VhOUA/exec';
  const CF_ANALYTICS_TOKEN = '';

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const SITE_SEARCH_INDEX = [
    { title: 'Inicio — Batalla Group', cat: 'Empresa', url: '/', keywords: 'batalla group inicio corporativo' },
    { title: 'Sobre la Empresa y Dirección', cat: 'Empresa', url: '/empresa/', keywords: 'empresa vision ramses batalla franco @ramses_batalla ramses_batalla tiktok creador contenido identidad valores' },
    { title: 'Catálogo de Aplicaciones', cat: 'Aplicaciones', url: '/apps/', keywords: 'apps catalogo aplicaciones productos' },
    { title: 'MotoFicha', cat: 'Movilidad', url: '/motoficha/', keywords: 'motoficha moto motocicleta mantenimiento aceite gasolina ficha tecnica garaje pruebas' },
    { title: 'Simulador de Servicio para Moto', cat: 'MotoFicha', url: '/motoficha/#calc-moto', keywords: 'calculadora mantenimiento moto cambio aceite cadena gasolina' },
    { title: 'VoR — Verdad o Reto', cat: 'Entretenimiento', url: '/apps/#vor', keywords: 'vor verdad o reto juego fiesta amigos google play' },
    { title: 'Ya Voy', cat: 'Logística', url: '/apps/#yavoy', keywords: 'ya voy entregas domicilio repartidor negocios restaurantes proximamente' },
    { title: 'IDScan: Escáner de Tarjetas', cat: 'Productividad', url: '/apps/#idscan', keywords: 'idscan escaner identificaciones tarjetas credenciales proximamente' },
    { title: 'Myco', cat: 'Comunicación', url: '/apps/#myco', keywords: 'myco mensajeria chat privado proximamente' },
    { title: 'Contacto y Alianzas', cat: 'Contacto', url: '/contacto/', keywords: 'contacto correo alianzas soporte prensa' },
    { title: 'Centro de Soporte y Novedades', cat: 'Soporte', url: '/soporte/', keywords: 'soporte ayuda faq preguntas frecuentes fallo error reporte novedades changelog' },
    { title: 'Sala de Prensa y Media Kit', cat: 'Prensa', url: '/prensa/', keywords: 'prensa media kit logotipo bg paleta colores biografia fundador ramses' },
    { title: 'Política de Privacidad General', cat: 'Legal', url: '/privacidad/', keywords: 'privacidad datos personales' },
    { title: 'Política de Privacidad — MotoFicha', cat: 'Legal', url: '/privacidad/motoficha/', keywords: 'motoficha privacidad respaldo' },
    { title: 'Política de Privacidad — IDScan', cat: 'Legal', url: '/privacidad/idscan/', keywords: 'idscan privacidad' },
    { title: 'Política de Privacidad — Myco', cat: 'Legal', url: '/privacidad/myco/', keywords: 'myco privacidad' },
    { title: 'Términos y Condiciones', cat: 'Legal', url: '/terminos/', keywords: 'terminos condiciones uso' }
  ];

  function normalizeText(str) {
    return (str || '')
      .toString()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = resolved;
    try { localStorage.setItem('bg_theme', resolved); } catch (e) {}
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-label', resolved === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
      btn.innerHTML = resolved === 'light'
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    });
  }

  function initTheme() {
    let saved = 'dark';
    try { saved = localStorage.getItem('bg_theme') || 'dark'; } catch (e) {}
    applyTheme(saved);
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-theme-toggle]')) {
        applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
      }
    });
  }

  function showToast(msg, type) {
    let container = document.getElementById('bg-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'bg-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast' + (type ? ' toast-' + type : '');
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function initAnalytics() {
    if (!CF_ANALYTICS_TOKEN) return;
    const s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_ANALYTICS_TOKEN }));
    document.head.appendChild(s);
  }

  async function submitForm(tipo, payload) {
    const data = Object.assign({ tipo: tipo || 'general', origen: window.location.pathname }, payload || {});
    if (data._hp) return { ok: true, skipped: true };
    if (typeof data.email === 'string') {
      data.email = data.email.trim();
      if (!data.email || !data.email.includes('@')) return { ok: false };
    }
    if (!WEB_APP_URL) return { ok: false, unconfigured: true };
    try {
      const res = await fetch(WEB_APP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data)
      });
      if (!res.ok) return { ok: false };
      try {
        const json = await res.json();
        return { ok: json && json.ok !== false };
      } catch (e) {
        return { ok: true };
      }
    } catch (err) {
      return { ok: false };
    }
  }

  async function submitLead(payload) {
    const email = (payload && payload.email ? payload.email : '').trim();
    const servicio = (payload && payload.servicio ? payload.servicio : 'General').trim();
    const _hp = payload && payload._hp ? payload._hp : '';
    return submitForm('acceso', { email, servicio, _hp });
  }

  function initNewsletterForms() {
    document.querySelectorAll('form[data-newsletter-form]').forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const emailEl = form.querySelector('input[type="email"]');
        const hpEl = form.querySelector('.hp-field');
        const btn = form.querySelector('button[type="submit"]');
        const fb = form.querySelector('.newsletter-feedback');
        const email = emailEl ? emailEl.value.trim() : '';
        const _hp = hpEl ? hpEl.value : '';
        if (!email) return;

        if (btn) { btn.disabled = true; btn.textContent = 'Suscribiendo...'; }
        const res = await submitForm('boletin', { email, _hp });
        if (btn) { btn.disabled = false; btn.textContent = 'Suscribirme'; }

        if (fb) fb.style.display = 'block';
        if (res.ok) {
          if (fb) fb.innerHTML = `<span style="color:var(--emerald);"><strong>Suscripción confirmada</strong> para ${email.replace(/</g, '&lt;')}.</span>`;
          showToast('Suscripción confirmada', 'success');
          form.reset();
        } else {
          const mailHref = `mailto:batallagroup@gmail.com?subject=${encodeURIComponent('Suscripción Boletín Batalla Group')}&body=${encodeURIComponent('Deseo recibir novedades en: ' + email)}`;
          if (fb) fb.innerHTML = `<span style="color:var(--moto);">Envía tu suscripción directa a <a href="${mailHref}" style="text-decoration:underline;">batallagroup@gmail.com →</a></span>`;
        }
      });
    });
  }

  function normPath(p) {
    let s = (p || '/').split('#')[0].split('?')[0].replace(/index\.html$/, '');
    if (!s.startsWith('/')) s = '/' + s;
    if (!s.endsWith('/')) s += '/';
    return s;
  }

  function initNavigation() {
    const curPath = normPath(window.location.pathname);
    document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach(a => {
      const href = normPath(a.getAttribute('href'));
      a.classList.toggle('active', href === curPath);
    });

    const toggle = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });
      drawer.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          drawer.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }
  }

  function ensureSearchModal() {
    if (document.getElementById('bg-search-backdrop')) return;
    document.body.insertAdjacentHTML('beforeend', `
      <div class="modal-backdrop search-backdrop" id="bg-search-backdrop" role="dialog" aria-modal="true" aria-label="Buscar en Batalla Group">
        <div class="search-palette">
          <div class="search-palette-head">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--text-muted);flex-shrink:0"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" id="bg-search-input" placeholder="Buscar aplicaciones, empresa o contacto..." autocomplete="off" />
            <button type="button" id="bg-search-close" class="badge" style="cursor:pointer;">ESC</button>
          </div>
          <div class="search-results" id="bg-search-results"></div>
        </div>
      </div>`);

    const backdrop = document.getElementById('bg-search-backdrop');
    const input = document.getElementById('bg-search-input');
    const resultsEl = document.getElementById('bg-search-results');
    const closeBtn = document.getElementById('bg-search-close');
    let selectedIdx = 0;

    function renderResults(query) {
      const q = normalizeText(query.trim().replace(/^@+/, ''));
      const matches = q
        ? SITE_SEARCH_INDEX.filter(item => normalizeText(item.title + ' ' + item.cat + ' ' + item.keywords).includes(q))
        : SITE_SEARCH_INDEX.slice(0, 10);

      selectedIdx = 0;
      if (!matches.length) {
        resultsEl.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:.9rem;">Sin resultados para "<strong>${query.replace(/</g, '&lt;')}</strong>".</div>`;
        return;
      }
      resultsEl.innerHTML = matches.map((item, idx) => `
        <a href="${item.url}" class="search-result-item ${idx === 0 ? 'selected' : ''}" data-idx="${idx}">
          <div>
            <div class="search-result-title">${item.title}</div>
            <div class="search-result-desc">${item.url}</div>
          </div>
          <span class="badge">${item.cat}</span>
        </a>`).join('');
    }

    window.openGlobalSearch = function (prefill) {
      backdrop.classList.add('open');
      if (typeof prefill === 'string') input.value = prefill;
      renderResults(input.value);
      setTimeout(() => input.focus(), 40);
    };

    function closeSearch() { backdrop.classList.remove('open'); }
    input.addEventListener('input', () => renderResults(input.value));
    closeBtn.addEventListener('click', closeSearch);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeSearch(); });
    resultsEl.addEventListener('click', (e) => { if (e.target.closest('a.search-result-item')) closeSearch(); });

    input.addEventListener('keydown', (e) => {
      const items = resultsEl.querySelectorAll('.search-result-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle('selected', i === selectedIdx));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('selected', i === selectedIdx));
      } else if (e.key === 'Enter' && items[selectedIdx]) {
        e.preventDefault();
        window.location.href = items[selectedIdx].getAttribute('href');
        closeSearch();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('open')) closeSearch();
        else window.openGlobalSearch();
      } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        closeSearch();
      }
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-search]')) {
        e.preventDefault();
        window.openGlobalSearch();
      }
    });

    const initialQ = new URLSearchParams(window.location.search).get('q');
    if (initialQ) window.openGlobalSearch(initialQ);
  }

  function ensureNotifyModal() {
    if (document.getElementById('bg-notify-modal')) return;
    document.body.insertAdjacentHTML('beforeend', `
      <div class="modal-backdrop" id="bg-notify-modal" role="dialog" aria-modal="true" aria-labelledby="bg-notify-heading">
        <div class="modal-card">
          <button type="button" class="modal-close" id="bg-notify-close" aria-label="Cerrar">&times;</button>
          <span class="badge" style="margin-bottom:12px;">Acceso y Novedades</span>
          <h3 id="bg-notify-heading" style="font-size:1.35rem;margin-bottom:8px;">Recibir aviso de <span id="bg-notify-target">Batalla Group</span></h3>
          <p style="font-size:.9rem;color:var(--text-secondary);margin-bottom:20px;">Déjanos tu correo para recibir disponibilidad, actualizaciones y acceso anticipado.</p>
          <form id="bg-notify-form" style="display:flex;flex-direction:column;gap:14px;">
            <input type="text" id="bg-notify-hp" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <input type="hidden" id="bg-notify-service" value="General" />
            <div class="field">
              <label class="label" for="bg-notify-email">Correo electrónico</label>
              <input class="input" type="email" id="bg-notify-email" placeholder="nombre@correo.com" required />
            </div>
            <button type="submit" class="btn btn-primary" id="bg-notify-submit" style="width:100%;">Registrarme ahora</button>
          </form>
          <p id="bg-notify-feedback" style="font-size:.86rem;margin-top:14px;display:none;"></p>
        </div>
      </div>`);

    const modal = document.getElementById('bg-notify-modal');
    const closeBtn = document.getElementById('bg-notify-close');
    const form = document.getElementById('bg-notify-form');
    const feedback = document.getElementById('bg-notify-feedback');

    window.openNotifyModal = function (serviceName) {
      document.getElementById('bg-notify-target').textContent = serviceName || 'Batalla Group';
      document.getElementById('bg-notify-service').value = serviceName || 'General';
      feedback.style.display = 'none';
      modal.classList.add('open');
      setTimeout(() => document.getElementById('bg-notify-email').focus(), 40);
    };

    function closeNotify() { modal.classList.remove('open'); }
    closeBtn.addEventListener('click', closeNotify);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeNotify(); });
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-notify]');
      if (trigger) {
        e.preventDefault();
        window.openNotifyModal(trigger.getAttribute('data-notify'));
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('bg-notify-email').value.trim();
      const servicio = document.getElementById('bg-notify-service').value;
      const _hp = (document.getElementById('bg-notify-hp') || {}).value || '';
      const btn = document.getElementById('bg-notify-submit');
      btn.disabled = true; btn.textContent = 'Registrando...';
      const res = await submitLead({ email, servicio, _hp });
      btn.disabled = false; btn.textContent = 'Registrarme ahora';
      feedback.style.display = 'block';
      if (res.ok) {
        feedback.style.color = 'var(--emerald)';
        feedback.textContent = `Registro confirmado para ${email}.`;
        showToast('Registro guardado', 'success');
        form.reset();
        setTimeout(closeNotify, 1800);
      } else {
        feedback.style.color = 'var(--moto)';
        feedback.innerHTML = `Escríbenos directamente a <a href="mailto:batallagroup@gmail.com" style="text-decoration:underline;">batallagroup@gmail.com</a>.`;
      }
    });
  }

  function initMotion() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.id = 'bg-scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);

    const heroEmblem = document.querySelector('.hero-emblem');
    const heroCentered = document.querySelector('.hero-centered');
    const stageEl = document.getElementById('showcase-stage') || document.querySelector('.showcase-stage');
    const studioGlow = document.querySelector('.studio-glow');
    const revealEls = document.querySelectorAll('.reveal, [data-reveal]');
    let io = null;
    let ticking = false;

    function updateScrollEffects() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;

      if (!prefersReducedMotion && window.innerWidth >= 821) {
        if (heroEmblem) {
          const y = Math.min(260, window.scrollY);
          heroEmblem.style.translate = `0px ${(y * 0.1).toFixed(1)}px`;
        }
        if (heroCentered) {
          const heroSpan = Math.max(260, Math.min(540, window.innerHeight * 0.72));
          const heroP = Math.min(1, Math.max(0, window.scrollY / heroSpan));
          heroCentered.style.setProperty('--hero-p', heroP.toFixed(3));
        }
        if (stageEl) {
          const sr = stageEl.getBoundingClientRect();
          const startTop = window.innerHeight * 0.98;
          const endTop = window.innerHeight * 0.34;
          const stageP = Math.min(1, Math.max(0, (startTop - sr.top) / Math.max(1, startTop - endTop)));
          stageEl.style.setProperty('--stage-p', stageP.toFixed(3));
        }
      } else if (stageEl) {
        stageEl.style.setProperty('--stage-p', '1');
      }

      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 24) {
        revealEls.forEach(el => {
          if (!el.classList.contains('visible')) {
            el.classList.add('visible');
            if (io) io.unobserve(el);
          }
        });
      }
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    }, { passive: true });
    updateScrollEffects();

    document.querySelectorAll('[data-stagger]').forEach(group => {
      group.querySelectorAll('.reveal, [data-reveal]').forEach((child, idx) => {
        child.style.setProperty('--reveal-delay', `${Math.min(idx * 120, 480)}ms`);
      });
    });

    if (revealEls.length) {
      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('visible'));
      } else {
        io = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });
        revealEls.forEach(el => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.55) el.classList.add('visible');
          else io.observe(el);
        });
      }
    }

    if (hasFinePointer && !prefersReducedMotion) {
      document.addEventListener('pointermove', (e) => {
        if (studioGlow) {
          const gx = ((e.clientX / Math.max(1, window.innerWidth)) * 100).toFixed(1);
          const gy = ((e.clientY / Math.max(1, window.innerHeight)) * 55).toFixed(1);
          studioGlow.style.setProperty('--gx', gx + '%');
          studioGlow.style.setProperty('--gy', gy + '%');
        }
        const card = e.target.closest('.card');
        if (card) {
          const cr = card.getBoundingClientRect();
          card.style.setProperty('--mx', (e.clientX - cr.left) + 'px');
          card.style.setProperty('--my', (e.clientY - cr.top) + 'px');
        }
      }, { passive: true });

      document.querySelectorAll('.tilt-target').forEach(el => {
        el.addEventListener('pointermove', (e) => {
          const rect = el.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          el.style.transform = `perspective(900px) rotateX(${(-py * 10).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
      });
    }
  }

  window.BatallaSite = {
    submitForm,
    submitLead,
    showToast,
    normalizeText,
    openNotifyModal: (s) => window.openNotifyModal && window.openNotifyModal(s),
    openGlobalSearch: (q) => window.openGlobalSearch && window.openGlobalSearch(q)
  };

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    ensureSearchModal();
    ensureNotifyModal();
    initNewsletterForms();
    initMotion();
    initAnalytics();
  });
})();
