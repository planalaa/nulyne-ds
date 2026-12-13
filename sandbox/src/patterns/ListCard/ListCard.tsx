import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { ListCardVariantProps } from './ListCard.variants';
import './ListCard.css';

export interface ListCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `hasTitle` + `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `items` slot: BulletItems (li). */
  children: ReactNode;
  /** Figma `tone`: the tinted fill (and the bullets' tone, set on the BulletItems). */
  tone?: ListCardVariantProps['tone'];
  /** Figma `surface`. */
  surface?: ListCardVariantProps['surface'];
}

/** A titled list of BulletItems. */
export function ListCard({ title, children, tone = 'neutral', surface = 'card', className, ...rest }: ListCardProps) {
  return (
    <div className={cx('nl-list-card', `nl-list-card--${surface}`, `nl-list-card--${tone}`, className)} {...rest}>
      {title && <h3 className="nl-list-card__title">{title}</h3>}
      <ul className="nl-list-card__items">{children}</ul>
    </div>
  );
}
