import { createContext, useContext, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import './RatingOption.css';

/** Provided by RatingScale (batch 5): the selected value. */
export interface RatingScaleContextValue {
  value?: string | number;
  onChange?: (value: string | number) => void;
}
export const RatingScaleContext = createContext<RatingScaleContextValue | null>(null);

export interface RatingOptionProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  /** Figma `value`: shown in the tile; identifies the option. */
  value: string | number;
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
}

export function RatingOption({ value, label, className, onClick, type = 'button', ...rest }: RatingOptionProps) {
  const scale = useContext(RatingScaleContext);
  const isSelected = scale?.value === value;
  return (
    <button
      type={type}
      role="radio"
      aria-checked={isSelected}
      className={cx('nl-rating-option', isSelected && 'nl-rating-option--selected', className)}
      onClick={(e) => {
        scale?.onChange?.(value);
        onClick?.(e);
      }}
      {...rest}
    >
      <span className="nl-rating-option__tile">
        <span className="nl-rating-option__value" dir="ltr">
          {value}
        </span>
      </span>
      {/* The space keeps the accessible name readable ("5 Excellent", keyboard test 12 Dec); flex ignores it. */}
      {label != null && ' '}
      {label != null && <span className="nl-rating-option__label">{label}</span>}
    </button>
  );
}
