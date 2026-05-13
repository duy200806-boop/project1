/* ============================================
   CART-PAGE.JS — Cart Page Logic
   Render, update quantity, remove, totals
   ============================================ */

(function () {
  function init() {
    renderCart();
    bindEvents();
  }

  function renderCart() {
    const container = document.getElementById('cart-items');
    const summary = document.getElementById('cart-summary');
    if (!container) return;

    if (Cart.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <div class="empty-icon">🛒</div>
          <h3>${I18n.currentLang === 'ja' ? 'カートは空です' : I18n.currentLang === 'en' ? 'Your cart is empty' : 'Giỏ hàng trống'}</h3>
          <p style="color: var(--color-text-muted);">${I18n.currentLang === 'ja' ? '商品を追加してください' : I18n.currentLang === 'en' ? 'Browse products and add items to your cart' : 'Hãy khám phá và thêm sản phẩm vào giỏ hàng'}</p>
          <a href="products.html" class="btn btn-primary" data-i18n="hero_btn_shop">Khám Phá Ngay</a>
        </div>
      `;
      if (summary) summary.style.display = 'none';
      return;
    }

    if (summary) summary.style.display = '';

    container.innerHTML = Cart.items.map(item => {
      const product = getProductById(item.id);
      if (!product) return '';
      const name = getProductName(product);
      const cat = CATEGORIES.find(c => c.id === product.category);

      return `
        <div class="cart-item" id="cart-item-${product.id}">
          <div class="cart-item-image">
            <img src="${product.image}" alt="${name}"
                 onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22><rect fill=%22%23232338%22 width=%22200%22 height=%22200%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2240%22>${cat ? cat.icon : '📦'}</text></svg>'">
          </div>
          <div class="cart-item-info">
            <span class="item-category">${cat ? I18n.t(cat.i18nKey) : ''}</span>
            <h4>${name}</h4>
            <span class="item-price">${I18n.formatPrice(product.price)}</span>
          </div>
          <div class="cart-item-controls">
            <div class="cart-qty">
              <button onclick="updateCartQty(${product.id}, -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="updateCartQty(${product.id}, 1)">+</button>
            </div>
            <button class="cart-remove-btn" onclick="removeCartItem(${product.id})">
              🗑 ${I18n.currentLang === 'ja' ? '削除' : I18n.currentLang === 'en' ? 'Remove' : 'Xóa'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    updateTotals();
  }

  function updateTotals() {
    const subtotal = Cart.getTotal();
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');

    if (subtotalEl) subtotalEl.textContent = I18n.formatPrice(subtotal);
    if (totalEl) totalEl.textContent = I18n.formatPrice(subtotal);
  }

  // Global functions for onclick handlers
  window.updateCartQty = function (productId, delta) {
    const item = Cart.items.find(i => i.id === productId);
    if (item) {
      const newQty = item.qty + delta;
      if (newQty <= 0) {
        Cart.remove(productId);
      } else {
        Cart.updateQty(productId, newQty);
      }
      renderCart();
    }
  };

  window.removeCartItem = function (productId) {
    Cart.remove(productId);
    renderCart();
  };

  function bindEvents() {
    // Checkout button
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
      if (Cart.items.length === 0) return;
      const msg = I18n.currentLang === 'ja'
        ? 'チェックアウト機能は近日公開予定です！'
        : I18n.currentLang === 'en'
          ? 'Checkout feature coming soon!'
          : 'Tính năng thanh toán sẽ sớm ra mắt!';
      alert(msg);
    });

    // Coupon apply
    document.getElementById('coupon-apply')?.addEventListener('click', () => {
      const input = document.getElementById('coupon-input');
      if (input && input.value.trim()) {
        const msg = I18n.currentLang === 'ja'
          ? 'クーポンコードが無効です'
          : I18n.currentLang === 'en'
            ? 'Invalid coupon code'
            : 'Mã giảm giá không hợp lệ';
        alert(msg);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
