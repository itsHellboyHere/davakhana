import styles from './StockLabel.module.css';

export function StockLabel({ stock }: { stock: number }) {
  if (stock === 0) return <span className={styles.out}>Out of stock</span>;
  if (stock <= 10) return <span className={styles.low}>Only {stock} left</span>;
  return <span className={styles.ok}>In stock</span>;
}
