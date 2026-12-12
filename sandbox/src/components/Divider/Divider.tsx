import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { DividerVariantProps } from './Divider.variants';
import './Divider.css';

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  /** Figma `orientation`. */
  orientation?: DividerVariantProps['orientation'];
}

export function Divider({ orientation = 'horizontal', className, ...rest }: DividerProps) {
  if (orientation === 'vertical') return <div role="separator" aria-orientation="vertical" className={cx('nl-divider', 'nl-divider--vertical', className)} {...rest} />;
  return <hr className={cx('nl-divider', 'nl-divider--horizontal', className)} {...rest} />;
}
