/* ============================================
   i18n.js — Internationalization System
   Hỗ trợ 3 ngôn ngữ: Tiếng Việt, Tiếng Anh, Tiếng Nhật
   ============================================ */

const translations = {
  // ─────── Tiếng Việt ───────
  vi: {
    // Header
    nav_home: "Trang Chủ",
    nav_products: "Sản Phẩm",
    nav_about: "Giới Thiệu",
    nav_contact: "Liên Hệ",
    search_placeholder: "Tìm kiếm sản phẩm...",

    // Hero
    hero_label: "✦ Đồ Gia Dụng Cao Cấp",
    hero_title_1: "Nâng Tầm",
    hero_title_2: "Không Gian Sống",
    hero_title_3: "Của Bạn",
    hero_description: "Khám phá bộ sưu tập đồ gia dụng tinh tuyển với thiết kế cổ điển, chất liệu thượng hạng — mang đến vẻ đẹp vượt thời gian cho mọi góc nhà.",
    hero_btn_shop: "Khám Phá Ngay",
    hero_btn_collection: "Bộ Sưu Tập Mới",
    stat_products: "Sản phẩm",
    stat_customers: "Khách hàng",
    stat_years: "Năm kinh nghiệm",

    // Categories
    section_categories_title: "Danh Mục Sản Phẩm",
    section_categories_desc: "Khám phá các danh mục đồ gia dụng được tuyển chọn kỹ lưỡng",
    cat_kitchen: "Nhà Bếp",
    cat_living: "Phòng Khách",
    cat_bedroom: "Phòng Ngủ",
    cat_bathroom: "Phòng Tắm",
    cat_electronics: "Đồ Điện",
    cat_decor: "Trang Trí",
    cat_items: "sản phẩm",

    // Featured Products
    section_featured_title: "Sản Phẩm Nổi Bật",
    section_featured_desc: "Những sản phẩm được yêu thích nhất bởi khách hàng của chúng tôi",
    btn_view_all: "Xem Tất Cả",
    btn_add_to_cart: "Thêm vào giỏ",

    // Footer
    footer_desc: "Mang đến vẻ đẹp cổ điển và sự tinh tế cho mọi không gian sống. Chúng tôi tuyển chọn những sản phẩm gia dụng chất lượng cao nhất.",
    footer_links: "Liên Kết",
    footer_support: "Hỗ Trợ",
    footer_newsletter: "Bản Tin",
    footer_newsletter_desc: "Đăng ký để nhận thông tin ưu đãi mới nhất",
    footer_email_placeholder: "Email của bạn...",
    footer_copyright: "© 2026 ClassicHome. Bảo lưu mọi quyền.",
    footer_faq: "Câu hỏi thường gặp",
    footer_shipping: "Chính sách giao hàng",
    footer_returns: "Đổi trả & Hoàn tiền",
    footer_privacy: "Chính sách bảo mật",

    // Cart
    cart_title: "Giỏ Hàng",
    cart_summary: "Tổng Đơn Hàng",
    cart_subtotal: "Tạm tính",
    cart_shipping: "Phí giao hàng",
    cart_free_shipping: "Miễn phí",
    cart_total: "Tổng cộng",
    cart_coupon_placeholder: "Mã giảm giá...",
    cart_apply: "Áp dụng",
    cart_checkout: "Thanh Toán",
    cart_continue: "← Tiếp tục mua sắm",

    // Filter
    filter_title: "Bộ Lọc",
    filter_reset: "Đặt lại",
    filter_category: "Danh Mục",
    filter_price: "Mức Giá",
    filter_sort: "Sắp Xếp",

    // Misc
    currency: "₫",
    reviews: "đánh giá",
    new_badge: "Mới",
    sale_badge: "Giảm giá",
    hot_badge: "Hot",
  },

  // ─────── English ───────
  en: {
    nav_home: "Home",
    nav_products: "Products",
    nav_about: "About",
    nav_contact: "Contact",
    search_placeholder: "Search products...",

    hero_label: "✦ Premium Homeware",
    hero_title_1: "Elevate",
    hero_title_2: "Your Living",
    hero_title_3: "Space",
    hero_description: "Discover our curated collection of homeware with timeless classical design and premium materials — bringing enduring beauty to every corner of your home.",
    hero_btn_shop: "Shop Now",
    hero_btn_collection: "New Collection",
    stat_products: "Products",
    stat_customers: "Customers",
    stat_years: "Years Experience",

    section_categories_title: "Product Categories",
    section_categories_desc: "Explore our carefully curated homeware categories",
    cat_kitchen: "Kitchen",
    cat_living: "Living Room",
    cat_bedroom: "Bedroom",
    cat_bathroom: "Bathroom",
    cat_electronics: "Electronics",
    cat_decor: "Decoration",
    cat_items: "items",

    section_featured_title: "Featured Products",
    section_featured_desc: "The most loved products by our customers",
    btn_view_all: "View All",
    btn_add_to_cart: "Add to Cart",

    footer_desc: "Bringing classical beauty and sophistication to every living space. We curate only the highest quality homeware products.",
    footer_links: "Quick Links",
    footer_support: "Support",
    footer_newsletter: "Newsletter",
    footer_newsletter_desc: "Subscribe for the latest offers and updates",
    footer_email_placeholder: "Your email...",
    footer_copyright: "© 2026 ClassicHome. All rights reserved.",
    footer_faq: "FAQ",
    footer_shipping: "Shipping Policy",
    footer_returns: "Returns & Refunds",
    footer_privacy: "Privacy Policy",

    cart_title: "Shopping Cart",
    cart_summary: "Order Summary",
    cart_subtotal: "Subtotal",
    cart_shipping: "Shipping",
    cart_free_shipping: "Free",
    cart_total: "Total",
    cart_coupon_placeholder: "Coupon code...",
    cart_apply: "Apply",
    cart_checkout: "Checkout",
    cart_continue: "← Continue Shopping",

    filter_title: "Filters",
    filter_reset: "Reset",
    filter_category: "Category",
    filter_price: "Price Range",
    filter_sort: "Sort By",

    currency: "$",
    reviews: "reviews",
    new_badge: "New",
    sale_badge: "Sale",
    hot_badge: "Hot",
  },

  // ─────── 日本語 (Tiếng Nhật) ───────
  ja: {
    nav_home: "ホーム",
    nav_products: "製品",
    nav_about: "について",
    nav_contact: "お問い合わせ",
    search_placeholder: "製品を検索...",

    hero_label: "✦ プレミアム家庭用品",
    hero_title_1: "あなたの",
    hero_title_2: "生活空間を",
    hero_title_3: "格上げする",
    hero_description: "クラシカルなデザインと上質な素材を備えた厳選ホームウェアコレクションをご覧ください。お家のすべてのコーナーに時を超えた美しさをお届けします。",
    hero_btn_shop: "今すぐ購入",
    hero_btn_collection: "新コレクション",
    stat_products: "製品",
    stat_customers: "お客様",
    stat_years: "年の経験",

    section_categories_title: "製品カテゴリー",
    section_categories_desc: "厳選されたホームウェアカテゴリーをご覧ください",
    cat_kitchen: "キッチン",
    cat_living: "リビング",
    cat_bedroom: "ベッドルーム",
    cat_bathroom: "バスルーム",
    cat_electronics: "家電",
    cat_decor: "インテリア",
    cat_items: "アイテム",

    section_featured_title: "注目の製品",
    section_featured_desc: "お客様に最も愛されている製品",
    btn_view_all: "すべて見る",
    btn_add_to_cart: "カートに追加",

    footer_desc: "すべての生活空間にクラシカルな美しさと洗練さをお届けします。最高品質のホームウェア製品のみを厳選しています。",
    footer_links: "リンク",
    footer_support: "サポート",
    footer_newsletter: "ニュースレター",
    footer_newsletter_desc: "最新のオファーやアップデートを受け取る",
    footer_email_placeholder: "メールアドレス...",
    footer_copyright: "© 2026 ClassicHome. 全著作権所有。",
    footer_faq: "よくある質問",
    footer_shipping: "配送ポリシー",
    footer_returns: "返品・返金",
    footer_privacy: "プライバシーポリシー",

    cart_title: "ショッピングカート",
    cart_summary: "注文概要",
    cart_subtotal: "小計",
    cart_shipping: "送料",
    cart_free_shipping: "無料",
    cart_total: "合計",
    cart_coupon_placeholder: "クーポンコード...",
    cart_apply: "適用",
    cart_checkout: "レジに進む",
    cart_continue: "← 買い物を続ける",

    filter_title: "フィルター",
    filter_reset: "リセット",
    filter_category: "カテゴリー",
    filter_price: "価格帯",
    filter_sort: "並び替え",

    currency: "¥",
    reviews: "レビュー",
    new_badge: "新着",
    sale_badge: "セール",
    hot_badge: "人気",
  }
};

// ─────── i18n Manager ───────
const I18n = {
  currentLang: 'vi',

  init() {
    const savedLang = localStorage.getItem('classichome_lang') || 'vi';
    this.setLanguage(savedLang);
  },

  setLanguage(lang) {
    if (!translations[lang]) return;
    this.currentLang = lang;
    localStorage.setItem('classichome_lang', lang);
    this.updatePage();
    this.updateLangSelector();
    document.documentElement.setAttribute('lang', lang);
  },

  t(key) {
    return translations[this.currentLang]?.[key] || translations['vi']?.[key] || key;
  },

  updatePage() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translated = this.t(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translated;
      } else {
        el.textContent = translated;
      }
    });

    // Update elements with data-i18n-html for inner HTML
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      el.innerHTML = this.t(key);
    });
  },

  updateLangSelector() {
    const langLabels = { vi: '🇻🇳 VI', en: '🇬🇧 EN', ja: '🇯🇵 JA' };
    const btnLabel = document.querySelector('.lang-btn-label');
    if (btnLabel) {
      btnLabel.textContent = langLabels[this.currentLang] || '🇻🇳 VI';
    }

    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === this.currentLang);
    });
  },

  formatPrice(price) {
    const lang = this.currentLang;
    if (lang === 'vi') {
      return new Intl.NumberFormat('vi-VN').format(price) + '₫';
    } else if (lang === 'ja') {
      return '¥' + new Intl.NumberFormat('ja-JP').format(Math.round(price / 5500));
    } else {
      return '$' + new Intl.NumberFormat('en-US', { minimumFractionDigits: 2 }).format(price / 25000);
    }
  }
};
