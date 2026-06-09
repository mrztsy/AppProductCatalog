import styles from '../styles/Skeleton.module.css'

export default function Skeleton({ delay = 0 }) {
  return (
    <div className={styles.card} style={{ animationDelay: `${delay}s` }}>
      <div className={styles.img} />
      <div className={styles.body}>
        <div className={styles.line} style={{ width: '45%', height: '10px' }} />
        <div className={styles.line} />
        <div className={styles.line} style={{ width: '75%' }} />
        <div className={styles.row}>
          <div className={styles.line} style={{ width: '35%', height: '16px' }} />
          <div className={styles.line} style={{ width: '30%', height: '10px' }} />
        </div>
        <div className={styles.line} style={{ height: '30px', marginTop: '0.3rem' }} />
      </div>
    </div>
  )
}
