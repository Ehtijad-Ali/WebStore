// ============================================================
//  HG STAR TECHNOLOGY – SHOP MAIN JS
// ============================================================

(function () {
  'use strict';

  // ── Helpers ────────────────────────────────────────────────
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  // ── Theme Toggle ───────────────────────────────────────────
  const themeToggle = document.getElementById('themeToggle');
  const htmlElement = document.documentElement;

  // Initialize theme from localStorage or system preference
  function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    
    if (isDark) {
      htmlElement.classList.add('dark-mode');
    } else {
      htmlElement.classList.remove('dark-mode');
    }
  }

  // Toggle theme and save preference
  function toggleTheme() {
    htmlElement.classList.toggle('dark-mode');
    const isDark = htmlElement.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Initialize theme on page load
  initializeTheme();

  function formatPrice(value, currency) {
    return new Intl.NumberFormat('en-US', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value) + ' ' + currency;
  }

  // ── Render Cards ───────────────────────────────────────────
  function buildCard(p) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.category = p.category;
    card.dataset.id       = p.id;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', p.model + ' ' + p.subtitle);

    const topSpecs = Object.entries(p.specs).slice(0, 4);
    const specsHTML = topSpecs.map(([k, v]) =>
      `<div><strong>${k}:</strong> ${v}</div>`
    ).join('');

    card.innerHTML = `
      ${p.badge ? `<div class="card-badge">${p.badge}</div>` : ''}
      <div class="card-img-placeholder">
        ${p.image ? `<img src="${p.image}" alt="${p.model} ${p.subtitle}" class="product-image">` : `<div class="placeholder-icon">${p.icon || '⚙️'}</div>
        <div class="placeholder-label">${p.series}</div>`}
      </div>
      <div class="card-body">
        <div class="card-category">${p.categoryLabel}</div>
        <h3 class="card-title">${p.model}</h3>
        <p class="card-specs">
          <strong>${p.subtitle}</strong><br>
          ${specsHTML}
        </p>
      </div>
      <div class="card-footer">
        <div class="card-price">
          <span class="price-from">From (dealer)</span>
          <span class="price-value">${formatPrice(p.dealerPrice, p.currency)}</span>
        </div>
        <button class="card-cta" data-id="${p.id}">Details →</button>
      </div>
    `;

    // Click anywhere on card opens modal
    card.addEventListener('click', () => openModal(p.id));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openModal(p.id); });

    return card;
  }

  function renderAllProducts() {
    // Clear grids
    Object.values(CATEGORY_MAP).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = '';
    });

    PRODUCTS.forEach(p => {
      const gridId = CATEGORY_MAP[p.category];
      const grid   = document.getElementById(gridId);
      if (grid) grid.appendChild(buildCard(p));
    });
  }

  // ── Filter + Search ────────────────────────────────────────
  let activeFilter = 'all';
  let activeSearch = '';

  function applyFilters() {
    const search = activeSearch.toLowerCase().trim();

    $$('.product-card').forEach(card => {
      const cat   = card.dataset.category;
      const id    = card.dataset.id;
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return;

      const matchCat = activeFilter === 'all' || cat === activeFilter;
      const textBlob = (product.model + ' ' + product.subtitle + ' ' + product.series + ' ' +
        Object.values(product.specs).join(' ')).toLowerCase();
      const matchSrch = !search || textBlob.includes(search);

      card.classList.toggle('hidden', !(matchCat && matchSrch));
    });
  }

  // Chips
  $$('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      $$('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.filter;
      applyFilters();
      // Scroll to first visible section
      if (activeFilter !== 'all') {
        const targetSection = document.getElementById(activeFilter);
        if (targetSection) targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Search
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      activeSearch = searchInput.value;
      applyFilters();
    });
  }

  // ── Modal ──────────────────────────────────────────────────
  const overlay   = document.getElementById('modalOverlay');
  const modalBody = document.getElementById('modalBody');
  const closeBtn  = document.getElementById('modalClose');

  function openModal(id) {
    const p = PRODUCTS.find(prod => prod.id === id);
    if (!p) return;

    const specsRows = Object.entries(p.specs).map(([k, v]) =>
      `<tr><td>${k}</td><td>${v}</td></tr>`
    ).join('');

    const encodedSubject = encodeURIComponent(`Enquiry: ${p.model} – ${p.subtitle}`);
    const encodedBody = encodeURIComponent(
      `Hello,\n\nI am interested in:\n\nModel: ${p.model}\nSpec: ${p.subtitle}\nDealer Price: ${formatPrice(p.dealerPrice, p.currency)}\n\nPlease provide availability, shipping cost, and lead time.\n\nBest regards,`
    );

    modalBody.innerHTML = `
      <div class="modal-header">
        <div class="modal-category">${p.categoryLabel} · ${p.series}</div>
        <h2 class="modal-title" id="modalTitle">${p.model}</h2>
        <p class="modal-subtitle">${p.subtitle}</p>
      </div>

      <div class="modal-price-row">
        <div class="modal-price-block">
          <span class="modal-price-label">Dealer Price (FOB)</span>
          <span class="modal-price-value">${formatPrice(p.dealerPrice, p.currency)}</span>
        </div>
        <div class="modal-price-block">
          <span class="modal-price-label">End Customer Price (FOB)</span>
          <span class="modal-price-value end-price">${formatPrice(p.endPrice, p.currency)}</span>
        </div>
      </div>

      <table class="specs-table" aria-label="Technical specifications">
        <thead><tr><th>Specification</th><th>Value</th></tr></thead>
        <tbody>${specsRows}</tbody>
      </table>

      <div style="background:var(--bg-tertiary);border:1px solid var(--border-color);border-radius:4px;padding:1rem;margin-bottom:1.5rem;font-size:0.82rem;color:var(--text-muted);line-height:1.75;">
        <strong style="color:var(--text-secondary)">Payment Terms:</strong> 20% T/T on order · 80% T/T before shipment<br>
        <strong style="color:var(--text-secondary)">Warranty:</strong> Machine: 2 years · Laser source: 2 years (1.5–6 kW) / 3 years (12–30 kW)<br>
        <strong style="color:var(--text-secondary)">After-sales:</strong> 23 worldwide service centres · Core components guaranteed
      </div>

      <div class="modal-actions">
        <a href="mailto:info@hg-star.com?subject=${encodedSubject}&body=${encodedBody}"
           class="btn-primary">✉ Email Enquiry</a>
        <a href="#contact" class="btn-ghost" id="modalQuoteLink">Request Quote Form →</a>
      </div>
    `;

    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Pre-fill contact form if visible
    const modalQuoteLink = document.getElementById('modalQuoteLink');
    if (modalQuoteLink) {
      modalQuoteLink.addEventListener('click', () => {
        closeModal();
        const interestSelect = document.getElementById('interest');
        if (interestSelect) {
          const map = {
            cutting: 'Plate Cutting Machine',
            tube: 'Tube Cutting Machine',
            combo: 'Combined Plate+Tube Machine',
            welding: 'Laser Welding Machine',
            cleaning: 'Laser Cleaning Machine',
            marking: 'Laser Marking Machine'
          };
          interestSelect.value = map[p.category] || '';
          const msgBox = document.getElementById('message');
          if (msgBox && !msgBox.value) {
            msgBox.value = `I am interested in: ${p.model} (${p.subtitle})\n\nPlease provide pricing, availability, and shipping details.`;
          }
        }
      });
    }
  }

  function closeModal() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  // ── Mobile Nav ─────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('mainNav');

  if (hamburger && mainNav) {
    hamburger.addEventListener('click', () => {
      mainNav.classList.toggle('open');
      hamburger.classList.toggle('active');
    });
    // Close on link click
    mainNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mainNav.classList.remove('open');
        hamburger.classList.remove('active');
      });
    });
  }

  // ── Back to top ────────────────────────────────────────────
  const btt = document.getElementById('backToTop');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ── Contact Form ───────────────────────────────────────────
  const form     = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fname   = $('#fname', form).value.trim();
      const lname   = $('#lname', form).value.trim();
      const email   = $('#email', form).value.trim();
      const message = $('#message', form).value.trim();

      if (!fname || !lname || !email || !message) {
        formNote.textContent = '⚠ Please fill in all required fields.';
        formNote.className   = 'form-note';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formNote.textContent = '⚠ Please enter a valid email address.';
        formNote.className   = 'form-note';
        return;
      }

      // Build mailto
      const subject = encodeURIComponent(`Shop Enquiry from ${fname} ${lname}`);
      const company = $('#company', form).value.trim();
      const interest = $('#interest', form).value;
      const body = encodeURIComponent(
        `Name: ${fname} ${lname}\nCompany: ${company || 'N/A'}\nEmail: ${email}\nInterest: ${interest || 'N/A'}\n\n${message}`
      );
      window.location.href = `mailto:info@hg-star.com?subject=${subject}&body=${body}`;

      formNote.textContent = '✓ Opening your email client…';
      formNote.className   = 'form-note success';
      form.reset();
    });
  }

  // ── Scroll Animations ──────────────────────────────────────
  function initScrollAnimations() {
    const cards = $$('.product-card, .why-card');
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    cards.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.5s ${(i % 4) * 0.07}s, transform 0.5s ${(i % 4) * 0.07}s`;
      observer.observe(el);
    });
  }

  // ── Init ───────────────────────────────────────────────────
  renderAllProducts();
  initScrollAnimations();

  // Header shrink on scroll
  const siteHeader = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (siteHeader) {
      siteHeader.style.boxShadow = window.scrollY > 10
        ? '0 2px 20px rgba(0,0,0,0.6)'
        : 'none';
    }
  }, { passive: true });

  console.log(`HG Star Shop — ${PRODUCTS.length} products loaded`);
})();
