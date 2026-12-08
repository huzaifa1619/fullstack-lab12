import styles from './Button.module.css';

function Button({ variant = 'primary', size = 'md', children, ...rest }) {
  return (
    <button type="button" className={`${styles.button} ${styles[variant]} ${styles[size]}`} {...rest}>
      {children}
    </button>
  );
}

export default Button;
