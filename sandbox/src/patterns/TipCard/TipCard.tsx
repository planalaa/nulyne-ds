import { Lightbulb, type LucideIcon } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './TipCard.css';

export interface TipCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `description` / `descriptionAr`. */
  description: ReactNode;
  /** Figma `icon` (swap); default lightbulb. */
  icon?: LucideIcon;
}

/** A short tip inside a form or modal (role="note"). */
export function TipCard({ title, description, icon: Icon = Lightbulb, className, ...rest }: TipCardProps) {
  return (
    <div role="note" className={cx('nl-tip-card', className)} {...rest}>
      <div className="nl-tip-card__header">
        <Icon className="nl-tip-card__icon" aria-hidden="true" />
        <span className="nl-tip-card__title">{title}</span>
      </div>
      <p className="nl-tip-card__description">{description}</p>
    </div>
  );
}
