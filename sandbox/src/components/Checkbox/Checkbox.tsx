import { Check, Minus } from 'lucide-react';
import { useEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import '../shared/control.css';
import './Checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked'> {
  /** Figma `label` / `labelAr` (handoff: `label`). */
  label?: ReactNode;
  /** Figma `hasLabel`. Without a visible label, pass `aria-label`. */
  hasLabel?: boolean;
  /** Figma `checked`: false, true or 'indeterminate' (§19.1). */
  checked?: boolean | 'indeterminate';
  /** Figma `state=disabled`. */
  disabled?: boolean;
}

export function Checkbox({ label, hasLabel = true, checked = false, disabled = false, className, onChange, ...rest }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  const indeterminate = checked === 'indeterminate';
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  const Mark = indeterminate ? Minus : checked ? Check : null;
  return (
    <label className={cx('nl-control', 'nl-checkbox', checked !== false && 'nl-checkbox--checked', disabled && 'nl-control--disabled', className)}>
      <span className="nl-control__visual nl-checkbox__box">
        <input ref={ref} type="checkbox" className="nl-control__input" checked={checked === true} disabled={disabled} onChange={onChange ?? (() => {})} {...rest} />
        {Mark && <Mark className="nl-checkbox__mark" aria-hidden="true" />}
      </span>
      {hasLabel && label != null && <span className="nl-control__label">{label}</span>}
    </label>
  );
}
