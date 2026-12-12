import { BellOff } from 'lucide-react';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { EmptyState } from '../EmptyState';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { NotificationPanelVariantProps } from './NotificationPanel.variants';
import './NotificationPanel.css';

export interface NotificationPanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr`; default "Notifications" / "الإشعارات". */
  title?: ReactNode;
  /** Figma `list` slot: NotificationItems (each an li). */
  children?: ReactNode;
  /** Figma `content`: list, or the empty state. */
  content?: NotificationPanelVariantProps['content'];
  /** "Mark all as read" (a button, list only). */
  onMarkAllRead?: () => void;
  /** "View all notifications" link target. */
  viewAllHref?: string;
}

/** Handoff §5 TopBar notification panel: header (title.sm + Mark all as read), list or empty state, footer link. */
export function NotificationPanel({ title, children, content = 'list', onMarkAllRead, viewAllHref = '#', className, ...rest }: NotificationPanelProps) {
  const [ref, isRtl] = useIsRtl<HTMLElement>();
  const id = useId();
  const l = isRtl
    ? { title: 'الإشعارات', markAll: 'تحديد الكل كمقروء', viewAll: 'عرض كل الإشعارات', empty: 'لا جديد لديك' }
    : { title: 'Notifications', markAll: 'Mark all as read', viewAll: 'View all notifications', empty: "You're all caught up" };
  return (
    <section ref={ref} aria-labelledby={id} className={cx('nl-notification-panel', className)} {...rest}>
      <div className="nl-notification-panel__header">
        <h2 id={id} className="nl-notification-panel__title">{title ?? l.title}</h2>
        {content === 'list' && <button type="button" className="nl-notification-panel__mark-all" onClick={onMarkAllRead}>{l.markAll}</button>}
      </div>
      {content === 'list' ? <ul className="nl-notification-panel__list">{children}</ul> : <EmptyState icon={BellOff} title={l.empty} />}
      <div className="nl-notification-panel__footer">
        <a className="nl-notification-panel__view-all" href={viewAllHref}>{l.viewAll}</a>
      </div>
    </section>
  );
}
