/* ============================================
   PRODUCT-DETAIL.JS — Product Detail Page Logic
   ============================================ */

(function () {
  let currentProduct = null;

  function init() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    currentProduct = getProductById(id);

    if (!currentProduct) {
      document.getElementById('detail-layout').innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding: var(--space-4xl);">
          <p style="font-size: 4rem;">🔍</p>
          <h2 style="margin: var(--space-md) 0;">Không tìm thấy sản phẩm</h2>
          <p style="color: var(--color-text-muted); margin-bottom: var(--space-xl);">Sản phẩm bạn tìm không tồn tại hoặc đã bị gỡ.</p>
          <a href="products.html" class="btn btn-primary">← Quay lại cửa hàng</a>
        </div>
      `;
      return;
    }

    renderProduct();
    bindEvents();
    renderRelated();
  }

  function renderProduct() {
    const p = currentProduct;
    const name = getProductName(p);
    const cat = CATEGORIES.find(c => c.id === p.category);
    const catName = cat ? I18n.t(cat.i18nKey) : '';

    // Breadcrumb
    const breadcrumbProduct = document.getElementById('breadcrumb-product');
    if (breadcrumbProduct) breadcrumbProduct.textContent = name;

    // Page title
    document.title = `${name} — ClassicHome`;

    // Gallery
    const mainImg = document.getElementById('gallery-main-img');
    if (mainImg) {
      mainImg.src = p.image;
      mainImg.alt = name;
      mainImg.onerror = function () {
        this.src = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><rect fill="%23232338" width="600" height="600"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="80">${cat ? cat.icon : '📦'}</text></svg>`;
      };
    }

    // Category
    const categoryEl = document.getElementById('detail-category');
    if (categoryEl) categoryEl.textContent = `${cat ? cat.icon : ''} ${catName}`;

    // Title
    const titleEl = document.getElementById('detail-title');
    if (titleEl) titleEl.textContent = name;

    // Rating
    const ratingEl = document.getElementById('detail-rating');
    if (ratingEl) {
      ratingEl.innerHTML = `
        <span class="stars">${'★'.repeat(Math.floor(p.rating))}${p.rating % 1 >= 0.5 ? '½' : ''}</span>
        <span class="rating-text">${p.rating} / 5 — ${p.reviewCount} ${I18n.t('reviews')}</span>
      `;
    }

    // Price
    const priceEl = document.getElementById('detail-price');
    if (priceEl) {
      let html = `<span class="current">${I18n.formatPrice(p.price)}</span>`;
      if (p.originalPrice) {
        const discount = Math.round((1 - p.price / p.originalPrice) * 100);
        html += `<span class="original">${I18n.formatPrice(p.originalPrice)}</span>`;
        html += `<span class="discount">-${discount}%</span>`;
      }
      priceEl.innerHTML = html;
    }

    // Description (mock)
    const descriptions = {
      vi: `Sản phẩm ${name} được chế tác tinh xảo từ những chất liệu thượng hạng, mang đậm phong cách cổ điển châu Âu. Thiết kế thanh lịch, bền bỉ với thời gian — là lựa chọn hoàn hảo để tôn vinh không gian sống của bạn.`,
      en: `The ${name} is exquisitely crafted from premium materials, embodying timeless European classical design. Elegant, durable, and built to last — the perfect choice to elevate your living space.`,
      ja: `${name}は最高級の素材から精巧に作られ、時代を超えたヨーロッパのクラシカルなデザインを体現しています。エレガントで耐久性があり、あなたの生活空間を格上げする完璧な選択です。`
    };
    const descEl = document.getElementById('detail-description');
    if (descEl) descEl.textContent = descriptions[I18n.currentLang] || descriptions.vi;

    // Specs
    renderSpecs(p, catName);

    // Reviews
    renderReviews(p);
  }

  function renderSpecs(p, catName) {
    const table = document.getElementById('specs-table');
    if (!table) return;

    const specsData = [
      [I18n.currentLang === 'ja' ? 'カテゴリー' : I18n.currentLang === 'en' ? 'Category' : 'Danh mục', catName],
      [I18n.currentLang === 'ja' ? '素材' : I18n.currentLang === 'en' ? 'Material' : 'Chất liệu',
        I18n.currentLang === 'ja' ? 'プレミアム品質' : I18n.currentLang === 'en' ? 'Premium Quality' : 'Cao cấp'],
      [I18n.currentLang === 'ja' ? '原産地' : I18n.currentLang === 'en' ? 'Origin' : 'Xuất xứ',
        I18n.currentLang === 'ja' ? 'ヨーロッパ' : I18n.currentLang === 'en' ? 'Europe' : 'Châu Âu'],
      [I18n.currentLang === 'ja' ? '保証' : I18n.currentLang === 'en' ? 'Warranty' : 'Bảo hành',
        I18n.currentLang === 'ja' ? '24ヶ月' : I18n.currentLang === 'en' ? '24 months' : '24 tháng'],
      [I18n.currentLang === 'ja' ? '評価' : I18n.currentLang === 'en' ? 'Rating' : 'Đánh giá',
        `${p.rating}/5 ★`],
    ];

    table.innerHTML = specsData.map(([label, value]) =>
      `<tr><td>${label}</td><td>${value}</td></tr>`
    ).join('');
  }

  function renderReviews(p) {
    const list = document.getElementById('reviews-list');
    if (!list) return;

    const mockReviews = [
      { name: 'Minh Anh', initials: 'MA', rating: 5, text: 'Sản phẩm rất đẹp, chất lượng tuyệt vời! Đóng gói cẩn thận, giao hàng nhanh.' },
      { name: 'Thanh Hùng', initials: 'TH', rating: 4, text: 'Thiết kế sang trọng, phù hợp với phong cách nhà mình. Rất hài lòng.' },
      { name: 'Yuki Tanaka', initials: 'YT', rating: 5, text: 'とても美しい商品です。品質も素晴らしいです。大満足！' },
    ];

    list.innerHTML = mockReviews.map(r => `
      <div class="review-item">
        <div class="review-header">
          <div class="review-avatar">${r.initials}</div>
          <span class="review-name">${r.name}</span>
          <span class="review-stars">${'★'.repeat(r.rating)}</span>
        </div>
        <p class="review-text">${r.text}</p>
      </div>
    `).join('');
  }

  function renderRelated() {
    const grid = document.getElementById('related-grid');
    if (!grid || !currentProduct) return;

    const related = PRODUCTS
      .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
      .slice(0, 4);

    if (related.length === 0) {
      document.getElementById('related-section').style.display = 'none';
      return;
    }

    grid.innerHTML = related.map(product => {
      const name = getProductName(product);
      const badge = getBadgeText(product.badge);
      const cat = CATEGORIES.find(c => c.id === product.category);
      return `
        <a href="product-detail.html?id=${product.id}" class="product-card" style="text-decoration:none;">
          <div class="product-card-image">
            <img src="${product.image}" alt="${name}"
                 onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 400%22><rect fill=%22%23232338%22 width=%22400%22 height=%22400%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2260%22>${cat ? cat.icon : '📦'}</text></svg>'">
            ${badge ? `<span class="product-card-badge">${badge}</span>` : ''}
          </div>
          <div class="product-card-info">
            <h4 class="product-card-title">${name}</h4>
            <div class="product-card-price">
              <span class="current-price">${I18n.formatPrice(product.price)}</span>
            </div>
          </div>
        </a>
      `;
    }).join('');
  }

  function bindEvents() {
    // Quantity
    const qtyInput = document.getElementById('qty-input');
    document.getElementById('qty-minus')?.addEventListener('click', () => {
      const val = parseInt(qtyInput.value) || 1;
      qtyInput.value = Math.max(1, val - 1);
    });
    document.getElementById('qty-plus')?.addEventListener('click', () => {
      const val = parseInt(qtyInput.value) || 1;
      qtyInput.value = Math.min(99, val + 1);
    });

    // Add to cart
    document.getElementById('add-to-cart-btn')?.addEventListener('click', () => {
      if (!currentProduct) return;
      const qty = parseInt(qtyInput.value) || 1;
      Cart.add(currentProduct.id, qty);
    });

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const tabId = btn.dataset.tab;
        document.getElementById(`tab-${tabId}`)?.classList.add('active');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
