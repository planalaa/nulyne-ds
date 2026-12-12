import { Inbox, type LucideIcon } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { FeaturedIcon } from '../FeaturedIcon';
import { cx } from '../shared/cx';
import type { EmptyStateVariantProps } from './EmptyState.variants';
import './EmptyState.css';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Handoff `icon`: shown in a FeaturedIcon brand. */
  icon?: LucideIcon;
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `hasAction`: Button primary md. */
  action?: ReactNode;
  /** Figma `surface`. */
  surface?: EmptyStateVariantProps['surface'];
}

export function EmptyState({ icon = Inbox, title, description, action, surface = 'plain', className, ...rest }: EmptyStateProps) {
  return (
    <div className={cx('nl-empty-state', `nl-empty-state--${surface}`, className)} {...rest}>
      <FeaturedIcon tone="brand" icon={icon} />
      <div className="nl-empty-state__text">
        <p className="nl-empty-state__title">{title}</p>
        {description != null && <p className="nl-empty-state__description">{description}</p>}
      </div>
      {action}
    </div>
  );
}
