# Marca — Product Catalog

Aplikasi Product Catalog berbasis React + Vite menggunakan Fake Store API.

## Fitur

- **Product List** — Grid produk dengan gambar, judul, harga, rating
- **Category Filter** — Filter berdasarkan kategori dari API
- **Search** — Cari produk berdasarkan judul (real-time)
- **Sorting** — Harga termurah/termahal, rating tertinggi
- **Product Detail Modal** — Klik produk untuk detail lengkap
- **Add to Cart** — Simulasi keranjang belanja dengan Cart Drawer
- **Toast Notification** — Notifikasi saat produk ditambahkan
- **Loading Skeleton** — Animated skeleton saat data dimuat
- **Error Handling** — Pesan error + tombol retry
- **Responsive Grid** — 4 kolom → 3 → 2 → 1

## Setup

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`

## Build

```bash
npm run build
npm run preview
```

## Struktur

```
src/
├── components/
│   ├── Header.jsx / .module.css
│   ├── Controls.jsx / .module.css
│   ├── ProductGrid.jsx / .module.css
│   ├── ProductCard.jsx / .module.css
│   ├── Skeleton.jsx / .module.css
│   ├── Modal.jsx / .module.css
│   ├── CartDrawer.jsx / .module.css
│   └── Toast.jsx / .module.css
├── utils/
│   └── stars.js
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

## API

- `GET /products` — Semua produk
- `GET /products/categories` — Daftar kategori
- `GET /products/category/{category}` — Produk per kategori
