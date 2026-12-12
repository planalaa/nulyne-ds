import type { HTMLAttributes, ReactNode } from 'react';
import { Badge, type BadgeProps } from '../Badge';
import { ProgressBar } from '../ProgressBar';
import { cx } from '../shared/cx';
import './BreakdownItem.css';

export interface BreakdownItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasSubtitle`. */
  hasSubtitle?: boolean;
  /** Figma `subtitle` / `subtitleAr` ("44 questions"). */
  subtitle?: ReactNode;
  /** Handoff: the score shown in the Badge ("4.0", Latin). */
  score?: string;
  /** Handoff: Badge tone by score. */
  scoreTone?: BadgeProps['tone'];
  /** Handoff: progress 0–100 for the ProgressBar. */
  progress?: number;
}

export function BreakdownItem({ title, hasSubtitle = true, subtitle, score, scoreTone = 'info', progress = 0, className, ...rest }: BreakdownItemProps) {
  return (
    <div className={cx('nl-breakdown-item', className)} {...rest}>
      <div className="nl-breakdown-item__header">
        <div className="nl-breakdown-item__title-block">
          <span className="nl-breakdown-item__title">{title}</span>
          {hasSubtitle && <span className="nl-breakdown-item__subtitle">{subtitle}</span>}
        </div>
        {score != null && (
          <Badge tone={scoreTone}>
            <span dir="ltr">{score}</span>
          </Badge>
        )}
      </div>
      <ProgressBar value={progress} hasLabel={false} aria-label={typeof title === 'string' ? title : undefined} />
    </div>
  );
}
