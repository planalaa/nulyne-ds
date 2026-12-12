import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import '../shared/control.css';
import './Toggle.css';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Figma `label` / `labelAr` (handoff: `label`). */
  label?: ReactNode;
  /** Figma `hasLabel`. */
  hasLabel?: boolean;
  /** Figma `checked`. */
  checked?: boolean;
  /** Figma `state=disabled`. */
  disabled?: boolean;
}

export function Toggle({ label, hasLabel = true, checked = false, disabled = false, className, onChange, ...rest }: ToggleProps) {
  return (
    <label className={cx('nl-control', 'nl-toggle', checked && 'nl-toggle--checked', disabled && 'nl-control--disabled', className)}>
      <span className="nl-control__visual nl-toggle__track">
        <input type="checkbox" role="switch" className="nl-control__input" checked={checked} disabled={disabled} onChange={onChange ?? (() => {})} {...rest} />
        <span className="nl-toggle__knob" aria-hidden="true" />
      </span>
      {hasLabel && label != null && <span className="nl-control__label">{label}</span>}
    </label>
  );
}
