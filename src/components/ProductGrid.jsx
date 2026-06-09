import styles from '../styles/ProductGrid.module.css'
import ProductCard from './ProductCard'
import Skeleton from './Skeleton'

export default function ProductGrid({
  products, loading, error, onRetry, onSelect, onAddToCart,
  activeCategory, resultCount
}) {
  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>

        {!loading && !error && (
          <p className={styles.meta}>
            Menampilkan <span>{resultCount}</span> produk
            {activeCategory !== 'all' && (
              <> — <span className={styles.catLabel}>{activeCategory}</span></>
            )}
          </p>
        )}

        {error ? (
          <div className={styles.error}>
            <div className={styles.errorIcon}>⚠</div>
            <div className={styles.errorTitle}>{error}</div>
            <p className={styles.errorSub}>Coba refresh halaman atau periksa koneksimu.</p>
            <button className={styles.retryBtn} onClick={onRetry}>
              Coba Lagi
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {loading
              ? Array.from({ length: 8 }).map((_, i) => (
                  <Skeleton key={i} delay={i * 0.07} />
                ))
              : products.length === 0
              ? (
                <div className={styles.empty}>
                  <div className={styles.emptyIcon}>◎</div>
                  <p>Tidak ada produk ditemukan.</p>
                  <p className={styles.emptySub}>Coba kata kunci lain atau pilih kategori berbeda.</p>
                </div>
              )
              : products.map((p, i) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    index={i}
                    onSelect={onSelect}
                    onAddToCart={onAddToCart}
                  />
                ))
            }
          </div>
        )}
      </div>
    </div>
  )
}
