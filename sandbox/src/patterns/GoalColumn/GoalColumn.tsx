import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './GoalColumn.css';

export interface GoalColumnProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `goals` slot: GoalCells. */
  children: ReactNode;
  /** The pillar these goals belong to (names the list). */
  label?: string;
}

/** Handoff §18 GoalColumn: capital and base 8 high bg.brand (160), goals 144 wide on bg.surface. Columns in a row stretch to the tallest. */
export function GoalColumn({ children, label, className, ...rest }: GoalColumnProps) {
  return (
    <div className={cx('nl-goal-column', className)} {...rest}>
      <span className="nl-goal-column__cap" aria-hidden="true" />
      <ul className="nl-goal-column__goals" aria-label={label}>{children}</ul>
      <span className="nl-goal-column__cap" aria-hidden="true" />
    </div>
  );
}
