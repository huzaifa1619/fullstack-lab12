import styles from './Spinner.module.css';

function Spinner({ label = 'Loading...' }) {
  return (
    <div className={styles.wrapper} role="status">
      <div className={styles.circle} />
      <span>{label}</span>
    </div>
  );
}

export default Spinner;
