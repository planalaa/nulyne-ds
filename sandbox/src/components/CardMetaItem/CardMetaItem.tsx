import { GalleryVerticalEnd, type LucideIcon } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { CardMetaItemVariantProps } from './CardMetaItem.variants';
import './CardMetaItem.css';

export interface CardMetaItemProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `icon` (instance swap), for `type="icon"`. */
  icon?: LucideIcon;
  /** Figma `type`. */
  type?: CardMetaItemVariantProps['type'];
  /** Figma `tone`, for `type="status"`. */
  tone?: CardMetaItemVariantProps['tone'];
}

export function CardMetaItem({ label, icon: Icon = GalleryVerticalEnd, type = 'icon', tone = 'neutral', className, ...rest }: CardMetaItemProps) {
  return (
    <span className={cx('nl-card-meta-item', `nl-card-meta-item--${type}`, type === 'status' && `nl-card-meta-item--${tone}`, className)} {...rest}>
      {type === 'icon' ? <Icon className="nl-card-meta-item__icon" aria-hidden="true" /> : <span className="nl-card-meta-item__dot" aria-hidden="true" />}
      <span className="nl-card-meta-item__label">{label}</span>
    </span>
  );
}
