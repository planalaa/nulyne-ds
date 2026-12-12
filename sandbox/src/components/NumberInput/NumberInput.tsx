import { Minus, Plus } from 'lucide-react';
import { useEffect, useRef, useState, type InputHTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { NumberInputVariantProps } from './NumberInput.variants';
import './NumberInput.css';

export interface NumberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'> {
  /** Figma `value` / `valueAr` (controlled). Western digits in RTL too. */
  value?: number;
  /** Uncontrolled start value. */
  defaultValue?: number;
  /** Called with the new number. */
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Figma `size`: 32 / 36 / 40. */
  size?: NumberInputVariantProps['size'];
  /** Figma `state=disabled`. */
  disabled?: boolean;
  /** Figma `state=readOnly`: value only, no steppers. */
  readOnly?: boolean;
}

export function NumberInput({ value, defaultValue = 0, onChange, min, max, step = 1, size = 'sm', disabled = false, readOnly = false, className, ...rest }: NumberInputProps) {
  const [inner, setInner] = useState(defaultValue);
  // Built-in labels follow the field's direction. Arabic is our translation (flag for the content owner).
  const rootRef = useRef<HTMLDivElement>(null);
  const [isRtl, setIsRtl] = useState(false);
  // useEffect runs after the page has set its dir (layout effects higher up run first).
  useEffect(() => {
    if (rootRef.current) setIsRtl(getComputedStyle(rootRef.current).direction === 'rtl');
  });
  const labels = isRtl ? { decrease: 'تقليل', increase: 'زيادة' } : { decrease: 'Decrease', increase: 'Increase' };
  const current = value ?? inner;
  const set = (next: number) => {
    const clamped = Math.min(max ?? Infinity, Math.max(min ?? -Infinity, next));
    if (value === undefined) setInner(clamped);
    onChange?.(clamped);
  };
  return (
    <div ref={rootRef} className={cx('nl-number-input', `nl-number-input--${size}`, disabled && 'nl-number-input--disabled', readOnly && 'nl-number-input--readonly', className)}>
      {!readOnly && (
        // Steppers are not in the tab order: the input steps with the arrow keys (spinbutton).
        <button type="button" className="nl-number-input__step nl-number-input__step--decrease" aria-label={labels.decrease} tabIndex={-1} disabled={disabled || (min !== undefined && current <= min)} onClick={() => set(current - step)}>
          <Minus className="nl-number-input__icon" aria-hidden="true" />
        </button>
      )}
      <input
        type="number"
        inputMode="numeric"
        dir="ltr"
        className="nl-number-input__value"
        value={current}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        readOnly={readOnly}
        aria-readonly={readOnly || undefined}
        onChange={(e) => set(e.target.valueAsNumber || 0)}
        {...rest}
      />
      {!readOnly && (
        <button type="button" className="nl-number-input__step nl-number-input__step--increase" aria-label={labels.increase} tabIndex={-1} disabled={disabled || (max !== undefined && current >= max)} onClick={() => set(current + step)}>
          <Plus className="nl-number-input__icon" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
