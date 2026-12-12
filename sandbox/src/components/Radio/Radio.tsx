import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import '../shared/control.css';
import './Radio.css';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Figma `label` / `labelAr` (handoff: `label`). */
  label?: ReactNode;
  /** Figma `hasLabel`. */
  hasLabel?: boolean;
  /** Figma `checked`. Group radios with the native `name`. */
  checked?: boolean;
  /** Figma `state=disabled`. */
  disabled?: boolean;
}

export function Radio({ label, hasLabel = true, checked = false, disabled = false, className, onChange, ...rest }: RadioProps) {
  return (
    <label className={cx('nl-control', 'nl-radio', checked && 'nl-radio--checked', disabled && 'nl-control--disabled', className)}>
      <span className="nl-control__visual nl-radio__circle">
        <input type="radio" className="nl-control__input" checked={checked} disabled={disabled} onChange={onChange ?? (() => {})} {...rest} />
        {checked && <span className="nl-radio__dot" aria-hidden="true" />}
      </span>
      {hasLabel && label != null && <span className="nl-control__label">{label}</span>}
    </label>
  );
}
