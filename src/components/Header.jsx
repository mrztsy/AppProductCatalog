import styles from '../styles/Header.module.css'

export default function Header({ search, onSearch, cartCount, onCartOpen }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>

        <div className={styles.logo}>
          M<span>arca</span>
        </div>

        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </span>
          <input
            className={styles.search}
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={e => onSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearBtn} onClick={() => onSearch('')}>✕</button>
          )}
        </div>

        <button className={styles.cartBtn} onClick={onCartOpen}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <span>KERANJANG</span>
          {cartCount > 0 && (
            <span className={styles.badge}>{cartCount}</span>
          )}
        </button>

      </div>
    </header>
  )
}
