import { Flag, type LucideIcon } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { FeaturedIconVariantProps } from './FeaturedIcon.variants';
import './FeaturedIcon.css';

export interface FeaturedIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `icon` (instance swap). */
  icon?: LucideIcon;
  /** Figma `tone`. */
  tone?: FeaturedIconVariantProps['tone'];
}

/** Icon in a tinted square (helper set, Data display 142:104). Decorative: aria-hidden (handoff). */
export function FeaturedIcon({ icon: Icon = Flag, tone = 'info', className, ...rest }: FeaturedIconProps) {
  return (
    <span aria-hidden="true" className={cx('nl-featured-icon', `nl-featured-icon--${tone}`, className)} {...rest}>
      <Icon className="nl-featured-icon__icon" />
    </span>
  );
}
