import { useState } from 'react'
import styles from '../styles/Controls.module.css'

const ratingOptions = [
  { value: '', label: 'Semua' },
  { value: '4', label: '4+' },
  { value: '3', label: '3+' },
  { value: '2', label: '2+' },
  { value: '1', label: '1+' },
]

export default function Controls({
  categories,
  activeCategory,
  onCategory,
  sort,
  onSort,
  priceRange,
  onPriceRange,
  minRating,
  onMinRating,
}) {
  const hasPriceRange = priceRange.min !== '' || priceRange.max !== ''
  const [ratingOpen, setRatingOpen] = useState(false)
  const selectedRating = ratingOptions.find(option => option.value === minRating) ?? ratingOptions[0]

  const updatePriceRange = (key, value) => {
    onPriceRange(prev => ({ ...prev, [key]: value }))
  }

  const selectRating = (value) => {
    onMinRating(value)
    setRatingOpen(false)
  }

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

        <div className={styles.priceWrap}>
          <span className={styles.priceLabel}>Harga</span>
          <input
            className={styles.priceInput}
            type="number"
            min="0"
            step="1"
            inputMode="decimal"
            placeholder="Min"
            value={priceRange.min}
            onChange={e => updatePriceRange('min', e.target.value)}
            aria-label="Harga minimum"
          />
          <span className={styles.priceDash}>-</span>
          <input
            className={styles.priceInput}
            type="number"
            min="0"
            step="1"
            inputMode="decimal"
            placeholder="Max"
            value={priceRange.max}
            onChange={e => updatePriceRange('max', e.target.value)}
            aria-label="Harga maksimum"
          />
          {hasPriceRange && (
            <button
              className={styles.priceReset}
              type="button"
              onClick={() => onPriceRange({ min: '', max: '' })}
              aria-label="Reset filter harga"
            >
              Reset
            </button>
          )}
        </div>

        <div className={styles.ratingWrap}>
          <span className={styles.ratingLabel}>Rating</span>
          <div
            className={styles.ratingField}
            onBlur={e => {
              if (!e.currentTarget.contains(e.relatedTarget)) setRatingOpen(false)
            }}
          >
            <button
              className={styles.ratingButton}
              type="button"
              onClick={() => setRatingOpen(open => !open)}
              aria-haspopup="listbox"
              aria-expanded={ratingOpen}
            >
              {selectedRating.value && <span className={styles.ratingStar}>★</span>}
              <span>{selectedRating.label}</span>
              <svg className={styles.ratingChevron} width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {ratingOpen && (
              <div className={styles.ratingMenu} role="listbox">
                {ratingOptions.map(option => (
                  <button
                    key={option.value || 'all'}
                    className={`${styles.ratingOption} ${option.value === minRating ? styles.ratingOptionActive : ''}`}
                    type="button"
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => selectRating(option.value)}
                    role="option"
                    aria-selected={option.value === minRating}
                  >
                    {option.value && <span className={styles.ratingStar}>★</span>}
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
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
