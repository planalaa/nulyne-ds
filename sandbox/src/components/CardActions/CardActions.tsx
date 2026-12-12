import { Children, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import './CardActions.css';

export interface CardActionsProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `actions` one / two: 1 Button (lg) or 2 Buttons (md). Every button fills. */
  children?: ReactNode;
}

export function CardActions({ children, className, ...rest }: CardActionsProps) {
  const count = Children.count(children);
  return (
    <div className={cx('nl-card-actions', count > 1 ? 'nl-card-actions--two' : 'nl-card-actions--one', className)} {...rest}>
      {children}
    </div>
  );
}
