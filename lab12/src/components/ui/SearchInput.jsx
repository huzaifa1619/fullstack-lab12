import styles from './SearchInput.module.css';

function SearchInput({ value, onChange, label, placeholder, type = 'search' }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

export default SearchInput;
