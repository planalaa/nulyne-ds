import { Users, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cx } from '../shared/cx';
import './SettingsLinkCard.css';

export interface SettingsLinkCardProps {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasDescription`. */
  hasDescription?: boolean;
  /** Figma `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `icon` (instance swap). */
  icon?: LucideIcon;
  /** Figma `hasAction`. Off: the whole card is one link (handoff 7 Dec). */
  hasAction?: boolean;
  /** The exposed Button (handoff). */
  action?: ReactNode;
  /** Link target when `hasAction` is off. */
  href?: string;
  className?: string;
}

export function SettingsLinkCard({ title, hasDescription = true, description, icon: Icon = Users, hasAction = true, action, href = '#', className }: SettingsLinkCardProps) {
  const content = (
    <>
      <Icon className="nl-settings-link-card__icon" aria-hidden="true" />
      <span className="nl-settings-link-card__text">
        <span className="nl-settings-link-card__title">{title}</span>
        {hasDescription && <span className="nl-settings-link-card__description">{description}</span>}
      </span>
    </>
  );
  if (!hasAction)
    return (
      <a href={href} className={cx('nl-settings-link-card', 'nl-settings-link-card--link', className)}>
        {content}
      </a>
    );
  return (
    <div className={cx('nl-settings-link-card', className)}>
      {content}
      {action}
    </div>
  );
}
