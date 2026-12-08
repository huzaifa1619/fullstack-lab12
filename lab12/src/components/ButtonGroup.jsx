import { Children, cloneElement, isValidElement } from 'react';
import Button from './ui/Button';

function ButtonGroup({ size, variant, children, label }) {
  const sharedProps = { size };
  if (variant !== undefined) sharedProps.variant = variant;

  return (
    <div className="button-group" role="group" aria-label={label}>
      {Children.map(children, (child) =>
        isValidElement(child) && child.type === Button ? cloneElement(child, sharedProps) : child,
      )}
    </div>
  );
}

export default ButtonGroup;
