import styles from "../styles/ProductCard.module.css";
import StarsRating from "./StarsRating";

export default function ProductCard({
  product: p,
  index,
  onSelect,
  onAddToCart,
}) {
  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${Math.min(index, 11) * 0.055}s` }}
      onClick={() => onSelect(p)}
    >
      <div className={styles.imgWrap}>
        <img
          className={styles.img}
          src={p.image}
          alt={p.title}
          loading="lazy"
        />
      </div>

      <div className={styles.body}>
        <div className={styles.tag}>{p.category}</div>
        <div className={styles.title}>{p.title}</div>

        <div className={styles.row}>
          <div className={styles.price}>${p.price.toFixed(2)}</div>
          <div className={styles.rating}>
            <StarsRating rate={p.rating.rate} />
            <span className={styles.ratingCount}>({p.rating.count})</span>
          </div>
        </div>

        <button className={styles.addBtn} onClick={(e) => onAddToCart(p, e)}>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
}
