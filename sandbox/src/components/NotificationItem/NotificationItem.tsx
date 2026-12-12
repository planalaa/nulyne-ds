import { ClipboardCheck, type LucideIcon } from 'lucide-react';
import type { LiHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import { VisuallyHidden } from '../shared/VisuallyHidden';
import type { NotificationItemVariantProps } from './NotificationItem.variants';
import './NotificationItem.css';

export interface NotificationItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `message` / `messageAr`. */
  message?: ReactNode;
  /** Figma `time` / `timeAr` (relative time). */
  time?: ReactNode;
  /** Handoff: the exact date on the <time> (dateTime, and shown as its title). */
  dateTime?: string;
  /** Figma `icon` (instance swap). */
  icon?: LucideIcon;
  /** Figma `state`: unread / read (data state). */
  state?: NotificationItemVariantProps['state'];
  /** Figma `tone` (§19.4: `type` → `tone`): the icon circle colour. */
  tone?: NotificationItemVariantProps['tone'];
  /** Handoff: the item is a link. */
  href?: string;
}

/** A link <li> in NotificationPanel's <ul>. Unread adds visually hidden "Unread". */
export function NotificationItem({ title, message, time, dateTime, icon: Icon = ClipboardCheck, state = 'unread', tone = 'info', href = '#', className, ...rest }: NotificationItemProps) {
  const [ref, isRtl] = useIsRtl<HTMLLIElement>();
  const unread = state === 'unread';
  return (
    <li ref={ref} className={cx('nl-notification-item', `nl-notification-item--${state}`, `nl-notification-item--${tone}`, className)} {...rest}>
      <a className="nl-notification-item__link" href={href}>
        <span className="nl-notification-item__icon" aria-hidden="true">
          <Icon className="nl-notification-item__glyph" />
        </span>
        <span className="nl-notification-item__text">
          {/* Arabic "غير مقروء" is our translation. */}
          {unread && <VisuallyHidden>{isRtl ? 'غير مقروء: ' : 'Unread: '}</VisuallyHidden>}
          <span className="nl-notification-item__title">{title}</span>
          <span className="nl-notification-item__message">{message}</span>
          <time className="nl-notification-item__time" dateTime={dateTime} title={dateTime}>
            {time}
          </time>
        </span>
        {unread && (
          <span className="nl-notification-item__unread" aria-hidden="true">
            <span className="nl-notification-item__dot" />
          </span>
        )}
      </a>
    </li>
  );
}
