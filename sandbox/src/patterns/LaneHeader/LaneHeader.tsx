import { ArrowRight, Target, type LucideIcon } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { FeaturedIcon } from '../../components/FeaturedIcon';
import { cx } from '../../components/shared/cx';
import './LaneHeader.css';

export interface LaneHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr` (h3). */
  title: ReactNode;
  /** Figma `hasMeta` + `meta`, e.g. "8 of 32 goals". */
  meta?: ReactNode;
  /** Figma `hasLink`: the arrow links to the lane's page. */
  href?: string;
  linkLabel?: string;
  icon?: LucideIcon;
}

/** The header of a lane in a GanttChart: info tint, icon, title, count and an optional link. */
export function LaneHeader({ title, meta, href, linkLabel, icon = Target, className, ...rest }: LaneHeaderProps) {
  return (
    <div className={cx('nl-lane-header', className)} {...rest}>
      <FeaturedIcon icon={icon} tone="info" />
      <h3 className="nl-lane-header__title">{title}</h3>
      {meta && <span className="nl-lane-header__meta">{meta}</span>}
      {href && <a className="nl-lane-header__link" href={href} aria-label={linkLabel}><ArrowRight aria-hidden="true" /></a>}
    </div>
  );
}
