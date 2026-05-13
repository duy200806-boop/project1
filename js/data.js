/* ============================================
   DATA.JS — Mock Product Data
   Dữ liệu sản phẩm mẫu — Phong cách cổ điển
   ============================================ */

const CATEGORIES = [
  { id: 'kitchen',     icon: '🍳', i18nKey: 'cat_kitchen',     count: 5 },
  { id: 'living',      icon: '🛋️', i18nKey: 'cat_living',      count: 4 },
  { id: 'bedroom',     icon: '🛏️', i18nKey: 'cat_bedroom',     count: 3 },
  { id: 'bathroom',    icon: '🚿', i18nKey: 'cat_bathroom',    count: 3 },
  { id: 'electronics', icon: '⚡', i18nKey: 'cat_electronics', count: 3 },
  { id: 'decor',       icon: '🏺', i18nKey: 'cat_decor',       count: 3 },
];

const PRODUCTS = [
  // ─── Nhà Bếp ───
  {
    id: 1,
    category: 'kitchen',
    name: { vi: 'Bộ Nồi Đồng Thau Cổ Điển', en: 'Classic Brass Cookware Set', ja: 'クラシック真鍮鍋セット' },
    price: 3500000,
    originalPrice: 4200000,
    image: 'assets/images/product-1.webp',
    rating: 4.8,
    reviewCount: 124,
    badge: 'hot',
    featured: true,
  },
  {
    id: 2,
    category: 'kitchen',
    name: { vi: 'Máy Xay Sinh Tố Retro', en: 'Retro Blender', ja: 'レトロブレンダー' },
    price: 1850000,
    originalPrice: null,
    image: 'assets/images/product-2.webp',
    rating: 4.5,
    reviewCount: 87,
    badge: 'new',
    featured: true,
  },
  {
    id: 3,
    category: 'kitchen',
    name: { vi: 'Ấm Đun Nước Đồng Vintage', en: 'Vintage Copper Kettle', ja: 'ヴィンテージ銅ケトル' },
    price: 1200000,
    originalPrice: 1500000,
    image: 'assets/images/product-3.webp',
    rating: 4.7,
    reviewCount: 56,
    badge: 'sale',
    featured: false,
  },
  {
    id: 4,
    category: 'kitchen',
    name: { vi: 'Bộ Dao Thép Damascus', en: 'Damascus Steel Knife Set', ja: 'ダマスカス鋼ナイフセット' },
    price: 4800000,
    originalPrice: null,
    image: 'assets/images/product-4.webp',
    rating: 4.9,
    reviewCount: 203,
    badge: 'hot',
    featured: true,
  },
  {
    id: 5,
    category: 'kitchen',
    name: { vi: 'Lò Nướng Mini Cổ Điển', en: 'Classic Mini Oven', ja: 'クラシックミニオーブン' },
    price: 2600000,
    originalPrice: 3100000,
    image: 'assets/images/product-5.webp',
    rating: 4.4,
    reviewCount: 45,
    badge: null,
    featured: false,
  },

  // ─── Phòng Khách ───
  {
    id: 6,
    category: 'living',
    name: { vi: 'Đèn Chùm Pha Lê Victoria', en: 'Victorian Crystal Chandelier', ja: 'ビクトリア朝クリスタルシャンデリア' },
    price: 8500000,
    originalPrice: null,
    image: 'assets/images/product-6.webp',
    rating: 4.9,
    reviewCount: 78,
    badge: 'hot',
    featured: true,
  },
  {
    id: 7,
    category: 'living',
    name: { vi: 'Kệ Sách Gỗ Óc Chó', en: 'Walnut Wood Bookshelf', ja: 'ウォールナット本棚' },
    price: 5200000,
    originalPrice: 6000000,
    image: 'assets/images/product-7.webp',
    rating: 4.6,
    reviewCount: 34,
    badge: 'sale',
    featured: true,
  },
  {
    id: 8,
    category: 'living',
    name: { vi: 'Thảm Ba Tư Dệt Tay', en: 'Hand-woven Persian Rug', ja: '手織りペルシャ絨毯' },
    price: 12000000,
    originalPrice: null,
    image: 'assets/images/product-8.webp',
    rating: 5.0,
    reviewCount: 19,
    badge: 'hot',
    featured: true,
  },
  {
    id: 9,
    category: 'living',
    name: { vi: 'Đồng Hồ Quả Lắc Cổ', en: 'Antique Pendulum Clock', ja: 'アンティーク振り子時計' },
    price: 6800000,
    originalPrice: null,
    image: 'assets/images/product-9.webp',
    rating: 4.7,
    reviewCount: 42,
    badge: null,
    featured: false,
  },

  // ─── Phòng Ngủ ───
  {
    id: 10,
    category: 'bedroom',
    name: { vi: 'Bộ Ga Giường Lụa Tơ Tằm', en: 'Silk Bedding Set', ja: 'シルク寝具セット' },
    price: 3800000,
    originalPrice: 4500000,
    image: 'assets/images/product-10.webp',
    rating: 4.8,
    reviewCount: 156,
    badge: 'sale',
    featured: true,
  },
  {
    id: 11,
    category: 'bedroom',
    name: { vi: 'Đèn Ngủ Art Deco', en: 'Art Deco Night Lamp', ja: 'アールデコナイトランプ' },
    price: 1500000,
    originalPrice: null,
    image: 'assets/images/product-11.webp',
    rating: 4.5,
    reviewCount: 67,
    badge: 'new',
    featured: false,
  },
  {
    id: 12,
    category: 'bedroom',
    name: { vi: 'Gối Lông Ngỗng Hoàng Gia', en: 'Royal Goose Down Pillow', ja: 'ロイヤルグースダウン枕' },
    price: 2200000,
    originalPrice: null,
    image: 'assets/images/product-12.webp',
    rating: 4.6,
    reviewCount: 89,
    badge: null,
    featured: false,
  },

  // ─── Phòng Tắm ───
  {
    id: 13,
    category: 'bathroom',
    name: { vi: 'Vòi Sen Đồng Giả Cổ', en: 'Antique Brass Shower Head', ja: 'アンティーク真鍮シャワーヘッド' },
    price: 2800000,
    originalPrice: 3200000,
    image: 'assets/images/product-13.webp',
    rating: 4.4,
    reviewCount: 38,
    badge: null,
    featured: false,
  },
  {
    id: 14,
    category: 'bathroom',
    name: { vi: 'Kệ Phòng Tắm Gỗ Teak', en: 'Teak Wood Bath Shelf', ja: 'チーク材バスシェルフ' },
    price: 1600000,
    originalPrice: null,
    image: 'assets/images/product-14.webp',
    rating: 4.3,
    reviewCount: 25,
    badge: 'new',
    featured: false,
  },
  {
    id: 15,
    category: 'bathroom',
    name: { vi: 'Gương Trang Trí Khung Vàng', en: 'Gold Frame Decorative Mirror', ja: 'ゴールドフレーム装飾ミラー' },
    price: 3400000,
    originalPrice: null,
    image: 'assets/images/product-15.webp',
    rating: 4.8,
    reviewCount: 52,
    badge: 'hot',
    featured: true,
  },

  // ─── Đồ Điện ───
  {
    id: 16,
    category: 'electronics',
    name: { vi: 'Máy Hút Bụi Phong Cách Retro', en: 'Retro Style Vacuum Cleaner', ja: 'レトロスタイル掃除機' },
    price: 4200000,
    originalPrice: 5000000,
    image: 'assets/images/product-16.webp',
    rating: 4.5,
    reviewCount: 93,
    badge: 'sale',
    featured: false,
  },
  {
    id: 17,
    category: 'electronics',
    name: { vi: 'Quạt Trần Cánh Gỗ Cổ Điển', en: 'Classic Wooden Ceiling Fan', ja: 'クラシック木製シーリングファン' },
    price: 5500000,
    originalPrice: null,
    image: 'assets/images/product-17.webp',
    rating: 4.7,
    reviewCount: 61,
    badge: null,
    featured: true,
  },
  {
    id: 18,
    category: 'electronics',
    name: { vi: 'Máy Lọc Không Khí Art Deco', en: 'Art Deco Air Purifier', ja: 'アールデコ空気清浄機' },
    price: 6200000,
    originalPrice: 7000000,
    image: 'assets/images/product-18.webp',
    rating: 4.6,
    reviewCount: 47,
    badge: 'new',
    featured: false,
  },

  // ─── Trang Trí ───
  {
    id: 19,
    category: 'decor',
    name: { vi: 'Bình Gốm Sứ Hoa Văn Cổ', en: 'Ancient Pattern Ceramic Vase', ja: '古代模様セラミック花瓶' },
    price: 1800000,
    originalPrice: null,
    image: 'assets/images/product-19.webp',
    rating: 4.9,
    reviewCount: 112,
    badge: 'hot',
    featured: true,
  },
  {
    id: 20,
    category: 'decor',
    name: { vi: 'Tranh Sơn Dầu Phong Cảnh', en: 'Landscape Oil Painting', ja: '風景油絵' },
    price: 7500000,
    originalPrice: null,
    image: 'assets/images/product-20.webp',
    rating: 4.8,
    reviewCount: 28,
    badge: null,
    featured: false,
  },
  {
    id: 21,
    category: 'decor',
    name: { vi: 'Đèn Nến Đồng Giả Cổ', en: 'Antique Brass Candle Holder', ja: 'アンティーク真鍮キャンドルホルダー' },
    price: 950000,
    originalPrice: 1200000,
    image: 'assets/images/product-21.webp',
    rating: 4.4,
    reviewCount: 73,
    badge: 'sale',
    featured: false,
  },
];

// Helper functions
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getProductsByCategory(categoryId) {
  return PRODUCTS.filter(p => p.category === categoryId);
}

function getFeaturedProducts() {
  return PRODUCTS.filter(p => p.featured);
}

function getProductName(product) {
  const lang = I18n.currentLang;
  return product.name[lang] || product.name['vi'];
}

function getBadgeText(badge) {
  if (!badge) return null;
  return I18n.t(badge + '_badge');
}
