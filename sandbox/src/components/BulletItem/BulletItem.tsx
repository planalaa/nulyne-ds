import type { LiHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { BulletItemVariantProps } from './BulletItem.variants';
import './BulletItem.css';

export interface BulletItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Figma `text` / `textAr`. */
  children?: ReactNode;
  /** Figma `tone`: the dot colour (bullet only). */
  tone?: BulletItemVariantProps['tone'];
  /** Figma `size`. */
  size?: BulletItemVariantProps['size'];
  /** Figma `type`. */
  type?: BulletItemVariantProps['type'];
  /** Figma `number` / `numberAr` ("1." / "1."), for `type="numbered"`. */
  number?: string;
}

/** An <li>; the parent provides the <ul> / <ol>. */
export function BulletItem({ children, tone = 'neutral', size = 'md', type = 'bullet', number, className, ...rest }: BulletItemProps) {
  return (
    <li className={cx('nl-bullet-item', `nl-bullet-item--${size}`, `nl-bullet-item--${tone}`, className)} {...rest}>
      {type === 'numbered' ? (
        <span className="nl-bullet-item__number">{number}</span>
      ) : (
        <span className="nl-bullet-item__marker" aria-hidden="true">
          <span className="nl-bullet-item__dot" />
        </span>
      )}
      <span className="nl-bullet-item__text">{children}</span>
    </li>
  );
}
