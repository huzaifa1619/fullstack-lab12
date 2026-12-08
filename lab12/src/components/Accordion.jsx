import { Children, useState } from 'react';
import styles from './Accordion.module.css';

function Accordion({ children }) {
  const items = Children.toArray(children);
  const [selection, setSelection] = useState(null);

  // Use the key to keep the same post open if another post above it is removed.
  const openIndex = selection && items[selection.index]?.key === selection.key
    ? selection.index
    : items.findIndex((child) => child.key === selection?.key);

  return (
    <div className={styles.list}>
      {items.map((child, index) => {
        const isOpen = index === openIndex;
        const panelId = `post-panel-${index}`;
        const headerId = `post-heading-${index}`;

        return (
          <div className={styles.item} key={child.key}>
            <div className={styles.row}>
              <h3 className={styles.heading}>
                <button
                  id={headerId}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setSelection(isOpen ? null : { index, key: child.key })}
                >
                  <span className={styles.chevron} aria-hidden="true" />
                  <span className={styles.title}>{child.props.title}</span>
                  {child.props.badge && <span className={styles.badge}>{child.props.badge}</span>}
                </button>
              </h3>
              {child.props.actions}
            </div>
            <div id={panelId} role="region" aria-labelledby={headerId} hidden={!isOpen}>
              {isOpen && <div className={styles.panel}>{child}</div>}
            </div>
            {child.props.error && <div className={styles.rowError}>{child.props.error}</div>}
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
