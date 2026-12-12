import type { LiHTMLAttributes, ReactNode } from 'react';
import { Badge } from '../Badge';
import { cx } from '../shared/cx';
import type { ActivityItemVariantProps } from './ActivityItem.variants';
import './ActivityItem.css';

export interface ActivityItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Figma `meta` / `metaAr` ("Jun 12 · Head of Department"). */
  meta?: ReactNode;
  /** Handoff: the date as `<time datetime>` (wraps the meta). */
  dateTime?: string;
  /** Figma `text` / `textAr`. */
  children?: ReactNode;
  /** Figma `changes` slot: ChangeLines (type change). */
  changes?: ReactNode;
  /** Figma `type`. */
  type?: ActivityItemVariantProps['type'];
  /** Handoff `badge`: the type Badge label for update / change ("Update"). */
  badge?: ReactNode;
}

/** An <li> in an <ol>, newest first (handoff). */
export function ActivityItem({ meta, dateTime, children, changes, type = 'comment', badge, className, ...rest }: ActivityItemProps) {
  const metaNode = dateTime ? <time dateTime={dateTime}>{meta}</time> : meta;
  return (
    <li className={cx('nl-activity-item', `nl-activity-item--${type}`, className)} {...rest}>
      {type === 'comment' ? (
        <p className="nl-activity-item__meta">{metaNode}</p>
      ) : (
        <div className="nl-activity-item__meta-row">
          <Badge tone="info">{badge}</Badge>
          <span className="nl-activity-item__meta">{metaNode}</span>
        </div>
      )}
      {type === 'change' ? <div className="nl-activity-item__changes">{changes}</div> : <p className="nl-activity-item__text">{children}</p>}
    </li>
  );
}
