import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { CardMetaVariantProps } from './CardMeta.variants';
import './CardMeta.css';

export interface CardMetaProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma item1–3 (+ hasThirdItem): CardMetaItems. */
  children?: ReactNode;
  /** Figma `layout`. */
  layout?: CardMetaVariantProps['layout'];
}

export function CardMeta({ children, layout = 'row', className, ...rest }: CardMetaProps) {
  return (
    <div className={cx('nl-card-meta', `nl-card-meta--${layout}`, className)} {...rest}>
      {children}
    </div>
  );
}
