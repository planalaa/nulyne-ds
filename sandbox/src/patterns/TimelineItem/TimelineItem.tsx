import type { LiHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './TimelineItem.css';

export interface TimelineItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** Figma `time` / `timeAr`. */
  time: ReactNode;
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `hasDescription` + `description`. */
  description?: ReactNode;
  /** Figma `actor` / `actorAr`. */
  actor: ReactNode;
  /** Figma `hasLineBefore` / `hasLineAfter`: the rail above and below the marker (off for the first and last item). */
  hasLineBefore?: boolean;
  hasLineAfter?: boolean;
}

/** One event in an activity timeline (li): time · rail with marker · title and description · actor. */
export function TimelineItem({ time, title, description, actor, hasLineBefore = true, hasLineAfter = true, className, ...rest }: TimelineItemProps) {
  return (
    <li className={cx('nl-timeline-item', className)} {...rest}>
      <span className="nl-timeline-item__time">{time}</span>
      <span className="nl-timeline-item__rail" aria-hidden="true">
        <span className={cx('nl-timeline-item__line', !hasLineBefore && 'nl-timeline-item__line--off')} />
        <span className="nl-timeline-item__marker"><span className="nl-timeline-item__dot" /></span>
        <span className={cx('nl-timeline-item__line', !hasLineAfter && 'nl-timeline-item__line--off')} />
      </span>
      <span className="nl-timeline-item__text">
        <span className="nl-timeline-item__title">{title}</span>
        {description && <span className="nl-timeline-item__description">{description}</span>}
      </span>
      <span className="nl-timeline-item__actor">{actor}</span>
    </li>
  );
}
