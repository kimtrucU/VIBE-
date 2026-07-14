/* =============================================
   VIBE × WHENEVER — Main JavaScript
   Cart, Search, Animations, UI
   ============================================= */

'use strict';

// =============================================
// PRODUCT DATA (mock database)
// =============================================
const PRODUCTS = [
  {
    id: 1, name: "Whenever Classic Tee", category: "tee-shirt", categoryLabel: "Áo Thun",
    price: 350000, originalPrice: 450000,
    sizes: ["S","M","L","XL","2XL"],
    images: [
      "https://cdn.hstatic.net/products/200001023102/6cd32d85-beb3-4aa9-b6c0-2ca758854a62_c0eb60aaffee49fe8e08fe823cb73a37_master.jpg",
      "https://cdn.hstatic.net/products/200001023102/d0da1ad0-e95b-4a13-8cb0-bb264a911123_54fa16780abb4641a527cb263f831ea6_master.jpg"
    ],
    badge: "sale", isFeatured: true, isNewArrival: false, isBestSeller: true,
    description: "Áo thun classic với chất liệu cotton 100% cao cấp, form dáng unisex thoải mái. Thương hiệu Whenever – phong cách tối giản, bền vững.",
    care: "Giặt máy 30°C. Không sấy. Ủi nhiệt độ thấp.",
    stock: 50
  },
  {
    id: 2, name: "Whenever Origin Hoodie", category: "sweatshirt", categoryLabel: "Áo Khoác Nỉ",
    price: 750000, originalPrice: null,
    sizes: ["S","M","L","XL"],
    images: [
      "https://cdn.hstatic.net/products/200001023102/524fb962-fa19-4f6e-861f-c0f10fccea5a_9a015b661da14376be6ff3727f063d15_master.jpg",
      "https://cdn.hstatic.net/products/200001023102/5591f7f1-637f-40e4-8aad-5cade2ccb696_42a38f08ad2940bda6d893ebdbace535_master.jpg"
    ],
    badge: "new", isFeatured: true, isNewArrival: true, isBestSeller: false,
    description: "Hoodie với chất liệu French Terry dày dặn, form oversize trendy. Logo Whenever thêu tay tỉ mỉ tại ngực trái.",
    care: "Giặt tay hoặc giặt máy chế độ nhẹ. Phơi bóng.",
    stock: 30
  },
  {
    id: 3, name: "Loungewear Set Premium", category: "loungewear", categoryLabel: "Loungewear",
    price: 890000, originalPrice: 1100000,
    sizes: ["XS","S","M","L","XL"],
    images: [
      "https://cdn.hstatic.net/products/200001023102/9b1e15cd-6e91-4b94-9883-358c0e2abc46_ced94f319c364291a8981bbe7cbab9a8_master.jpg",
      "https://cdn.hstatic.net/products/200001023102/cbe8f73d-e73b-41f1-a48f-59735988bc35_8d417931b00c4f49b9d24f817946a39a_master.jpg"
    ],
    badge: "sale", isFeatured: true, isNewArrival: false, isBestSeller: true,
    description: "Bộ loungewear 2 món: áo + quần dài. Chất liệu modal mềm mại, thoáng khí. Phù hợp mặc ở nhà và dạo phố casual.",
    care: "Giặt tay. Không vắt mạnh. Phơi phẳng.",
    stock: 20
  },
  {
    id: 4, name: "Raw Denim Shorts", category: "shorts", categoryLabel: "Quần Ngắn",
    price: 520000, originalPrice: null,
    sizes: ["28","30","32","34"],
    images: [
      "https://cdn.hstatic.net/products/200001023102/c46a37ba-85c8-4ab8-9555-69c1769b9446_05d0ca2c41054172a37b6a07e8782763_master.jpg",
      "https://cdn.hstatic.net/products/200001023102/e19c8238-5423-4347-8740-e9ba9f99ddbc_cde045c3e8da4ee18c174ff569b073f8_master.jpg"
    ],
    badge: null, isFeatured: false, isNewArrival: true, isBestSeller: false,
    description: "Quần short raw denim nguyên bản, chưa qua xử lý hóa chất. Vải denim Japan 12oz, màu sắc sẽ fade tự nhiên theo thời gian.",
    care: "Giặt ít lần. Để fade tự nhiên. Không dùng nước nóng.",
    stock: 15
  },
  {
    id: 5, name: "Whenever Bomber Jacket", category: "bomber", categoryLabel: "Bomber",
    price: 1200000, originalPrice: 1500000,
    sizes: ["S","M","L","XL"],
    images: [
      "https://cdn.hstatic.net/products/200001023102/e0c9bebd-c009-4a93-8c1e-5cdaa7c713b4_4f9de1f454cb4cfbbc014245ab1e4c64_master.jpg",
      "https://cdn.hstatic.net/products/200001023102/7ddf38e4-1af6-4ef6-aed8-e999980f03ca_2af7a973a4214291ba52f8066cdcf803_master.jpg"
    ],
    badge: "sale", isFeatured: true, isNewArrival: false, isBestSeller: true,
    description: "Áo bomber với chất liệu nylon cao cấp, lót bông ấm. Thiết kế tối giản, ribbing ở cổ, tay và gấu áo.",
    care: "Giặt khô. Không giặt máy.",
    stock: 12
  },
  {
    id: 6, name: "Cloudline Trackpant", category: "bottoms", categoryLabel: "Quần Dài",
    price: 680000, originalPrice: null,
    sizes: ["S","M","L","XL","2XL"],
    images: [
      "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=400&h=530&fit=crop",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=530&fit=crop"
    ],
    badge: "new", isFeatured: false, isNewArrival: true, isBestSeller: false,
    description: "Quần track với công nghệ Cloudline – siêu nhẹ, co giãn 4 chiều. Phù hợp luyện tập thể thao lẫn street style.",
    care: "Giặt máy 30°C. Phơi bóng.",
    stock: 45
  },
  {
    id: 7, name: "Whenever Knit Sweater", category: "knit", categoryLabel: "Áo Len",
    price: 980000, originalPrice: null,
    sizes: ["S","M","L","XL"],
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=530&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=530&fit=crop"
    ],
    badge: "new", isFeatured: true, isNewArrival: true, isBestSeller: false,
    description: "Áo len dệt thủ công với sợi merino wool Úc. Form boxy oversized, cổ tròn rộng. Mặc cả 4 mùa.",
    care: "Giặt tay với nước lạnh. Phơi phẳng ngang.",
    stock: 18
  },
  {
    id: 8, name: "Whenever Sơ Mi Linen", category: "so-mi", categoryLabel: "Sơ Mi",
    price: 590000, originalPrice: 720000,
    sizes: ["S","M","L","XL","2XL"],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e32f6b717?w=400&h=530&fit=crop",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=530&fit=crop"
    ],
    badge: "sale", isFeatured: false, isNewArrival: false, isBestSeller: true,
    description: "Sơ mi linen 100% tự nhiên, thoáng mát mùa hè. Kiểu dáng relaxed fit, có thể mặc thả ngoài quần.",
    care: "Giặt máy chế độ linen. Ủi khi còn hơi ẩm.",
    stock: 35
  },
  {
    id: 9, name: "Whenever Active Jogger", category: "whenever-active", categoryLabel: "Whenever Active",
    price: 720000, originalPrice: null,
    sizes: ["S","M","L","XL","2XL"],
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=530&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=530&fit=crop"
    ],
    badge: null, isFeatured: false, isNewArrival: true, isBestSeller: false,
    description: "Quần jogger với vải performance moisture-wicking, cạp cao co giãn. Túi kéo khóa 2 bên, logo phản quang.",
    care: "Giặt máy 30°C. Không dùng nước xả vải.",
    stock: 60
  },
  {
    id: 10, name: "Whenever Robe Coat", category: "robe-coat", categoryLabel: "Robe Coat",
    price: 1850000, originalPrice: 2200000,
    sizes: ["S","M","L","XL"],
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=530&fit=crop",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=530&fit=crop"
    ],
    badge: "sale", isFeatured: true, isNewArrival: false, isBestSeller: true,
    description: "Áo robe coat dài, chất liệu wool-blend cao cấp. Phong cách editorial, phù hợp styling trang trọng và casual sang trọng.",
    care: "Giặt khô chuyên nghiệp.",
    stock: 8
  },
  {
    id: 11, name: "Whenever Blazer Structured", category: "blazer", categoryLabel: "Áo Vest",
    price: 1350000, originalPrice: null,
    sizes: ["S","M","L","XL"],
    images: [
      "https://images.unsplash.com/photo-1594938298596-03bf4e8cc681?w=400&h=530&fit=crop",
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400&h=530&fit=crop"
    ],
    badge: null, isFeatured: false, isNewArrival: true, isBestSeller: false,
    description: "Blazer cấu trúc với đường may sắc nét. Vải tweed Italy nhập khẩu. Phù hợp mặc công sở và dự tiệc.",
    care: "Giặt khô.",
    stock: 10
  },
  {
    id: 12, name: "Handmade Tote Bag", category: "accessories", categoryLabel: "Phụ Kiện",
    price: 320000, originalPrice: null,
    sizes: ["OneSize"],
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=530&fit=crop",
      "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=400&h=530&fit=crop"
    ],
    badge: "new", isFeatured: false, isNewArrival: true, isBestSeller: false,
    description: "Túi tote handmade canvas 14oz. Quai da thật, logo Whenever dập nổi. Sức chứa lớn, phù hợp hàng ngày.",
    care: "Lau sạch bằng khăn ẩm.",
    stock: 40
  }
];

const CATEGORIES = [
  { id: "all",             label: "Tất Cả",      count: 12 },
  { id: "tee-shirt",       label: "Áo Thun",      count: 1  },
  { id: "loungewear",      label: "Loungewear",   count: 1  },
  { id: "shorts",          label: "Quần Ngắn",    count: 1  },
  { id: "sweatshirt",      label: "Áo Khoác Nỉ",  count: 1  },
  { id: "bottoms",         label: "Quần Dài",     count: 1  },
  { id: "bomber",          label: "Bomber",       count: 1  },
  { id: "blazer",          label: "Áo Vest",      count: 1  },
  { id: "knit",            label: "Áo Len",       count: 1  },
  { id: "so-mi",           label: "Sơ Mi",        count: 1  },
  { id: "accessories",     label: "Phụ Kiện",     count: 1  },
  { id: "whenever-active", label: "WH Active",    count: 1  },
  { id: "robe-coat",       label: "Robe Coat",    count: 1  }
];

// =============================================
// UTILITY FUNCTIONS
// =============================================
const formatPrice = (n) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);

const slugify = (str) =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// =============================================
// LOCAL STORAGE CART
// =============================================
const Cart = {
  KEY: 'vibe_cart',

  get() {
    try { return JSON.parse(localStorage.getItem(this.KEY)) || []; }
    catch { return []; }
  },

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    Cart.updateBadge();
    Cart.dispatchUpdate();
  },

  add(productId, size, qty = 1) {
    const items = this.get();
    const idx = items.findIndex(i => i.productId === productId && i.size === size);
    if (idx > -1) {
      items[idx].qty = Math.min(items[idx].qty + qty, 10);
    } else {
      items.push({ productId, size, qty });
    }
    this.save(items);
  },

  remove(productId, size) {
    const items = this.get().filter(i => !(i.productId === productId && i.size === size));
    this.save(items);
  },

  updateQty(productId, size, qty) {
    const items = this.get();
    const idx = items.findIndex(i => i.productId === productId && i.size === size);
    if (idx > -1) {
      if (qty <= 0) { items.splice(idx, 1); }
      else          { items[idx].qty = Math.min(qty, 10); }
    }
    this.save(items);
  },

  clear() { this.save([]); },

  count() { return this.get().reduce((s, i) => s + i.qty, 0); },

  total() {
    return this.get().reduce((s, i) => {
      const p = PRODUCTS.find(p => p.id === i.productId);
      return p ? s + p.price * i.qty : s;
    }, 0);
  },

  updateBadge() {
    const count = this.count();
    $$('.cart-badge').forEach(el => {
      el.textContent = count;
      el.classList.toggle('visible', count > 0);
    });
  },

  dispatchUpdate() {
    document.dispatchEvent(new CustomEvent('cart:updated'));
  }
};

// =============================================
// TOAST NOTIFICATIONS
// =============================================
const Toast = {
  container: null,

  init() {
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    document.body.appendChild(this.container);
  },

  show(msg, type = 'default', duration = 3000) {
    if (!this.container) this.init();
    const icons = { default: '✦', success: '✓', error: '✕' };
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.default}</span>
      <span class="toast-msg">${msg}</span>
    `;
    this.container.appendChild(t);
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('show')));
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.remove(), 400);
    }, duration);
  }
};

// =============================================
// NAVBAR
// =============================================
const Navbar = {
  init() {
    const navbar = $('.vibe-navbar');
    if (!navbar) return;

    // Scroll effect
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile hamburger
    const hamburger = $('.nav-hamburger');
    const drawer    = $('.mobile-drawer');
    const overlay   = $('.drawer-overlay');

    if (hamburger && drawer) {
      const toggle = (open) => {
        hamburger.classList.toggle('open', open);
        drawer.classList.toggle('open', open);
        overlay && overlay.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
      };
      hamburger.addEventListener('click', () => toggle(!drawer.classList.contains('open')));
      overlay && overlay.addEventListener('click', () => toggle(false));
    }

    // Search overlay
    const searchBtn   = $('.nav-search-btn');
    const searchOverlay = $('.search-overlay');
    const searchClose = $('.search-close-btn');
    const searchInput = searchOverlay && searchOverlay.querySelector('input');

    if (searchBtn && searchOverlay) {
      searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput && searchInput.focus(), 100);
      });
      const closeSearch = () => {
        searchOverlay.classList.remove('open');
        document.body.style.overflow = '';
      };
      searchClose && searchClose.addEventListener('click', closeSearch);
      searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) closeSearch();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSearch();
      });
      // Global search submit
      searchInput && searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const q = searchInput.value.trim();
          if (q) window.location.href = `pages/shop.html?q=${encodeURIComponent(q)}`;
        }
      });
    }

    // Active nav link
    const path = window.location.pathname;
    $$('.nav-link').forEach(a => {
      const href = a.getAttribute('href') || '';
      a.classList.toggle('active',
        href !== '#' && (path.endsWith(href) || (href.includes('shop') && path.includes('shop')))
      );
    });

    // Cart badge init
    Cart.updateBadge();
  }
};

// =============================================
// SCROLL ANIMATIONS
// =============================================
const Animations = {
  observer: null,

  init() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    $$('.fade-up, .stagger-children').forEach(el => this.observer.observe(el));
  },

  refresh() {
    $$('.fade-up:not(.in-view), .stagger-children:not(.in-view)')
      .forEach(el => this.observer.observe(el));
  }
};

// =============================================
// PRODUCT CARD RENDERER
// =============================================
const ProductCard = {
  render(product, options = {}) {
    const { showQuickAdd = true } = options;
    const discount = product.originalPrice
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : 0;

    const badgeHTML = product.badge ? `
      <span class="product-badge badge-${product.badge}">
        ${product.badge === 'new' ? 'New' : product.badge === 'sale' ? `-${discount}%` : product.badge}
      </span>` : '';

    const quickAddHTML = showQuickAdd ? `
      <div class="product-quick-add">
        <button class="quick-add-btn" onclick="ShopPage.quickAdd(${product.id}, event)">
          + Thêm vào giỏ
        </button>
      </div>` : '';

    const imgSrc = product.images[0] || 'https://placehold.co/400x530/1C1C1C/666666?text=VIBE';
    const img2Src = product.images[1] || imgSrc;

    const sizesHTML = product.sizes.slice(0, 4).map(s =>
      `<span class="size-chip">${s}</span>`
    ).join('') + (product.sizes.length > 4 ? '<span class="size-chip text-muted">+' + (product.sizes.length - 4) + '</span>' : '');

    const href = `product.html?id=${product.id}`;
    const isRoot = !window.location.pathname.includes('/pages/');
    const linkHref = isRoot ? `pages/${href}` : href;

    return `
      <div class="product-card fade-up" data-product-id="${product.id}" data-category="${product.category}">
        <a href="${linkHref}" class="product-img-wrap" style="display:block">
          ${badgeHTML}
          <img src="${imgSrc}" alt="${product.name}" loading="lazy"
               onerror="this.src='https://placehold.co/400x530/1C1C1C/444444?text=VIBE'">
          <img src="${img2Src}" alt="${product.name} alt" class="product-img-secondary" loading="lazy"
               onerror="this.src='https://placehold.co/400x530/1C1C1C/444444?text=VIBE'">
          ${quickAddHTML}
        </a>
        <div class="product-info">
          <div class="product-category">${product.categoryLabel}</div>
          <a href="${linkHref}">
            <div class="product-name">${product.name}</div>
          </a>
          <div class="product-price">
            <span class="price-current">${formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="price-original">${formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <div class="product-sizes-preview">${sizesHTML}</div>
        </div>
      </div>
    `;
  }
};

// =============================================
// SHOP PAGE
// =============================================
const ShopPage = {
  currentCategory: 'all',
  currentQuery: '',
  currentSort: 'default',

  init() {
    const grid = $('#products-grid');
    if (!grid) return;

    // Read URL params
    const params = new URLSearchParams(window.location.search);
    this.currentCategory = params.get('cat') || 'all';
    this.currentQuery    = params.get('q')   || '';

    // Set search input
    const si = $('#shop-search');
    if (si) si.value = this.currentQuery;

    // Category pills
    $$('.pill[data-cat]').forEach(pill => {
      pill.classList.toggle('active', pill.dataset.cat === this.currentCategory);
      pill.addEventListener('click', () => {
        this.currentCategory = pill.dataset.cat;
        $$('.pill[data-cat]').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.render();
      });
    });

    // Search
    if (si) {
      si.addEventListener('input', () => {
        this.currentQuery = si.value.trim().toLowerCase();
        this.render();
      });
    }

    // Sort
    const sortSel = $('#sort-select');
    if (sortSel) {
      sortSel.addEventListener('change', () => {
        this.currentSort = sortSel.value;
        this.render();
      });
    }

    this.render();
  },

  getFiltered() {
    let list = [...PRODUCTS];

    if (this.currentCategory !== 'all') {
      list = list.filter(p => p.category === this.currentCategory);
    }
    if (this.currentQuery) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(this.currentQuery) ||
        p.categoryLabel.toLowerCase().includes(this.currentQuery) ||
        p.description.toLowerCase().includes(this.currentQuery)
      );
    }
    switch (this.currentSort) {
      case 'price-asc':  list.sort((a,b) => a.price - b.price); break;
      case 'price-desc': list.sort((a,b) => b.price - a.price); break;
      case 'newest':     list.sort((a,b) => b.isNewArrival - a.isNewArrival); break;
      case 'best':       list.sort((a,b) => b.isBestSeller - a.isBestSeller); break;
    }
    return list;
  },

  render() {
    const grid = $('#products-grid');
    const countEl = $('#product-count');
    if (!grid) return;

    const filtered = this.getFiltered();
    if (countEl) countEl.textContent = `${filtered.length} sản phẩm`;

    if (!filtered.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:5rem 0;color:var(--text-muted)">
          <div style="font-size:3rem;margin-bottom:1rem">◯</div>
          <div style="font-size:0.75rem;letter-spacing:0.1em;text-transform:uppercase">
            Không tìm thấy sản phẩm
          </div>
        </div>`;
    } else {
      grid.innerHTML = filtered.map(p => ProductCard.render(p)).join('');
    }
    Animations.refresh();
  },

  quickAdd(productId, event) {
    event.preventDefault();
    event.stopPropagation();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const size = product.sizes[0];
    Cart.add(productId, size);
    Toast.show(`<strong>${product.name}</strong> đã thêm vào giỏ hàng`, 'success');
  }
};

// =============================================
// PRODUCT DETAIL PAGE
// =============================================
const ProductDetail = {
  product: null,
  selectedSize: null,
  qty: 1,

  init() {
    if (!$('#product-detail-root')) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    this.product = PRODUCTS.find(p => p.id === id);

    if (!this.product) {
      document.body.innerHTML = '<div style="text-align:center;padding:8rem 2rem;color:var(--text-muted)">Sản phẩm không tồn tại.</div>';
      return;
    }

    this.renderProduct();
    this.renderRelated();
    this.initGallery();
    this.initSizeSelector();
    this.initQuantity();
    this.initTabs();
    this.initAddToCart();
  },

  renderProduct() {
    const p = this.product;
    const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;

    document.title = `${p.name} — VIBE × Whenever`;

    const el = $('#product-detail-root');
    if (!el) return;

    el.innerHTML = `
      <div class="product-detail-grid">
        <!-- Gallery -->
        <div>
          <div class="gallery-main" id="gallery-main">
            <img id="gallery-main-img" src="${p.images[0] || 'https://placehold.co/600x800/1C1C1C/444?text=VIBE'}"
                 alt="${p.name}"
                 onerror="this.src='https://placehold.co/600x800/1C1C1C/444?text=VIBE'">
          </div>
          <div class="gallery-thumbs" id="gallery-thumbs">
            ${p.images.map((img, i) => `
              <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-idx="${i}" data-src="${img}">
                <img src="${img}" alt="${p.name} ${i+1}"
                     onerror="this.src='https://placehold.co/80x100/1C1C1C/444?text=VIBE'">
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Info -->
        <div class="product-detail-info">
          <div class="detail-category">${p.categoryLabel}</div>
          <h1 class="detail-name">${p.name}</h1>

          <div class="detail-price-group">
            <span class="detail-price">${formatPrice(p.price)}</span>
            ${p.originalPrice ? `
              <span class="detail-price-orig">${formatPrice(p.originalPrice)}</span>
              <span class="detail-save-badge">-${discount}%</span>
            ` : ''}
          </div>

          <div class="size-label">Kích cỡ
            <span id="selected-size-display" style="color:var(--accent);margin-left:0.5rem"></span>
          </div>
          <div class="size-selector" id="size-selector">
            ${p.sizes.map(s => `
              <button class="size-btn" data-size="${s}">${s}</button>
            `).join('')}
          </div>

          <div class="size-label">Số lượng</div>
          <div class="qty-selector">
            <button class="qty-btn" id="qty-minus">−</button>
            <input class="qty-display" id="qty-display" type="number" value="1" min="1" max="10" readonly>
            <button class="qty-btn" id="qty-plus">+</button>
          </div>

          <button class="add-to-cart-btn" id="add-to-cart-btn">
            <i class="bi bi-bag-plus"></i>
            Thêm vào giỏ hàng
          </button>
          <button class="btn-vibe btn-vibe-outline" style="width:100%;justify-content:center"
                  onclick="window.location.href='../pages/cart.html'">
            Xem giỏ hàng
          </button>

          <div class="detail-tabs">
            <div class="tab-nav">
              <button class="tab-btn active" data-tab="desc">Mô tả</button>
              <button class="tab-btn" data-tab="care">Hướng dẫn giặt</button>
            </div>
            <div class="tab-content active" id="tab-desc">
              <p>${p.description}</p>
            </div>
            <div class="tab-content" id="tab-care">
              <p>${p.care}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderRelated() {
    const el = $('#related-products');
    if (!el) return;
    const related = PRODUCTS
      .filter(p => p.id !== this.product.id && p.category === this.product.category)
      .slice(0, 4);
    if (!related.length) {
      const others = PRODUCTS.filter(p => p.id !== this.product.id).slice(0, 4);
      el.innerHTML = others.map(p => ProductCard.render(p)).join('');
    } else {
      el.innerHTML = related.map(p => ProductCard.render(p)).join('');
    }
    Animations.refresh();
  },

  initGallery() {
    document.addEventListener('click', (e) => {
      const thumb = e.target.closest('.gallery-thumb');
      if (!thumb) return;
      $$('.gallery-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const mainImg = $('#gallery-main-img');
      if (mainImg) mainImg.src = thumb.dataset.src;
    });
  },

  initSizeSelector() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.size-btn');
      if (!btn) return;
      $$('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      this.selectedSize = btn.dataset.size;
      const disp = $('#selected-size-display');
      if (disp) disp.textContent = `— ${this.selectedSize}`;
    });
  },

  initQuantity() {
    document.addEventListener('click', (e) => {
      if (e.target.closest('#qty-minus')) {
        this.qty = Math.max(1, this.qty - 1);
        this.updateQtyDisplay();
      }
      if (e.target.closest('#qty-plus')) {
        this.qty = Math.min(10, this.qty + 1);
        this.updateQtyDisplay();
      }
    });
  },

  updateQtyDisplay() {
    const el = $('#qty-display');
    if (el) el.value = this.qty;
  },

  initTabs() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      $$('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      $$('.tab-content').forEach(c => c.classList.remove('active'));
      const tab = document.getElementById(`tab-${btn.dataset.tab}`);
      if (tab) tab.classList.add('active');
    });
  },

  initAddToCart() {
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#add-to-cart-btn')) return;
      if (!this.selectedSize) {
        Toast.show('Vui lòng chọn kích cỡ', 'error');
        // Shake size selector
        const sel = $('#size-selector');
        if (sel) {
          sel.style.animation = 'none';
          sel.offsetHeight;
          sel.style.animation = 'shake 0.4s ease';
        }
        return;
      }
      const btn = $('#add-to-cart-btn');
      btn.classList.add('loading');
      btn.textContent = 'Đang thêm...';
      setTimeout(() => {
        Cart.add(this.product.id, this.selectedSize, this.qty);
        btn.classList.remove('loading');
        btn.classList.add('success');
        btn.innerHTML = '<i class="bi bi-check-lg"></i> Đã thêm vào giỏ';
        Toast.show(`<strong>${this.product.name}</strong> (${this.selectedSize}) đã thêm vào giỏ!`, 'success');
        setTimeout(() => {
          btn.classList.remove('success');
          btn.innerHTML = '<i class="bi bi-bag-plus"></i> Thêm vào giỏ hàng';
        }, 2500);
      }, 600);
    });
  }
};

// =============================================
// CART PAGE
// =============================================
const CartPage = {
  init() {
    const wrap = $('#cart-page-root');
    if (!wrap) return;
    this.render();
    document.addEventListener('cart:updated', () => this.render());
  },

  render() {
    const items = Cart.get();
    const wrap = $('#cart-page-root');
    if (!wrap) return;

    if (!items.length) {
      wrap.innerHTML = `
        <div class="empty-cart">
          <div class="empty-cart-icon">◯</div>
          <h3>Giỏ hàng của bạn đang trống</h3>
          <p style="margin-bottom:2rem;font-size:0.75rem;color:var(--text-muted)">
            Khám phá bộ sưu tập Whenever để tìm sản phẩm yêu thích
          </p>
          <a href="shop.html" class="btn-vibe btn-vibe-primary">Khám phá ngay</a>
        </div>`;
      this.updateSummary(0, 0);
      return;
    }

    const rows = items.map(item => {
      const p = PRODUCTS.find(x => x.id === item.productId);
      if (!p) return '';
      const subtotal = p.price * item.qty;
      const img = p.images[0] || 'https://placehold.co/64x80/1C1C1C/444?text=V';
      return `
        <tr>
          <td>
            <div class="cart-product-cell">
              <div class="cart-product-img">
                <img src="${img}" alt="${p.name}" onerror="this.src='https://placehold.co/64x80/1C1C1C/444?text=V'">
              </div>
              <div>
                <div class="cart-product-name">${p.name}</div>
                <div class="cart-product-meta">Size: ${item.size}</div>
              </div>
            </div>
          </td>
          <td class="hide-mobile">${formatPrice(p.price)}</td>
          <td>
            <div class="cart-qty-control">
              <button class="cart-qty-btn"
                onclick="CartPage.changeQty(${p.id},'${item.size}',${item.qty - 1})">−</button>
              <span class="cart-qty-num">${item.qty}</span>
              <button class="cart-qty-btn"
                onclick="CartPage.changeQty(${p.id},'${item.size}',${item.qty + 1})">+</button>
            </div>
          </td>
          <td class="cart-price-cell">${formatPrice(subtotal)}</td>
          <td>
            <button class="cart-remove-btn"
              onclick="CartPage.removeItem(${p.id},'${item.size}')">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        </tr>`;
    }).join('');

    wrap.innerHTML = `
      <table class="cart-table">
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th class="hide-mobile">Đơn giá</th>
            <th>Số lượng</th>
            <th>Tạm tính</th>
            <th></th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;

    const shipping = Cart.total() >= 500000 ? 0 : 30000;
    this.updateSummary(Cart.total(), shipping);
  },

  updateSummary(subtotal, shipping) {
    const subEl  = $('#summary-subtotal');
    const shipEl = $('#summary-shipping');
    const totEl  = $('#summary-total');
    if (subEl) subEl.textContent = formatPrice(subtotal);
    if (shipEl) shipEl.textContent = shipping === 0 ? 'Miễn phí' : formatPrice(shipping);
    if (totEl)  totEl.textContent  = formatPrice(subtotal + shipping);
  },

  changeQty(productId, size, qty) {
    Cart.updateQty(productId, size, qty);
  },

  removeItem(productId, size) {
    Cart.remove(productId, size);
    Toast.show('Đã xoá sản phẩm khỏi giỏ hàng');
  }
};

// =============================================
// CHECKOUT PAGE
// =============================================
const CheckoutPage = {
  init() {
    if (!$('#checkout-form')) return;

    // Render order summary
    this.renderSummary();

    // Payment option toggle
    $$('.payment-option').forEach(opt => {
      opt.addEventListener('click', () => {
        $$('.payment-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        opt.querySelector('input[type="radio"]').checked = true;
      });
    });

    // Form submit
    $('#checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.placeOrder();
    });

    // Free shipping notice
    const items = Cart.get();
    if (!items.length) {
      window.location.href = 'cart.html';
      return;
    }
  },

  renderSummary() {
    const el = $('#checkout-order-items');
    if (!el) return;
    const items = Cart.get();
    el.innerHTML = items.map(item => {
      const p = PRODUCTS.find(x => x.id === item.productId);
      if (!p) return '';
      const img = p.images[0] || 'https://placehold.co/56x72/1C1C1C/444?text=V';
      return `
        <div class="order-item">
          <div class="order-item-img">
            <img src="${img}" alt="${p.name}" onerror="this.src='https://placehold.co/56x72/1C1C1C/444?text=V'">
            <span class="order-item-qty-badge">${item.qty}</span>
          </div>
          <div style="flex:1">
            <div class="order-item-name">${p.name}</div>
            <div class="order-item-meta">Size: ${item.size}</div>
          </div>
          <div class="order-item-price">${formatPrice(p.price * item.qty)}</div>
        </div>`;
    }).join('');

    const subtotal = Cart.total();
    const shipping = subtotal >= 500000 ? 0 : 30000;
    const totalEl = $('#checkout-total');
    const subEl   = $('#checkout-subtotal');
    const shipEl  = $('#checkout-shipping');
    if (subEl)  subEl.textContent  = formatPrice(subtotal);
    if (shipEl) shipEl.textContent = shipping === 0 ? 'Miễn phí' : formatPrice(shipping);
    if (totalEl) totalEl.textContent = formatPrice(subtotal + shipping);
  },

  placeOrder() {
    const btn = $('#place-order-btn');
    btn.disabled = true;
    btn.textContent = 'Đang xử lý...';

    setTimeout(() => {
      const orderNum = 'VIBE-' + Date.now().toString().slice(-8);
      const order = {
        number: orderNum,
        items: Cart.get(),
        total: Cart.total(),
        date: new Date().toLocaleDateString('vi-VN'),
        name: $('#cust-name')?.value,
        email: $('#cust-email')?.value,
        phone: $('#cust-phone')?.value
      };
      localStorage.setItem('vibe_last_order', JSON.stringify(order));
      Cart.clear();
      window.location.href = `confirmation.html?order=${orderNum}`;
    }, 1500);
  }
};

// =============================================
// CONFIRMATION PAGE
// =============================================
const ConfirmationPage = {
  init() {
    if (!$('#confirmation-root')) return;
    const params = new URLSearchParams(window.location.search);
    const orderNum = params.get('order') || 'VIBE-XXXXXXXX';
    const order = JSON.parse(localStorage.getItem('vibe_last_order') || '{}');

    const el = $('#order-number-display');
    if (el) el.textContent = orderNum;
    const nameEl = $('#confirm-name');
    if (nameEl && order.name) nameEl.textContent = order.name;
    const totalEl = $('#confirm-total');
    if (totalEl && order.total) totalEl.textContent = formatPrice(order.total);
  }
};

// =============================================
// HOME PAGE
// =============================================
const HomePage = {
  init() {
    if (!$('#home-new-arrivals')) return;

    // New Arrivals
    const newArr = PRODUCTS.filter(p => p.isNewArrival).slice(0, 6);
    const newEl = $('#home-new-arrivals');
    if (newEl) newEl.innerHTML = newArr.map(p => ProductCard.render(p)).join('');

    // Best Sellers
    const bestEl = $('#home-bestsellers');
    const best = PRODUCTS.filter(p => p.isBestSeller).slice(0, 8);
    if (bestEl) bestEl.innerHTML = best.map(p => ProductCard.render(p)).join('');

    Animations.refresh();
  }
};

// =============================================
// GLOBAL CSS for shake animation
// =============================================
const injectGlobalStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-8px); }
      40% { transform: translateX(8px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);
};

// =============================================
// BOOTSTRAP / INIT
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  injectGlobalStyles();
  Toast.init();
  Navbar.init();
  Animations.init();
  HomePage.init();
  ShopPage.init();
  ProductDetail.init();
  CartPage.init();
  CheckoutPage.init();
  ConfirmationPage.init();
});
