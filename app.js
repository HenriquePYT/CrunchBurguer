/**
 * CRUNCH BURGER - Front-end interativo
 * Card\u00E1pio, filtros, sacola e pedido (demonstra\u00E7\u00E3o front-end)
 */
(() => {
  'use strict';

  // --------------------------------------------------
  // Dados do card\u00E1pio
  // --------------------------------------------------
  const PRODUCTS = [
    {
      id: 'burger-crunch',
      name: "Crunch Burguer",
      category: 'burgers',
      categoryLabel: "Burger",
      description: "O cl\u00E1ssico da casa: hamb\u00FArguer suculento na chapa, queijo derretido, salada fresca e molho especial no p\u00E3o macio.",
      price: 14.99,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Hamb\u00FArguer artesanal cl\u00E1ssico com queijo derretido e salada fresca",
      badge: "Mais pedido"
    },
    {
      id: 'burger-xcrunch',
      name: "X-Crunch",
      category: 'burgers',
      categoryLabel: "Burger",
      description: "Hamb\u00FArguer artesanal com queijo, croc\u00E2ncia extra, picles e molho da casa. Simples e irresist\u00EDvel.",
      price: 17.99,
      image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Hamb\u00FArguer artesanal com queijo e picles em close",
      badge: null
    },
    {
      id: 'burger-xbacon',
      name: "X-Bacon",
      category: 'burgers',
      categoryLabel: "Burger",
      description: "Blend artesanal, queijo cheddar, bacon crocante em tiras e maionese da casa no p\u00E3o tostado.",
      price: 16.99,
      image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Hamb\u00FArguer artesanal com bacon crocante e queijo cheddar",
      badge: null
    },
    {
      id: 'burger-duplo',
      name: "Crunch com Carne Dupla",
      category: 'burgers',
      categoryLabel: "Burger",
      description: "Dois hamb\u00FArgueres suculentos, queijo em dobro, molho especial e p\u00E3o brioche. Para quem tem fome de verdade.",
      price: 19.99,
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Hamb\u00FArguer duplo artesanal com queijo derretido",
      badge: "Fome grande"
    },
    {
      id: 'side-batata-p',
      name: "Batata Frita (P)",
      category: 'acompanhamentos',
      categoryLabel: "Acompanhamento",
      description: "Por\u00E7\u00E3o pequena de batatas fritas douradas e crocantes, com sal na medida.",
      price: 5.99,
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Por\u00E7\u00E3o pequena de batatas fritas crocantes",
      badge: null
    },
    {
      id: 'side-batata-m',
      name: "Batata Frita (M)",
      category: 'acompanhamentos',
      categoryLabel: "Acompanhamento",
      description: "Por\u00E7\u00E3o m\u00E9dia de batatas fritas sequinhas e crocantes. Ideal para acompanhar seu burger.",
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Por\u00E7\u00E3o m\u00E9dia de batatas fritas douradas",
      badge: null
    },
    {
      id: 'side-batata-g',
      name: "Batata Frita (G)",
      category: 'acompanhamentos',
      categoryLabel: "Acompanhamento",
      description: "Por\u00E7\u00E3o grande de batatas fritas crocantes para dividir (ou n\u00E3o). Perfeita para o combo.",
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1598679253544-2c97992403ea?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Por\u00E7\u00E3o grande de batatas fritas crocantes servidas em bandeja",
      badge: "Para dividir"
    },
    {
      id: 'drink-lata-350',
      name: "Refrigerante Lata (350 ml)",
      category: 'bebidas',
      categoryLabel: "Bebida",
      description: "Refrigerante gelado na lata de 350 ml. Pr\u00E1tico e refrescante para acompanhar seu pedido.",
      price: 5.99,
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Refrigerante gelado servido em copo com gelo, bebida gen\u00E9rica sem marca",
      badge: null
    },
    {
      id: 'drink-pet-600',
      name: "Refrigerante Garrafa PET (600 ml)",
      category: 'bebidas',
      categoryLabel: "Bebida",
      description: "Refrigerante gelado na garrafa PET de 600 ml. Mais quantidade para matar a sede.",
      price: 10.99,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Refrigerante c\u00EDtrico gelado em copo, bebida gen\u00E9rica sem marca",
      badge: null
    },
    {
      id: 'drink-familia-2l',
      name: "Refrigerante Familia (2L)",
      category: 'bebidas',
      categoryLabel: "Bebida",
      description: "Refrigerante tamanho fam\u00EDlia de 2 litros para compartilhar com a galera.",
      price: 14.99,
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1920&h=1280&q=80',
      alt: "Bebida refrescante gelada servida em copo, refrigerante gen\u00E9rico sem marca",
      badge: "Para compartilhar"
    }
  ];

  // --------------------------------------------------
  // Estado
  // --------------------------------------------------
  const cart = new Map(); // id -> quantity
  let activeFilter = 'todos';
  let lastFocusedBeforeModal = null;

  // --------------------------------------------------
  // Elementos
  // --------------------------------------------------
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const menuGrid = document.getElementById('menu-grid');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const cartTrigger = document.getElementById('cart-trigger');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartClose = document.getElementById('cart-close');
  const cartItemsEl = document.getElementById('cart-items');
  const cartCountEl = document.getElementById('cart-count');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartTotalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  const customerNameInput = document.getElementById('customer-name');
  const orderNoteInput = document.getElementById('order-note');
  const successOverlay = document.getElementById('success-overlay');
  const successClose = document.getElementById('success-close');
  const successMessage = document.getElementById('success-message');
  const successSummary = document.getElementById('success-summary');
  const toastContainer = document.getElementById('toast-container');

  // --------------------------------------------------
  // Utilit\u00E1rios
  // --------------------------------------------------
  const formatBRL = (value) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const getProduct = (id) => PRODUCTS.find((p) => p.id === id);

  const getCartCount = () => {
    let total = 0;
    for (const qty of cart.values()) total += qty;
    return total;
  };

  const getCartTotal = () => {
    let total = 0;
    for (const [id, qty] of cart.entries()) {
      const product = getProduct(id);
      if (product) total += product.price * qty;
    }
    return total;
  };

  const escapeHTML = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  // --------------------------------------------------
  // Render: Menu
  // --------------------------------------------------
  function renderMenu() {
    menuGrid.innerHTML = PRODUCTS.map((product) => {
      const badgeHTML = product.badge
        ? `<span class="product-badge${product.badge === 'Novo' ? ' badge-soft' : ''}">${escapeHTML(product.badge)}</span>`
        : '';

      return `
        <article class="product-card reveal" data-category="${escapeHTML(product.category)}" data-id="${escapeHTML(product.id)}">
          <div class="product-media">
            ${badgeHTML}
            <img
              src="${escapeHTML(product.image)}"
              alt="${escapeHTML(product.alt)}"
              loading="lazy"
              decoding="async"
              width="1600"
              height="1067"
            >
          </div>
          <div class="product-body">
            <p class="product-category">${escapeHTML(product.categoryLabel)}</p>
            <h3 class="product-name">${escapeHTML(product.name)}</h3>
            <p class="product-desc">${escapeHTML(product.description)}</p>
            <div class="product-footer">
              <span class="product-price">${formatBRL(product.price)}</span>
              <button class="btn-add" type="button" data-add="${escapeHTML(product.id)}" aria-label="Adicionar ${escapeHTML(product.name)} ao pedido">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
                Adicionar
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    applyFilter(activeFilter);
    observeReveals(menuGrid.querySelectorAll('.reveal:not(.is-visible)'));
  }

  function applyFilter(filter) {
    activeFilter = filter;
    const cards = Array.from(menuGrid.querySelectorAll('.product-card'));
    cards.forEach((card) => {
      const match = filter === 'todos' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });

    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  // --------------------------------------------------
  // Render: Cart
  // --------------------------------------------------
  function renderCart() {
    const count = getCartCount();
    const total = getCartTotal();

    cartCountEl.textContent = String(count);
    cartCountEl.classList.toggle('has-items', count > 0);
    cartSubtotalEl.textContent = formatBRL(total);
    cartTotalEl.textContent = formatBRL(total);
    checkoutBtn.disabled = count === 0;

    if (count === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 7V6C6 3.79086 7.79086 2 10 2H14C16.2091 2 18 3.79086 18 6V7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
              <path d="M3.5 7H20.5L19.2 19.2C19.09 20.23 18.22 21 17.19 21H6.81C5.78 21 4.91 20.23 4.8 19.2L3.5 7Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
            </svg>
          </div>
          <h3>Sua sacola est\u00E1 vazia</h3>
          <p>Escolha um burger caprichado e monte seu pedido.</p>
        </div>
      `;
      return;
    }

    const itemsHTML = [];
    for (const [id, qty] of cart.entries()) {
      const product = getProduct(id);
      if (!product) continue;
      const lineTotal = product.price * qty;
      itemsHTML.push(`
        <div class="cart-item" data-cart-id="${escapeHTML(id)}">
          <img class="cart-item-img" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.alt)}" loading="lazy" decoding="async" width="160" height="160">
          <div class="cart-item-info">
            <p class="cart-item-name">${escapeHTML(product.name)}</p>
            <p class="cart-item-price">${formatBRL(product.price)}</p>
            <div class="cart-qty" aria-label="Quantidade de ${escapeHTML(product.name)}">
              <button type="button" class="qty-btn" data-qty-action="decrease" data-id="${escapeHTML(id)}" aria-label="Diminuir quantidade de ${escapeHTML(product.name)}">\u2212</button>
              <span class="qty-num" aria-live="polite">${qty}</span>
              <button type="button" class="qty-btn" data-qty-action="increase" data-id="${escapeHTML(id)}" aria-label="Aumentar quantidade de ${escapeHTML(product.name)}">+</button>
            </div>
          </div>
          <div class="cart-item-right">
            <span class="cart-item-line-total">${formatBRL(lineTotal)}</span>
            <button type="button" class="cart-remove" data-remove="${escapeHTML(id)}" aria-label="Remover ${escapeHTML(product.name)}">Remover</button>
          </div>
        </div>
      `);
    }

    cartItemsEl.innerHTML = itemsHTML.join('');
  }

  // --------------------------------------------------
  // Cart actions
  // --------------------------------------------------
  function addToCart(id) {
    const product = getProduct(id);
    if (!product) return;
    const current = cart.get(id) || 0;
    cart.set(id, current + 1);
    renderCart();
    bumpCartCount();
    showToast(`${product.name} adicionado ao pedido.`);
  }

  function increaseQty(id) {
    if (!cart.has(id)) return;
    cart.set(id, cart.get(id) + 1);
    renderCart();
  }

  function decreaseQty(id) {
    if (!cart.has(id)) return;
    const next = cart.get(id) - 1;
    if (next <= 0) {
      cart.delete(id);
    } else {
      cart.set(id, next);
    }
    renderCart();
  }

  function removeFromCart(id) {
    const product = getProduct(id);
    cart.delete(id);
    renderCart();
    if (product) showToast(`${product.name} removido do pedido.`);
  }

  function bumpCartCount() {
    cartCountEl.classList.remove('pop');
    // force reflow to restart animation
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('pop');
  }

  // --------------------------------------------------
  // Cart drawer
  // --------------------------------------------------
  function openCart() {
    lastFocusedBeforeModal = document.activeElement;
    cartOverlay.classList.add('open');
    cartOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    renderCart();
    requestAnimationFrame(() => {
      cartClose.focus({ preventScroll: true });
    });
  }

  function closeCart() {
    cartOverlay.classList.remove('open');
    cartOverlay.setAttribute('aria-hidden', 'true');
    syncBodyScrollLock();
    restoreFocus(cartTrigger);
  }

  function syncBodyScrollLock() {
    const cartOpen = cartOverlay.classList.contains('open');
    const successOpen = successOverlay.classList.contains('open');
    const navOpen = mainNav.classList.contains('open');
    document.body.classList.toggle('modal-open', cartOpen || successOpen);
    document.body.classList.toggle('nav-open', navOpen && !cartOpen && !successOpen);
  }

  function restoreFocus(fallback) {
    const target = (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function')
      ? lastFocusedBeforeModal
      : fallback;
    if (target && typeof target.focus === 'function') {
      target.focus({ preventScroll: true });
    }
  }

  // --------------------------------------------------
  // Checkout / success
  // --------------------------------------------------
  function handleCheckout() {
    const count = getCartCount();
    if (count === 0) {
      showToast('Adicione um item para finalizar o pedido.');
      return;
    }

    const name = customerNameInput.value.trim();
    const note = orderNoteInput.value.trim();
    const total = getCartTotal();
    const items = [];
    for (const [id, qty] of cart.entries()) {
      const product = getProduct(id);
      if (product) items.push({ name: product.name, qty, lineTotal: product.price * qty });
    }

    const greeting = name ? `Valeu, <strong>${escapeHTML(name)}</strong>!` : 'Valeu!';
    successMessage.innerHTML = `${greeting} Seu pedido foi anotado (demonstra\u00E7\u00E3o front-end). Na vers\u00E3o completa, ele seria enviado para a cozinha.`;

    const rows = items.map((item) => `
      <div class="modal-summary-row">
        <span>${item.qty}x ${escapeHTML(item.name)}</span>
        <strong>${formatBRL(item.lineTotal)}</strong>
      </div>
    `).join('');

    const noteHTML = note
      ? `<div class="modal-summary-note"><strong>Observa\u00E7\u00E3o:</strong> ${escapeHTML(note)}</div>`
      : '';

    successSummary.innerHTML = `
      <p class="modal-summary-title">Resumo do pedido</p>
      ${rows}
      <div class="modal-summary-total">
        <span>Total</span>
        <span>${formatBRL(total)}</span>
      </div>
      ${noteHTML}
    `;

    // Clear cart and form
    cart.clear();
    customerNameInput.value = '';
    orderNoteInput.value = '';
    renderCart();

    // Transition from cart to success modal
    cartOverlay.classList.remove('open');
    cartOverlay.setAttribute('aria-hidden', 'true');
    openSuccessModal();
  }

  function openSuccessModal() {
    lastFocusedBeforeModal = cartTrigger;
    successOverlay.classList.add('open');
    successOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => {
      successClose.focus({ preventScroll: true });
    });
  }

  function closeSuccessModal() {
    successOverlay.classList.remove('open');
    successOverlay.setAttribute('aria-hidden', 'true');
    syncBodyScrollLock();
    restoreFocus(cartTrigger);
  }

  // --------------------------------------------------
  // Toast
  // --------------------------------------------------
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  // --------------------------------------------------
  // Header / nav
  // --------------------------------------------------
  function handleScroll() {
    const scrolled = window.scrollY > 20;
    header.classList.toggle('scrolled', scrolled);
  }

  function openMobileNav() {
    mainNav.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Fechar menu');
    syncBodyScrollLock();
  }

  function closeMobileNav() {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    syncBodyScrollLock();
  }

  function toggleMobileNav() {
    if (mainNav.classList.contains('open')) closeMobileNav();
    else openMobileNav();
  }

  // --------------------------------------------------
  // Accessibility: focus trap (basic)
  // --------------------------------------------------
  function getFocusable(container) {
    return Array.from(
      container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null || container === el);
  }

  function trapFocus(event, container) {
    if (event.key !== 'Tab') return;
    const focusable = getFocusable(container);
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // --------------------------------------------------
  // Events
  // --------------------------------------------------
  function bindEvents() {
    // Header scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Mobile nav
    menuToggle.addEventListener('click', toggleMobileNav);

    // Close mobile nav when clicking a nav link
    mainNav.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });

    // Close mobile nav on outside click
    document.addEventListener('click', (e) => {
      if (!mainNav.classList.contains('open')) return;
      if (mainNav.contains(e.target) || menuToggle.contains(e.target)) return;
      closeMobileNav();
    });

    // Filters
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter || 'todos');
      });
    });

    // Menu grid delegation (add to cart)
    menuGrid.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add]');
      if (!addBtn) return;
      const id = addBtn.getAttribute('data-add');
      if (id) addToCart(id);
    });

    // Cart trigger / close
    cartTrigger.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);

    // Close cart on overlay click (outside drawer)
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) closeCart();
    });

    // Cart quantity / remove delegation
    cartItemsEl.addEventListener('click', (e) => {
      const qtyBtn = e.target.closest('[data-qty-action]');
      if (qtyBtn) {
        const id = qtyBtn.getAttribute('data-id');
        const action = qtyBtn.getAttribute('data-qty-action');
        if (!id) return;
        if (action === 'increase') increaseQty(id);
        if (action === 'decrease') decreaseQty(id);
        return;
      }
      const removeBtn = e.target.closest('[data-remove]');
      if (removeBtn) {
        const id = removeBtn.getAttribute('data-remove');
        if (id) removeFromCart(id);
      }
    });

    // Checkout
    checkoutBtn.addEventListener('click', handleCheckout);

    // Success modal close
    successClose.addEventListener('click', closeSuccessModal);
    successOverlay.addEventListener('click', (e) => {
      if (e.target === successOverlay) closeSuccessModal();
    });

    // Escape key handling
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (successOverlay.classList.contains('open')) {
          closeSuccessModal();
          return;
        }
        if (cartOverlay.classList.contains('open')) {
          closeCart();
          return;
        }
        if (mainNav.classList.contains('open')) {
          closeMobileNav();
          menuToggle.focus({ preventScroll: true });
        }
      }

      // Focus trap
      if (successOverlay.classList.contains('open')) {
        trapFocus(e, successOverlay.querySelector('.modal'));
      } else if (cartOverlay.classList.contains('open')) {
        trapFocus(e, cartOverlay.querySelector('.cart-drawer'));
      }
    });

    // Defensive: handle broken images gracefully
    document.addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && !img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = 'true';
        img.style.background = '#E8DDD0';
        img.style.objectFit = 'cover';
      }
    }, true);
  }

  // --------------------------------------------------
  // Motion: reveal on scroll (motion-design skill)
  // --------------------------------------------------
  let revealObserver = null;

  function observeReveals(nodes) {
    const items = Array.from(nodes || []);
    if (items.length === 0) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    items.forEach((el) => revealObserver.observe(el));
  }

  function initMotion() {
    document.documentElement.classList.add('js-motion');

    // Hero entrance
    const hero = document.querySelector('.hero');
    if (hero) {
      requestAnimationFrame(() => {
        hero.classList.add('is-ready');
      });
    }

    // Scroll reveal
    observeReveals(document.querySelectorAll('.reveal:not(.is-visible)'));
  }

  function initAboutBadgeTilt() {
    const media = document.querySelector('.about-media');
    const badge = document.querySelector('.about-badge');
    if (!media || !badge) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const base = { rx: 10, ry: -18, tz: 18 };
    const maxTilt = 7;

    function applyTilt(clientX, clientY) {
      const rect = media.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
      const ry = base.ry + (x - 0.5) * maxTilt * 2;
      const rx = base.rx + (0.5 - y) * maxTilt * 2;
      badge.style.transform = `rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) translateZ(30px) scale(1.02)`;
      badge.style.boxShadow = '0 28px 46px rgba(143, 44, 34, 0.38), 0 10px 18px rgba(43, 30, 26, 0.16)';
    }

    function resetTilt() {
      badge.style.transform = '';
      badge.style.boxShadow = '';
    }

    // Desktop / pointer mouse
    media.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      applyTilt(e.clientX, e.clientY);
    });
    media.addEventListener('pointerleave', resetTilt);

    // Mobile touch (does not block scroll)
    media.addEventListener('touchstart', (e) => {
      if (!e.touches || !e.touches[0]) return;
      applyTilt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    media.addEventListener('touchmove', (e) => {
      if (!e.touches || !e.touches[0]) return;
      applyTilt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    media.addEventListener('touchend', resetTilt, { passive: true });
    media.addEventListener('touchcancel', resetTilt, { passive: true });
  }

  // --------------------------------------------------
  // Init
  // --------------------------------------------------
  function init() {
    renderMenu();
    renderCart();
    bindEvents();
    initMotion();
    initAboutBadgeTilt();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


