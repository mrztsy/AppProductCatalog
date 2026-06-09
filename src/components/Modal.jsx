import { useEffect } from 'react'
import styles from '../styles/Modal.module.css'
import { renderStars } from '../utils/stars'

export default function Modal({ product: p, onClose, onAddToCart }) {
  // close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>

        <div className={styles.header}>
          <div className={styles.headerTag}>{p.category}</div>
          <button className={styles.close} onClick={onClose} aria-label="Tutup">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.imgWrap}>
            <img className={styles.img} src={p.image} alt={p.title} />
          </div>

          <div className={styles.info}>
            <h2 className={styles.title}>{p.title}</h2>
            <div className={styles.price}>${p.price.toFixed(2)}</div>

            <div className={styles.ratingRow}>
              <span className={styles.stars}>{renderStars(p.rating.rate)}</span>
              <span className={styles.ratingText}>
                {p.rating.rate} dari 5 &nbsp;·&nbsp; {p.rating.count} ulasan
              </span>
            </div>

            <div className={styles.divider} />
            <p className={styles.desc}>{p.description}</p>

            <button
              className={styles.addBtn}
              onClick={() => { onAddToCart(p); onClose() }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Tambah ke Keranjang
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
