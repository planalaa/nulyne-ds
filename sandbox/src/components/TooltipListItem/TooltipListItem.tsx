import type { LiHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { TooltipListItemVariantProps } from './TooltipListItem.variants';
import './TooltipListItem.css';

export interface TooltipListItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Figma `label` / `labelAr`. */
  children?: ReactNode;
  /** Figma `tone`: the dot colour. */
  tone?: TooltipListItemVariantProps['tone'];
}

/** An <li> in the Tooltip's list. */
export function TooltipListItem({ children, tone = 'neutral', className, ...rest }: TooltipListItemProps) {
  return (
    <li className={cx('nl-tooltip-list-item', `nl-tooltip-list-item--${tone}`, className)} {...rest}>
      <span className="nl-tooltip-list-item__dot" aria-hidden="true" />
      <span className="nl-tooltip-list-item__label">{children}</span>
    </li>
  );
}
