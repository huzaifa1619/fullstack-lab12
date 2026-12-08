import styles from './Card.module.css';

function Card({ title, children, footer }) {
  return (
    <div className={styles.card}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div>{children}</div>
      {footer != null && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}

export default Card;
