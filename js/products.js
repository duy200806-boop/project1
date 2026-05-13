/* ============================================
   PRODUCTS.JS — Product Listing Page Logic
   Filter, Sort, Render
   ============================================ */

(function () {
  const state = {
    selectedCategories: [],
    maxPrice: 15000000,
    sortBy: 'featured',
    searchQuery: ''
  };

  function init() {
    renderCategoryFilters();
    bindEvents();
    applyURLFilters();
    renderProducts();
  }

  function applyURLFilters() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    if (cat && CATEGORIES.some(c => c.id === cat)) {
      state.selectedCategories = [cat];
      const checkbox = document.querySelector(`#filter-cat-${cat}`);
      if (checkbox) checkbox.checked = true;
    }
  }

  function renderCategoryFilters() {
    const container = document.getElementById('filter-categories');
    if (!container) return;
    container.innerHTML = CATEGORIES.map(cat => `
      <label>
        <input type="checkbox" value="${cat.id}" id="filter-cat-${cat.id}">
        <span>${cat.icon} ${I18n.t(cat.i18nKey)}</span>
        <span style="margin-left:auto; color: var(--color-text-muted); font-size:0.75rem;">(${cat.count})</span>
      </label>
    `).join('');
  }

  function bindEvents() {
    // Category checkboxes
    document.getElementById('filter-categories')?.addEventListener('change', (e) => {
      if (e.target.type === 'checkbox') {
        const checked = document.querySelectorAll('#filter-categories input:checked');
        state.selectedCategories = Array.from(checked).map(cb => cb.value);
        renderProducts();
      }
    });

    // Price range
    const priceInput = document.getElementById('price-range-input');
    const priceLabel = document.getElementById('price-range-label');
    if (priceInput) {
      priceInput.addEventListener('input', () => {
        state.maxPrice = parseInt(priceInput.value);
        if (priceLabel) priceLabel.textContent = I18n.formatPrice(state.maxPrice);
        renderProducts();
      });
    }

    // Sort
    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });

    // Reset
    document.getElementById('filter-reset')?.addEventListener('click', () => {
      state.selectedCategories = [];
      state.maxPrice = 15000000;
      state.sortBy = 'featured';
      document.querySelectorAll('#filter-categories input').forEach(cb => cb.checked = false);
      const priceInput = document.getElementById('price-range-input');
      if (priceInput) priceInput.value = 15000000;
      const priceLabel = document.getElementById('price-range-label');
      if (priceLabel) priceLabel.textContent = I18n.formatPrice(15000000);
      document.getElementById('sort-select').value = 'featured';
      renderProducts();
    });

    // Search
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        renderProducts();
      });
    }

    // Mobile filter toggle
    document.getElementById('filter-toggle-mobile')?.addEventListener('click', () => {
      document.getElementById('filter-sidebar')?.classList.toggle('active');
    });
  }

  function getFilteredProducts() {
    let products = [...PRODUCTS];

    // Category filter
    if (state.selectedCategories.length > 0) {
      products = products.filter(p => state.selectedCategories.includes(p.category));
    }

    // Price filter
    products = products.filter(p => p.price <= state.maxPrice);

    // Search
    if (state.searchQuery) {
      products = products.filter(p => {
        const name = getProductName(p).toLowerCase();
        return name.includes(state.searchQuery);
      });
    }

    // Sort
    switch (state.sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        products.sort((a, b) => getProductName(a).localeCompare(getProductName(b)));
        break;
      default: // featured first
        products.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return products;
  }

  function renderProducts() {
    const grid = document.getElementById('products-grid');
    const countEl = document.getElementById('results-count');
    if (!grid) return;

    const products = getFilteredProducts();

    if (countEl) {
      countEl.textContent = `${products.length} ${I18n.t('stat_products').toLowerCase()}`;
    }

    if (products.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding: var(--space-4xl);">
          <p style="font-size: 3rem; margin-bottom: var(--space-md);">🔍</p>
          <p style="color: var(--color-text-muted); font-family: var(--font-ui);">Không tìm thấy sản phẩm phù hợp.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = products.map((product, index) => {
      const badge = getBadgeText(product.badge);
      const name = getProductName(product);
      const catLabel = CATEGORIES.find(c => c.id === product.category);

      return `
        <a href="product-detail.html?id=${product.id}" class="product-card animate-on-scroll" style="animation-delay:${index * 0.04}s; text-decoration:none;" id="product-card-${product.id}">
          <div class="product-card-image">
            <img src="${product.image}" alt="${name}"
                 onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 400%22><rect fill=%22%23232338%22 width=%22400%22 height=%22400%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2260%22>${catLabel ? catLabel.icon : '📦'}</text></svg>'">
            ${badge ? `<span class="product-card-badge">${badge}</span>` : ''}
            <div class="product-card-actions">
              <button class="product-card-action-btn" onclick="event.preventDefault(); event.stopPropagation(); Cart.add(${product.id})" title="${I18n.t('btn_add_to_cart')}">🛒</button>
              <button class="product-card-action-btn" onclick="event.preventDefault(); event.stopPropagation();" title="Wishlist">♡</button>
            </div>
          </div>
          <div class="product-card-info">
            <span class="product-card-category">${catLabel ? I18n.t(catLabel.i18nKey) : ''}</span>
            <h4 class="product-card-title">${name}</h4>
            <div class="product-card-price">
              <span class="current-price">${I18n.formatPrice(product.price)}</span>
              ${product.originalPrice ? `<span class="original-price">${I18n.formatPrice(product.originalPrice)}</span>` : ''}
            </div>
            <div class="product-card-rating">
              ${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '½' : ''}
              <span class="rating-count">(${product.reviewCount})</span>
            </div>
          </div>
        </a>
      `;
    }).join('');

    ScrollEffects.bindScrollReveal();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
