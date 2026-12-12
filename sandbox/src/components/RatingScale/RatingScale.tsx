import { useId, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { RatingOption, RatingScaleContext } from '../RatingOption';
import { cx } from '../shared/cx';
import './RatingScale.css';

export interface RatingScaleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onChange'> {
  /** Figma `title` / `titleAr`: names the radiogroup. */
  title?: ReactNode;
  /** Figma `hasSummary`. */
  hasSummary?: boolean;
  /** Figma `summary` / `summaryAr` ("Selected: 5/5 – Excellent"). */
  summary?: ReactNode;
  /** Handoff: the selected value. */
  value?: number | string;
  /** Handoff: called with the new value. */
  onChange?: (value: number | string) => void;
  /** Handoff: the options. */
  options: { value: number | string; label: ReactNode }[];
}

/** role="radiogroup"; arrow keys move the selection (roving tabindex, reversed in RTL). */
export function RatingScale({ title, hasSummary = true, summary, value, onChange, options, className, ...rest }: RatingScaleProps) {
  const titleId = useId();
  const values = options.map((o) => o.value);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = Math.max(0, values.indexOf(value ?? values[0]));
    const next = (i + step + values.length) % values.length;
    onChange?.(values[next]);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  };
  return (
    <div className={cx('nl-rating-scale', className)} {...rest}>
      <p id={titleId} className="nl-rating-scale__title">
        {title}
      </p>
      <RatingScaleContext.Provider value={{ value, onChange }}>
        <div role="radiogroup" aria-labelledby={titleId} className="nl-rating-scale__choices" onKeyDown={onKey}>
          {options.map((o, i) => (
            <RatingOption key={o.value} value={o.value} label={o.label} tabIndex={value === undefined ? (i === 0 ? 0 : -1) : o.value === value ? 0 : -1} />
          ))}
        </div>
      </RatingScaleContext.Provider>
      {hasSummary && summary != null && (
        <p className="nl-rating-scale__summary" aria-live="polite">
          {summary}
        </p>
      )}
    </div>
  );
}
