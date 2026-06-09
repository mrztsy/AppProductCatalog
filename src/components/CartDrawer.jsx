import { useEffect } from 'react'
import styles from '../styles/CartDrawer.module.css'

export default function CartDrawer({ open, cart, total, onClose, onRemove, onUpdateQty }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    if (open) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  return (
    <>
      {open && <div className={styles.backdrop} onClick={onClose} />}
      <aside className={`${styles.drawer} ${open ? styles.open : ''}`}>
        <div className={styles.header}>
          <div className={styles.title}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            Keranjang
            {cart.length > 0 && <span className={styles.count}>{cart.reduce((a,c)=>a+c.qty,0)}</span>}
          </div>
          <button className={styles.close} onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          {cart.length === 0 ? (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>🛒</div>
              <p>Keranjang masih kosong.</p>
            </div>
          ) : (
            <ul className={styles.list}>
              {cart.map(item => (
                <li key={item.id} className={styles.item}>
                  <div className={styles.itemImg}>
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className={styles.itemInfo}>
                    <div className={styles.itemTitle}>{item.title.slice(0, 45)}{item.title.length > 45 ? '…' : ''}</div>
                    <div className={styles.itemPrice}>${(item.price * item.qty).toFixed(2)}</div>
                    <div className={styles.qtyRow}>
                      <button className={styles.qtyBtn} onClick={() => onUpdateQty(item.id, -1)}>−</button>
                      <span className={styles.qty}>{item.qty}</span>
                      <button className={styles.qtyBtn} onClick={() => onUpdateQty(item.id, 1)}>+</button>
                      <button className={styles.removeBtn} onClick={() => onRemove(item.id)}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Total</span>
              <span className={styles.totalVal}>${total.toFixed(2)}</span>
            </div>
            <button className={styles.checkoutBtn}>
              Checkout (Simulasi)
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
