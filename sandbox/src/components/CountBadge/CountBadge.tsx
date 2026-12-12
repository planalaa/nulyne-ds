import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { CountBadgeVariantProps } from './CountBadge.variants';
import './CountBadge.css';

export interface CountBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `count`. Numbers above 9 show "9+"; 0 renders nothing (handoff). */
  count?: number | string;
  /** Figma `type`. */
  type?: CountBadgeVariantProps['type'];
}

/** Decorative inside the bell IconButton; the button's aria-label says the count. */
export function CountBadge({ count, type = 'count', className, ...rest }: CountBadgeProps) {
  if (type === 'count' && (count === 0 || count === '0')) return null;
  const text = typeof count === 'number' && count > 9 ? '9+' : count;
  return (
    <span aria-hidden="true" className={cx('nl-count-badge', `nl-count-badge--${type}`, className)} {...rest}>
      {type === 'count' ? text : null}
    </span>
  );
}
