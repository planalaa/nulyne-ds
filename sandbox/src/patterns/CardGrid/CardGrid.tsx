import { Children, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { CardGridVariantProps } from './CardGrid.variants';
import './CardGrid.css';

export interface CardGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `columns`: 3 (span 4) or 2 (span 6). */
  columns?: CardGridVariantProps['columns'];
  /** Figma `cards` slot: one card type per grid; each card becomes a list item. */
  children: ReactNode;
  /** Figma `hasPagination`: Pagination below, end side. */
  pagination?: ReactNode;
  /** Name of the list, e.g. "Assessments". */
  label?: string;
}

/** Handoff §7 CardGrid: a <ul> grid; in RTL the first card sits on the right. */
export function CardGrid({ columns = 3, children, pagination, label, className, ...rest }: CardGridProps) {
  return (
    <div className={cx('nl-card-grid', className)} {...rest}>
      <ul className={cx('nl-card-grid__list', `nl-card-grid__list--${columns}`)} aria-label={label}>
        {Children.map(children, (c) => <li className="nl-card-grid__item">{c}</li>)}
      </ul>
      {pagination && <div className="nl-card-grid__pagination">{pagination}</div>}
    </div>
  );
}
