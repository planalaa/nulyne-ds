import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { TextInput } from '../../components/TextInput';
import { cx } from '../../components/shared/cx';
import type { ValueEntryRowVariantProps } from './ValueEntryRow.variants';
import './ValueEntryRow.css';

export interface ValueEntryRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Figma `mode`: an input (edit) or the value as text (readOnly). */
  mode?: ValueEntryRowVariantProps['mode'];
  /** Figma `label` / `labelAr` (names the input) and `hasHint` + `hint`. */
  label: ReactNode;
  hint?: ReactNode;
  /** Figma `value` (money, Latin) and its currency addon in edit mode. */
  value: string;
  currency?: string;
  onValueChange?: (value: string) => void;
  /** Figma `hasPrevious` + `previous`. */
  previous?: ReactNode;
}

/** One value to enter or read in an update form: label · input or value · previous value. */
export function ValueEntryRow({ mode = 'edit', label, hint, value, currency, onValueChange, previous, className, ...rest }: ValueEntryRowProps) {
  const id = useId();
  return (
    <div className={cx('nl-value-entry', className)} {...rest}>
      <span className="nl-value-entry__label-block"><span id={id} className="nl-value-entry__label">{label}</span>{hint && <span className="nl-value-entry__hint">{hint}</span>}</span>
      {mode === 'edit'
        ? <TextInput className="nl-value-entry__input" size="sm" hasLabel={false} aria-labelledby={id} aria-describedby={previous ? `${id}-p` : undefined} hasAddonText={!!currency} addonText={currency} value={value} onChange={(e) => onValueChange?.(e.currentTarget.value)} inputMode="decimal" />
        : <span className="nl-value-entry__value">{currency ? `${currency} ${value}` : value}</span>}
      {previous && <span id={`${id}-p`} className="nl-value-entry__previous">{previous}</span>}
    </div>
  );
}
