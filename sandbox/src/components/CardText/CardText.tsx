import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { CardTextVariantProps } from './CardText.variants';
import './CardText.css';

export interface CardTextProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Figma `text` / `textAr`. */
  children?: ReactNode;
  /** Figma `type`. */
  type?: CardTextVariantProps['type'];
}

export function CardText({ children, type = 'description', className, ...rest }: CardTextProps) {
  return (
    <p className={cx('nl-card-text', `nl-card-text--${type}`, className)} {...rest}>
      {children}
    </p>
  );
}
