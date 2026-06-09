import styles from "../styles/StarsRating.module.css";

export default function StarsRating({ rate, size }) {
  const roundedRate = Math.round(rate * 2) / 2;

  return (
    <span
      className={styles.stars}
      style={size ? { "--stars-size": size } : undefined}
      aria-label={`${roundedRate} dari 5`}
    >
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, roundedRate - i)) * 100;

        return (
          <span key={i} className={styles.star} aria-hidden="true">
            <span className={styles.empty}>{"\u2605"}</span>
            <span className={styles.filled} style={{ width: `${fill}%` }}>
              {"\u2605"}
            </span>
          </span>
        );
      })}
    </span>
  );
}
