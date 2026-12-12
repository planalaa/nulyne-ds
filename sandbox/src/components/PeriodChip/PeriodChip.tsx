import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { PeriodChipVariantProps } from './PeriodChip.variants';
import './PeriodChip.css';

export interface PeriodChipProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `label` / `labelAr` ("Jan"). */
  label?: ReactNode;
  /** Figma `date` / `dateAr` ("31 Jan"). */
  date?: ReactNode;
  /** Figma `status`. */
  status?: PeriodChipVariantProps['status'];
  /** Figma `hasDraft`: a draft dot in the top end corner. */
  hasDraft?: boolean;
  /** Figma `hasCount`. */
  hasCount?: boolean;
  /** Figma `count` / `countAr`. */
  count?: string;
}

export function PeriodChip({ label, date, status = 'published', hasDraft = false, hasCount = false, count, className, ...rest }: PeriodChipProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  return (
    <div ref={ref} className={cx('nl-period-chip', `nl-period-chip--${status}`, className)} {...rest}>
      <span className="nl-period-chip__label">{label}</span>
      <span className="nl-period-chip__date">{date}</span>
      {/* Arabic "مسودة" is our translation. */}
      {hasDraft && <span className="nl-period-chip__draft" role="img" aria-label={isRtl ? 'مسودة' : 'Draft'} />}
      {hasCount && <span className="nl-period-chip__count">{count}</span>}
    </div>
  );
}
