import { useState, useEffect, useCallback, useRef } from 'react'
import axios from 'axios'
import Header     from './components/Header'
import Controls   from './components/Controls'
import ProductGrid from './components/ProductGrid'
import Modal      from './components/Modal'
import Toast      from './components/Toast'
import CartDrawer from './components/CartDrawer'

const BASE = 'https://fakestoreapi.com'
let _toastId = 0

export default function App() {
  // ── Data state ──────────────────────────────────────────
  const [products,   setProducts]   = useState([])
  const [categories, setCategories] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)

  // ── UI state ────────────────────────────────────────────
  const [activeCategory, setActiveCategory] = useState('all')
  const [search,         setSearch]         = useState('')
  const [sort,           setSort]           = useState('default')
  const [selected,       setSelected]       = useState(null)
  const [cartOpen,       setCartOpen]       = useState(false)

  // ── Cart state ──────────────────────────────────────────
  const [cart,   setCart]   = useState([])
  const [toasts, setToasts] = useState([])

  const didFetch = useRef(false)

  // ── Fetch ────────────────────────────────────────────────
  const fetchProducts = useCallback(async (category = 'all', cats = null) => {
    setLoading(true)
    setError(null)
    try {
      const productUrl = category === 'all'
        ? `${BASE}/products`
        : `${BASE}/products/category/${encodeURIComponent(category)}`

      const requests = [axios.get(productUrl)]
      if (!cats) requests.push(axios.get(`${BASE}/products/categories`))

      const results = await Promise.all(requests)
      setProducts(results[0].data)
      if (!cats) setCategories(results[1].data)
    } catch {
      setError('Gagal memuat produk. Periksa koneksi internetmu.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (didFetch.current) return
    didFetch.current = true
    fetchProducts('all', null)
  }, [fetchProducts])

  // ── Category change ──────────────────────────────────────
  const handleCategory = useCallback((cat) => {
    setActiveCategory(cat)
    setSearch('')
    fetchProducts(cat, categories)
  }, [categories, fetchProducts])

  // ── Cart ─────────────────────────────────────────────────
  const addToCart = useCallback((product, e) => {
    e?.stopPropagation()
    setCart(prev => {
      const existing = prev.find(c => c.id === product.id)
      return existing
        ? prev.map(c => c.id === product.id ? { ...c, qty: c.qty + 1 } : c)
        : [...prev, { ...product, qty: 1 }]
    })
    const id = ++_toastId
    setToasts(prev => [...prev, {
      id,
      type: 'success',
      msg: `Ditambahkan ke keranjang`,
      sub: product.title.slice(0, 38) + (product.title.length > 38 ? '…' : ''),
    }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3200)
  }, [])

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(c => c.id !== id))
  }, [])

  const updateQty = useCallback((id, delta) => {
    setCart(prev => prev
      .map(c => c.id === id ? { ...c, qty: c.qty + delta } : c)
      .filter(c => c.qty > 0)
    )
  }, [])

  const cartCount = cart.reduce((a, c) => a + c.qty, 0)
  const cartTotal = cart.reduce((a, c) => a + c.price * c.qty, 0)

  // ── Filtered + sorted products ───────────────────────────
  const displayed = products
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating')     return b.rating.rate - a.rating.rate
      return 0
    })

  return (
    <>
      <Header
        search={search}
        onSearch={setSearch}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />

      <Controls
        categories={categories}
        activeCategory={activeCategory}
        onCategory={handleCategory}
        sort={sort}
        onSort={setSort}
      />

      <main className="app-main">
        <ProductGrid
          products={displayed}
          loading={loading}
          error={error}
          onRetry={() => fetchProducts(activeCategory, categories)}
          onSelect={setSelected}
          onAddToCart={addToCart}
          activeCategory={activeCategory}
          resultCount={displayed.length}
        />
      </main>

      {selected && (
        <Modal
          product={selected}
          onClose={() => setSelected(null)}
          onAddToCart={addToCart}
        />
      )}

      <CartDrawer
        open={cartOpen}
        cart={cart}
        total={cartTotal}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
      />

      <Toast toasts={toasts} />
    </>
  )
}
