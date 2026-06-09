import styles from '../styles/Toast.module.css'

export default function Toast({ toasts }) {
  if (!toasts.length) return null
  return (
    <div className={styles.wrap}>
      {toasts.map(t => (
        <div key={t.id} className={styles.toast}>
          <div className={styles.icon}>✓</div>
          <div className={styles.text}>
            <div className={styles.msg}>{t.msg}</div>
            {t.sub && <div className={styles.sub}>{t.sub}</div>}
          </div>
        </div>
      ))}
    </div>
  )
}
