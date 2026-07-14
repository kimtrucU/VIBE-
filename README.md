# VIBE × Whenever — E-Commerce Website

> Nền tảng thương mại điện tử chính thức phân phối sản phẩm **Whenever Atelier** tại Việt Nam.

---

## 🗂️ Cấu Trúc Dự Án

```
Vibe/
├── index.html                  ← Trang chủ (Homepage)
├── css/
│   └── vibe.css                ← Design system toàn bộ (dark theme)
├── js/
│   └── vibe.js                 ← Cart logic, search, animations, product data
├── pages/
│   ├── shop.html               ← Danh mục sản phẩm (search + filter + sort)
│   ├── product.html            ← Chi tiết sản phẩm (gallery, size, add to cart)
│   ├── about.html              ← Giới thiệu VIBE & Whenever
│   ├── cart.html               ← Giỏ hàng (update qty, remove, subtotal)
│   ├── checkout.html           ← Thanh toán (form + payment method)
│   └── confirmation.html       ← Xác nhận đơn hàng (confetti animation)
└── laravel/                    ← Backend Laravel (dùng khi có PHP/Composer)
    ├── app/
    │   ├── Models/             ← Category, Product, CartItem, Order, OrderItem
    │   └── Http/Controllers/   ← Home, Product, Cart, Checkout controllers
    ├── database/
    │   ├── migrations/         ← 5 migration files
    │   └── seeders/            ← CategorySeeder, ProductSeeder, DatabaseSeeder
    └── routes/
        └── web.php             ← Tất cả các routes
```

---

## 🚀 Chạy Frontend (Không cần PHP)

Mở thẳng file **`index.html`** trong trình duyệt — tất cả hoạt động ngay lập tức:

| Trang | File |
|-------|------|
| Trang chủ | `index.html` |
| Sản phẩm | `pages/shop.html` |
| Chi tiết SP | `pages/product.html?id=1` |
| Giỏ hàng | `pages/cart.html` |
| Thanh toán | `pages/checkout.html` |
| Xác nhận | `pages/confirmation.html` |
| Về chúng tôi | `pages/about.html` |

> 💡 **Tip**: Dùng Live Server trong VS Code để reload tự động.

---

## ⚙️ Cài Đặt Laravel Backend

### Yêu cầu
- PHP >= 8.2
- Composer
- MySQL >= 8.0

### Các bước

```bash
# 1. Tạo Laravel project mới
composer create-project laravel/laravel vibe-laravel

# 2. Copy các files từ thư mục laravel/ vào project
#    - app/Models/ → app/Models/
#    - app/Http/Controllers/ → app/Http/Controllers/
#    - database/migrations/ → database/migrations/
#    - database/seeders/ → database/seeders/
#    - routes/web.php → routes/web.php

# 3. Copy frontend assets vào public/
#    - css/vibe.css → public/css/vibe.css
#    - js/vibe.js → public/js/vibe.js

# 4. Cấu hình database trong .env
DB_DATABASE=vibe_db
DB_USERNAME=root
DB_PASSWORD=your_password

# 5. Tạo database
mysql -u root -p -e "CREATE DATABASE vibe_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 6. Chạy migrations & seeders
php artisan migrate --seed

# 7. Khởi động server
php artisan serve
# → http://localhost:8000
```

---

## ✨ Tính Năng

### Frontend (Hoạt động ngay)
- ✅ **Homepage** — Hero animation, Featured Collections, New Arrivals, Best Sellers
- ✅ **Shop** — Live search, category filter pills (13 danh mục), sort by price/newest/bestseller
- ✅ **Product Detail** — Image gallery, size selector, quantity picker, Add to Cart với animation
- ✅ **Cart** — LocalStorage cart, update qty, remove items, live subtotal, shipping calculation
- ✅ **Checkout** — Full form validation, 3 payment methods (COD / Bank / MoMo), order summary
- ✅ **Confirmation** — Confetti animation, order number, 4-step progress tracker
- ✅ **About** — Brand story, Whenever partnership, stats, category showcase
- ✅ **Responsive** — Mobile-first, fully responsive trên mọi màn hình
- ✅ **Dark Theme** — Editorial dark aesthetic với Whenever Gold (#FFC001) accent
- ✅ **Micro-animations** — Scroll fade-in, hover effects, toast notifications

### Backend Laravel (Sau khi cài đặt)
- ✅ 5 Migrations — categories, products, cart_items, orders, order_items
- ✅ 5 Models — với relationships, scopes, accessors
- ✅ 4 Controllers — Home, Product, Cart, Checkout
- ✅ RESTful Routes — 12 named routes
- ✅ Session-based Cart — Không cần đăng nhập
- ✅ DB Transaction — Đặt hàng an toàn với stock decrement

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#0A0A0A` |
| Card | `#1C1C1C` |
| Accent | `#FFC001` (Whenever Gold) |
| Font | Roboto Mono + Inter + Cormorant Garamond |
| Border Radius | 4px (sharp editorial) |

---

## 📦 Sản Phẩm Seeded (12 items)

| Tên | Danh mục | Giá |
|-----|----------|-----|
| Whenever Classic Tee | Áo Thun | 350,000₫ |
| Whenever Oversized Tee | Áo Thun | 390,000₫ |
| Loungewear Set Premium | Loungewear | 890,000₫ |
| Raw Denim Shorts | Quần Ngắn | 520,000₫ |
| Whenever Origin Hoodie | Áo Khoác Nỉ | 750,000₫ |
| Cloudline Trackpant | Quần Dài | 680,000₫ |
| Whenever Bomber Jacket | Bomber | 1,200,000₫ |
| Whenever Blazer Structured | Áo Vest | 1,350,000₫ |
| Whenever Knit Sweater | Áo Len | 980,000₫ |
| Whenever Sơ Mi Linen | Sơ Mi | 590,000₫ |
| Whenever Robe Coat | Robe Coat | 1,850,000₫ |
| Handmade Tote Bag | Phụ Kiện | 320,000₫ |

---

## 🛠️ Stack

- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+), Bootstrap 5.3
- **Icons**: Bootstrap Icons 1.11
- **Fonts**: Google Fonts (Roboto Mono, Inter, Cormorant Garamond)
- **Backend**: PHP 8.2+, Laravel 11, MySQL 8.0
- **Cart Storage**: localStorage (frontend) / Database Sessions (Laravel)

---

*VIBE × Whenever — Phân phối thời trang authentic Việt Nam*
