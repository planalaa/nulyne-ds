import { useIsRtl } from '../../components/shared/useIsRtl';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Badge } from '../../components/Badge';
import { FeaturedIcon, type FeaturedIconProps } from '../../components/FeaturedIcon';
import { cx } from '../../components/shared/cx';
import type { PanelVariantProps } from './Panel.variants';
import './Panel.css';

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `hasHeader` + `title` / `titleAr`: the section's <h2>. Without it, name the section with `aria-label`. */
  title?: ReactNode;
  /** Figma `hasDescription` + `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `hasActions` + `actions` slot: on the end of the header. */
  actions?: ReactNode;
  /** Figma `hasNumber`: numbered form sections (Badge subtle info before the title). Latin, like every number (Mustafa #23). */
  number?: number;
  /** Figma `hasIcon` (20 Dec): a FeaturedIcon before the title, after the number. */
  icon?: LucideIcon;
  /** The FeaturedIcon's tone (override on the exposed instance). */
  tone?: FeaturedIconProps['tone'];
  /** Figma `density`: compact = data (space.md), comfortable = forms and details (space.lg). */
  density?: PanelVariantProps['density'];
  /** Figma `content` slot. */
  children?: ReactNode;
}

/** Handoff §7 Panel: a page section (`<section>`), never clickable, never nested. */
export function Panel({ title, description, actions, number, icon, tone = 'info', density = 'compact', children, className, ...rest }: PanelProps) {
  const id = useId();
  const [ref, isRtl] = useIsRtl<HTMLElement>();
  return (
    <section ref={ref} aria-labelledby={title ? id : undefined} className={cx('nl-panel', `nl-panel--${density}`, className)} {...rest}>
      {title && (
        <div className="nl-panel__header">
          <div className="nl-panel__title-block">
            <div className="nl-panel__title-row">
              {number != null && <Badge tone="info" aria-hidden="true">{number}</Badge>}
              {icon && <FeaturedIcon icon={icon} tone={tone} />}
              <h2 id={id} className="nl-panel__title">{title}</h2>
            </div>
            {description && <p className="nl-panel__description">{description}</p>}
          </div>
          {actions && <div className="nl-panel__actions">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
