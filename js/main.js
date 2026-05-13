/* ============================================
   MAIN.JS — Core Logic & Utilities
   Navigation, scroll, cart, theme
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize i18n
  I18n.init();

  // Initialize all modules
  Header.init();
  ScrollEffects.init();
  Cart.init();
});

/* ─────── Header Module ─────── */
const Header = {
  init() {
    this.header = document.querySelector('.site-header');
    this.mobileToggle = document.querySelector('.mobile-menu-toggle');
    this.mainNav = document.querySelector('.main-nav');

    this.bindScrollEffect();
    this.bindMobileMenu();
    this.bindLangSelector();
  },

  bindScrollEffect() {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (this.header) {
        this.header.classList.toggle('scrolled', scrollY > 50);
      }
      lastScroll = scrollY;
    }, { passive: true });
  },

  bindMobileMenu() {
    if (!this.mobileToggle || !this.mainNav) return;

    this.mobileToggle.addEventListener('click', () => {
      this.mainNav.classList.toggle('active');
      this.mobileToggle.classList.toggle('active');

      // Animate hamburger lines
      const spans = this.mobileToggle.querySelectorAll('span');
      if (this.mainNav.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close menu on nav link click
    this.mainNav.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        this.mainNav.classList.remove('active');
        this.mobileToggle.classList.remove('active');
        const spans = this.mobileToggle.querySelectorAll('span');
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  },

  bindLangSelector() {
    const langBtn = document.querySelector('.lang-btn');
    const langDropdown = document.querySelector('.lang-dropdown');

    if (!langBtn || !langDropdown) return;

    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langDropdown.classList.toggle('open');
    });

    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const lang = opt.dataset.lang;
        I18n.setLanguage(lang);
        langDropdown.classList.remove('open');

        // Re-render dynamic content
        if (typeof renderFeaturedProducts === 'function') {
          renderFeaturedProducts();
        }
        if (typeof renderCategories === 'function') {
          renderCategories();
        }
      });
    });

    // Close dropdown on outside click
    document.addEventListener('click', () => {
      langDropdown.classList.remove('open');
    });
  }
};

/* ─────── Scroll Effects Module ─────── */
const ScrollEffects = {
  init() {
    this.bindScrollReveal();
    this.bindScrollToTop();
  },

  bindScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });
  },

  bindScrollToTop() {
    const btn = document.querySelector('.scroll-top-btn');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
};

/* ─────── Cart Module ─────── */
const Cart = {
  items: [],

  init() {
    this.load();
    this.updateBadge();
  },

  load() {
    try {
      const saved = localStorage.getItem('classichome_cart');
      this.items = saved ? JSON.parse(saved) : [];
    } catch {
      this.items = [];
    }
  },

  save() {
    localStorage.setItem('classichome_cart', JSON.stringify(this.items));
  },

  add(productId, quantity = 1) {
    const existing = this.items.find(item => item.id === productId);
    if (existing) {
      existing.qty += quantity;
    } else {
      this.items.push({ id: productId, qty: quantity });
    }
    this.save();
    this.updateBadge();
    this.showNotification(productId);
  },

  remove(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
    this.updateBadge();
  },

  updateQty(productId, qty) {
    const item = this.items.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      this.save();
      this.updateBadge();
    }
  },

  getTotal() {
    return this.items.reduce((sum, item) => {
      const product = getProductById(item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  },

  updateBadge() {
    const badge = document.querySelector('.cart-count');
    if (badge) {
      const count = this.getCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  },

  showNotification(productId) {
    const product = getProductById(productId);
    if (!product) return;

    // Remove existing notification
    const existing = document.querySelector('.cart-notification');
    if (existing) existing.remove();

    const notif = document.createElement('div');
    notif.className = 'cart-notification';
    notif.innerHTML = `
      <span class="notif-icon">✓</span>
      <span class="notif-text">${getProductName(product)}</span>
    `;
    notif.style.cssText = `
      position: fixed;
      bottom: 80px;
      right: 30px;
      background: var(--color-surface);
      border: 1px solid var(--color-primary);
      border-radius: var(--radius-md);
      padding: 12px 20px;
      display: flex;
      align-items: center;
      gap: 10px;
      z-index: 9999;
      animation: fadeInUp 0.4s ease forwards;
      box-shadow: var(--shadow-gold);
      max-width: 320px;
      font-family: var(--font-ui);
      font-size: 0.85rem;
      color: var(--color-text);
    `;
    const iconSpan = notif.querySelector('.notif-icon');
    iconSpan.style.cssText = `
      background: var(--color-primary);
      color: var(--color-bg);
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      flex-shrink: 0;
    `;

    document.body.appendChild(notif);

    setTimeout(() => {
      notif.style.opacity = '0';
      notif.style.transform = 'translateY(20px)';
      notif.style.transition = 'all 0.3s ease';
      setTimeout(() => notif.remove(), 300);
    }, 2500);
  }
};
