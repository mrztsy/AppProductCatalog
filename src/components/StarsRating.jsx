import styles from "../styles/StarsRating.module.css";

export default function StarsRating({ rate }) {
  const full = Math.floor(rate);
  const hasHalf = rate - full >= 0.5;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <span className={styles.stars}>
      {Array.from({ length: full }, (_, i) => (
        <span key={`full-${i}`} className={styles.star}>
          ★
        </span>
      ))}
      {hasHalf && <span className={styles.halfStar}>★</span>}
      {Array.from({ length: empty }, (_, i) => (
        <span key={`empty-${i}`} className={styles.star}>
          ☆
        </span>
      ))}
    </span>
  );
}
