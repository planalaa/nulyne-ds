import { EllipsisVertical } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from '../IconButton';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { CardHeaderVariantProps } from './CardHeader.variants';
import './CardHeader.css';

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasBadge`: the exposed Badge. */
  badge?: ReactNode;
  /** Figma `hasMenu`. */
  hasMenu?: boolean;
  /** Name of the menu button; default "More actions" / "إجراءات أخرى" (our translation). */
  menuLabel?: string;
  /** Called by the menu button (opens a Menu). */
  onMenu?: () => void;
  /** Figma `badgePosition`. */
  badgePosition?: CardHeaderVariantProps['badgePosition'];
  /** Figma `size`. */
  size?: CardHeaderVariantProps['size'];
}

export function CardHeader({ title, badge, hasMenu = false, menuLabel, onMenu, badgePosition = 'below', size = 'md', className, ...rest }: CardHeaderProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  return (
    // A div, not <header>: outside an article a header becomes a page banner landmark (axe, 12 Dec).
    <div ref={ref} className={cx('nl-card-header', `nl-card-header--${size}`, className)} {...rest}>
      <div className="nl-card-header__row">
        <h3 className="nl-card-header__title">{title}</h3>
        {badgePosition === 'end' && badge}
        {hasMenu && <IconButton variant="ghost" size="sm" icon={EllipsisVertical} aria-label={menuLabel ?? (isRtl ? 'إجراءات أخرى' : 'More actions')} aria-haspopup="menu" onClick={onMenu} />}
      </div>
      {badgePosition === 'below' && badge && <div className="nl-card-header__badge">{badge}</div>}
    </div>
  );
}
