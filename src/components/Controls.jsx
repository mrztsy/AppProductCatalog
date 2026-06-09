import styles from '../styles/Controls.module.css'

export default function Controls({ categories, activeCategory, onCategory, sort, onSort }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>
        <div className={styles.chips}>
          <button
            className={`${styles.chip} ${activeCategory === 'all' ? styles.active : ''}`}
            onClick={() => onCategory('all')}
          >
            Semua
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.chip} ${activeCategory === cat ? styles.active : ''}`}
              onClick={() => onCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.sortWrap}>
          <svg className={styles.sortIcon} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M7 12h10M11 18h2"/>
          </svg>
          <select
            className={styles.sort}
            value={sort}
            onChange={e => onSort(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="price-asc">Harga: Termurah</option>
            <option value="price-desc">Harga: Termahal</option>
            <option value="rating">Rating Tertinggi</option>
          </select>
        </div>
      </div>
    </div>
  )
}
