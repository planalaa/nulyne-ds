import { ChevronLeft, Flag, type LucideIcon } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { FeaturedIcon, type FeaturedIconProps } from '../FeaturedIcon';
import { cx } from '../shared/cx';
import type { StatCardVariantProps } from './StatCard.variants';
import './StatCard.css';

export interface StatCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `value` / `valueAr`. Scores and percentages stay Latin. */
  value: ReactNode;
  /** Figma `hasSuffix` + `suffix` / `suffixAr`, e.g. "/ 5". */
  suffix?: ReactNode;
  /** Figma `hasIcon`: neutral = FeaturedIcon info at the top end; info = a decorative icon before the title, icon.info (default chevron-left, mirrored in RTL as Figma's chevron-right; swap it per stat, 17 Dec). */
  hasIcon?: boolean;
  icon?: LucideIcon;
  /** The FeaturedIcon's tone (an override on the exposed FeaturedIcon instance; list pages use info / success, handoff §7). */
  iconTone?: FeaturedIconProps['tone'];
  /** Figma `hasBadge`: exposed Badge after the title. */
  badge?: ReactNode;
  /** Figma `tone`. */
  tone?: StatCardVariantProps['tone'];
  /** Figma `hasTrend` + `trend` + `trendLabel` / `trendValue` (+Ar). */
  trend?: { direction: StatCardVariantProps['trend']; value: ReactNode; label: ReactNode };
}

/** Handoff §5 / §7 (19 Nov) StatCard. */
export function StatCard({ title, value, suffix, hasIcon = true, icon, iconTone = 'info', badge, tone = 'neutral', trend, className, ...rest }: StatCardProps) {
  const isInfo = tone === 'info';
  const InfoIcon = icon ?? ChevronLeft;
  return (
    <div className={cx('nl-stat-card', `nl-stat-card--${tone}`, className)} {...rest}>
      <div className="nl-stat-card__content">
        <div className="nl-stat-card__title-row">
          {isInfo && hasIcon && <InfoIcon className={cx('nl-stat-card__chevron', !icon && 'nl-stat-card__chevron--default')} aria-hidden="true" />}
          <span className="nl-stat-card__title">{title}</span>
          {badge}
        </div>
        <div className="nl-stat-card__value-row">
          <span className="nl-stat-card__value">{value}</span>
          {suffix && <span className="nl-stat-card__suffix">{suffix}</span>}
        </div>
        {trend && (
          <div className="nl-stat-card__trend">
            <span className="nl-stat-card__trend-label">{trend.label}</span>
            <span className={cx('nl-stat-card__trend-value', `nl-stat-card__trend-value--${trend.direction}`)}>{trend.value}</span>
          </div>
        )}
      </div>
      {!isInfo && hasIcon && <FeaturedIcon icon={icon ?? Flag} tone={iconTone} />}
    </div>
  );
}
