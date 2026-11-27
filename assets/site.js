/* ==========================================================================
   BATALLA GROUP — SHARED SITE CONTROLLER (2026)
   Theme, Mobile Drawer, Command Palette Search, Supabase Lead Connector
   ========================================================================== */
(function () {
  'use strict';

  const SUPABASE_URL = 'https://hgdpamqzaywhcmayqnlh.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhnZHBhbXF6YXl3aGNtYXlxbmxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYyMjA5MTksImV4cCI6MjEwMTc5NjkxOX0.crxcC1EIjBQlCTHAXhdH4T-CWHpi8nXjfB4O3rBOa58';

  const SITE_SEARCH_INDEX = [
    { title: 'Inicio — Batalla Group', cat: 'Empresa', url: 'index.html', keywords: 'batalla group inicio corporativo software puebla mexico' },
    { title: 'Sobre la Empresa y Arquitectura Técnica', cat: 'Empresa', url: 'empresa.html', keywords: 'empresa historia ramses batalla franco kotlin compose aes256 supabase arquitectura' },
    { title: 'Portafolio de Aplicaciones y Hoja de Ruta', cat: 'Apps', url: 'apps.html', keywords: 'catalogo aplicaciones android roadmap ecosistema' },
    { title: 'MotoFicha — App de Mantenimiento y Ficha Técnica', cat: 'App Estrella', url: 'motoficha.html', keywords: 'motoficha moto motocicleta mantenimiento aceite gasolina bujia italika honda yamaha garaje' },
    { title: 'Calculadora de Mantenimiento de Moto', cat: 'MotoFicha', url: 'motoficha.html#calc-moto', keywords: 'calculadora servicio moto cambio aceite cadena gasolina' },
    { title: 'VoR — Verdad o Reto', cat: 'App Android', url: 'apps.html#vor', keywords: 'vor verdad o reto juego fiesta android google play' },
    { title: 'Ya Voy — Plataforma de Delivery Local', cat: 'App Android', url: 'apps.html#yavoy', keywords: 'ya voy entregas delivery repartidor restaurantes comercios puebla' },
    { title: 'IDScan — Escáner de Tarjetas en Dispositivo', cat: 'App Android', url: 'apps.html#idscan', keywords: 'idscan escaner identificaciones credenciales privacidad local' },
    { title: 'Myco — Mensajería Privada E2EE', cat: 'App Android', url: 'apps.html#myco', keywords: 'myco mensajeria chat privado mesh ble nostr cifrado e2ee' },
    { title: 'Contacto, Alianzas y Soporte', cat: 'Contacto', url: 'contacto.html', keywords: 'contacto correo batallagroup alianzas proyecto soporte prensa' },
    { title: 'Política de Privacidad General', cat: 'Legal', url: 'privacidad.html', keywords: 'privacidad datos personales arco lfpdppp' },
    { title: 'Política de Privacidad — MotoFicha', cat: 'Legal', url: 'motoficha-privacidad.html', keywords: 'motoficha privacidad drive respaldo datos' },
    { title: 'Política de Privacidad — IDScan', cat: 'Legal', url: 'escanear-ine-privacidad.html', keywords: 'idscan ine privacidad' },
    { title: 'Política de Privacidad — Myco', cat: 'Legal', url: 'myco-privacidad.html', keywords: 'myco privacidad mesh nostr' },
    { title: 'Términos y Condiciones de Uso', cat: 'Legal', url: 'terminos.html', keywords: 'terminos condiciones uso legal' }
  ];

  function normalizeText(str) {
    return (str || '')
      .toString()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  // ── 1. THEME MANAGER ──────────────────────────────────────────────────────
  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = resolved;
    try { localStorage.setItem('bg_theme', resolved); } catch (e) {}
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-label', resolved === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
      btn.innerHTML = resolved === 'light'
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    });
  }

  function initTheme() {
    let saved = 'dark';
    try { saved = localStorage.getItem('bg_theme') || 'dark'; } catch (e) {}
    applyTheme(saved);
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-theme-toggle]');
      if (!btn) return;
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
    });
  }

  // ── 2. TOASTS ─────────────────────────────────────────────────────────────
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

  // ── 3. SUPABASE LEAD CONNECTOR ────────────────────────────────────────────
  async function submitLead(payload) {
    const email = (payload && payload.email ? payload.email : '').trim();
    const servicio = (payload && payload.servicio ? payload.servicio : 'General').trim();
    if (!email || !email.includes('@')) {
      return { ok: false, error: 'Correo inválido' };
    }
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/notificaciones_lanzamientos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify([{ email, servicio }])
      });
      if (!res.ok) return { ok: false, status: res.status };
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  // ── 4. MOBILE DRAWER & ACTIVE NAV ─────────────────────────────────────────
  function initNavigation() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach(a => {
      const href = (a.getAttribute('href') || '').split('#')[0];
      if ((path === '' || path === 'index.html') && (href === 'index.html' || href === './')) {
        if (!a.getAttribute('href').includes('#')) a.classList.add('active');
      } else if (href && href === path) {
        a.classList.add('active');
      }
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

  // ── 5. COMMAND PALETTE / GLOBAL SEARCH (CTRL+K) ───────────────────────────
  function ensureSearchModal() {
    if (document.getElementById('bg-search-backdrop')) return;
    const html = `
      <div class="modal-backdrop search-backdrop" id="bg-search-backdrop" role="dialog" aria-modal="true" aria-label="Búsqueda en Batalla Group">
        <div class="search-palette">
          <div class="search-palette-head">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--text-muted);flex-shrink:0"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" id="bg-search-input" placeholder="Buscar apps, MotoFicha, empresa, contacto o privacidad..." autocomplete="off" />
            <button type="button" class="kbd-hint" id="bg-search-close" style="cursor:pointer;">ESC</button>
          </div>
          <div class="search-results" id="bg-search-results"></div>
        </div>
      </div>`;
    document.body.insertAdjacentHTML('beforeend', html);

    const backdrop = document.getElementById('bg-search-backdrop');
    const input = document.getElementById('bg-search-input');
    const resultsEl = document.getElementById('bg-search-results');
    const closeBtn = document.getElementById('bg-search-close');
    let selectedIdx = 0;

    function renderResults(query) {
      const q = normalizeText(query.trim());
      const matches = q
        ? SITE_SEARCH_INDEX.filter(item =>
            normalizeText(item.title + ' ' + item.cat + ' ' + item.keywords).includes(q)
          )
        : SITE_SEARCH_INDEX.slice(0, 10);

      selectedIdx = 0;
      if (!matches.length) {
        resultsEl.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:.9rem;">Sin resultados para "<strong>${query.replace(/</g, '&lt;')}</strong>". Prueba con <em>MotoFicha</em>, <em>Ya Voy</em>, <em>Empresa</em> o <em>Contacto</em>.</div>`;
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
      setTimeout(() => input.focus(), 30);
    };

    function closeSearch() {
      backdrop.classList.remove('open');
    }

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
        items[selectedIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('selected', i === selectedIdx));
        items[selectedIdx].scrollIntoView({ block: 'nearest' });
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
      const btn = e.target.closest('[data-open-search]');
      if (btn) {
        e.preventDefault();
        window.openGlobalSearch();
      }
    });

    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q');
    if (initialQ) window.openGlobalSearch(initialQ);
  }

  // ── 6. NOTIFY / EARLY ACCESS MODAL ────────────────────────────────────────
  function ensureNotifyModal() {
    if (document.getElementById('bg-notify-modal')) return;
    const html = `
      <div class="modal-backdrop" id="bg-notify-modal" role="dialog" aria-modal="true" aria-labelledby="bg-notify-heading">
        <div class="modal-card">
          <button type="button" class="modal-close" id="bg-notify-close" aria-label="Cerrar">&times;</button>
          <span class="badge" style="margin-bottom:12px;">Acceso y Novedades</span>
          <h3 id="bg-notify-heading" style="font-size:1.35rem;margin-bottom:8px;">Recibir aviso de <span id="bg-notify-target">Batalla Group</span></h3>
          <p style="font-size:.9rem;color:var(--text-secondary);margin-bottom:20px;">Déjanos tu correo para notificarte disponibilidad, actualizaciones y acceso anticipado.</p>
          <form id="bg-notify-form" style="display:flex;flex-direction:column;gap:14px;">
            <input type="hidden" id="bg-notify-service" value="General" />
            <div class="field">
              <label class="label" for="bg-notify-email">Correo electrónico</label>
              <input class="input" type="email" id="bg-notify-email" placeholder="nombre@correo.com" required />
            </div>
            <button type="submit" class="btn btn-primary" id="bg-notify-submit" style="width:100%;">Registrarme ahora</button>
          </form>
          <p id="bg-notify-feedback" style="font-size:.86rem;margin-top:14px;display:none;"></p>
        </div>
      </div>`;
    document.body.insertAdjacentHTML('beforeend', html);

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
      const btn = document.getElementById('bg-notify-submit');
      btn.disabled = true; btn.textContent = 'Registrando...';
      const res = await submitLead({ email, servicio });
      btn.disabled = false; btn.textContent = 'Registrarme ahora';
      feedback.style.display = 'block';
      if (res.ok) {
        feedback.style.color = 'var(--emerald)';
        feedback.textContent = `Registro confirmado para ${email}. Te avisaremos sobre ${servicio}.`;
        showToast('Registro guardado', 'success');
        form.reset();
        setTimeout(closeNotify, 2000);
      } else {
        feedback.style.color = 'var(--moto)';
        feedback.innerHTML = `Puedes solicitar información directo en <a href="mailto:batallagroup@gmail.com?subject=${encodeURIComponent('Información: ' + servicio)}" style="text-decoration:underline;">batallagroup@gmail.com</a>.`;
      }
    });
  }

  // ── 7. CURSOR SPOTLIGHT & SCROLL REVEAL ───────────────────────────────────
  function initEffects() {
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });

    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    els.forEach(el => io.observe(el));
  }

  window.BatallaSite = {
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
    initEffects();
  });
})();
