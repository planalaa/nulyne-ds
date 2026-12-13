import { Children, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './StatRow.css';

export interface StatRowProps extends HTMLAttributes<HTMLUListElement> {
  /** StatCards (Figma `count` = how many: 3 → span 4, 4 → span 3, 5 → repeat(5), 6 → span 2). */
  children: ReactNode;
}

/** Handoff §7 StatRow: a <ul> of StatCards on the content grid. */
export function StatRow({ children, className, ...rest }: StatRowProps) {
  const n = Children.count(children);
  return (
    <ul className={cx('nl-stat-row', `nl-stat-row--${n}`, className)} {...rest}>
      {Children.map(children, (c) => <li className="nl-stat-row__item">{c}</li>)}
    </ul>
  );
}
