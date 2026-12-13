import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './RatingDisplay.css';

export interface RatingDisplayProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `value` (0–5). */
  value: number;
  /** Number of dots (5 in Figma). */
  max?: number;
  /** Figma `showValue`: "N / 5" (a score, Latin digits). */
  showValue?: boolean;
  /** What is rated, for the name: "Priority 4 out of 5" (handoff). */
  label?: string;
}

/** Handoff G13 A: role="img" with one name; the dots are decorative. */
export function RatingDisplay({ value, max = 5, showValue = true, label, className, ...rest }: RatingDisplayProps) {
  const [ref, isRtl] = useIsRtl<HTMLSpanElement>();
  const name = isRtl ? `${label ? label + ' ' : ''}${value} من ${max}` : `${label ? label + ' ' : ''}${value} out of ${max}`;
  return (
    <span ref={ref} role="img" aria-label={name} className={cx('nl-rating-display', className)} {...rest}>
      <span className="nl-rating-display__dots" aria-hidden="true">
        {Array.from({ length: max }, (_, i) => <span key={i} className={cx('nl-rating-display__dot', i < value && 'nl-rating-display__dot--filled')} />)}
      </span>
      {showValue && <span className="nl-rating-display__value" aria-hidden="true">{value} / {max}</span>}
    </span>
  );
}
