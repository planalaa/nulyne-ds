import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { StatusTrendDotVariantProps } from './StatusTrendDot.variants';
import './StatusTrendDot.css';

export interface StatusTrendDotProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `tone`. */
  tone?: StatusTrendDotVariantProps['tone'];
}

/** Decorative: StatusTrend gives the text. */
export function StatusTrendDot({ tone = 'success', className, ...rest }: StatusTrendDotProps) {
  return <span aria-hidden="true" className={cx('nl-status-trend-dot', `nl-status-trend-dot--${tone}`, className)} {...rest} />;
}
