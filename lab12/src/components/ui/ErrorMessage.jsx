import Button from './Button';
import styles from './ErrorMessage.module.css';

// Shows an error. If onRetry is given, a "Try again" button appears.
function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.box} role="alert">
      <p className={styles.text}>
        <strong>Something went wrong:</strong> {message}
      </p>
      {onRetry && (
        <Button variant="danger" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;
