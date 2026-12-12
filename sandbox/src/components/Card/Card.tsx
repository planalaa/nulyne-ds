import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { CardVariantProps } from './Card.variants';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Figma `content` slot: CardHeader, CardText, CardMeta, CardDivider, CardProgress, CardActions. */
  children?: ReactNode;
  /** Figma `surface`: tinted = `bg.infoSubtle` (related item, handoff 7 Dec). */
  surface?: CardVariantProps['surface'];
  /** Figma `state=selected`: the open item (handoff: `aria-current="true"`). */
  isSelected?: boolean;
  /** Figma `state=disabled`. */
  isDisabled?: boolean;
}

/** Container only (handoff 12 Nov): an article; hover and focus-within show the accent border. */
export function Card({ children, surface = 'default', isSelected = false, isDisabled = false, className, ...rest }: CardProps) {
  return (
    <article
      aria-current={isSelected ? 'true' : undefined}
      aria-disabled={isDisabled || undefined}
      className={cx('nl-card', `nl-card--${surface}`, isSelected && 'nl-card--selected', isDisabled && 'nl-card--disabled', className)}
      {...rest}
    >
      {children}
    </article>
  );
}
