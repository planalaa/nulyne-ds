import type { HTMLAttributes } from 'react';
import { StatusTrendDot, type StatusTrendDotProps } from '../StatusTrendDot';
import { cx } from '../shared/cx';
import './StatusTrend.css';

export interface StatusTrendProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `dots` slot: one StatusTrendDot per period, oldest first. */
  statuses: NonNullable<StatusTrendDotProps['tone']>[];
  /** Text for screen readers, e.g. "Last 3 periods: on track, delayed, on track". */
  label: string;
}

/** role="img" with the label; the dots are decorative. Order follows the reading direction (mirrors in RTL). */
export function StatusTrend({ statuses, label, className, ...rest }: StatusTrendProps) {
  return (
    <span role="img" aria-label={label} className={cx('nl-status-trend', className)} {...rest}>
      {statuses.map((tone, i) => (
        <StatusTrendDot key={i} tone={tone} />
      ))}
    </span>
  );
}
