import type { LiHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './GoalCell.css';

export interface GoalCellProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Figma `text` / `textAr`. */
  children: ReactNode;
}

/** One goal in a GoalColumn (li). */
export function GoalCell({ children, className, ...rest }: GoalCellProps) {
  return <li className={cx('nl-goal-cell', className)} {...rest}>{children}</li>;
}
