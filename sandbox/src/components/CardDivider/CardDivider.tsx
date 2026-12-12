import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { CardDividerVariantProps } from './CardDivider.variants';
import './CardDivider.css';

export interface CardDividerProps extends HTMLAttributes<HTMLHRElement> {
  /** Figma `variant` (§19.4: `style` → `variant`). */
  variant?: CardDividerVariantProps['variant'];
}

export function CardDivider({ variant = 'solid', className, ...rest }: CardDividerProps) {
  return <hr className={cx('nl-card-divider', `nl-card-divider--${variant}`, className)} {...rest} />;
}
