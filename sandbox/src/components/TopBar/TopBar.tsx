import { Bell, Languages, Moon } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { Avatar } from '../Avatar';
import { CountBadge } from '../CountBadge';
import { IconButton } from '../IconButton';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './TopBar.css';

export interface TopBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `hasSubtitle` + `subtitle` / `subtitleAr`. */
  subtitle?: ReactNode;
  /** Figma `userName` / `userRole` (+ Ar): the signed-in user, with the Avatar's initials. */
  user: { name: string; role?: string; initials?: string };
  /** Figma `hasUnread`: the CountBadge on the bell. */
  hasUnread?: boolean;
  /** Unread count shown in the CountBadge (Figma sample "4"). */
  unreadCount?: number;
  /** Figma `hasThemeToggle`. */
  hasThemeToggle?: boolean;
  /** Figma `hasLanguageSwitch`. */
  hasLanguageSwitch?: boolean;
  onNotifications?: () => void;
  onThemeToggle?: () => void;
  onLanguageSwitch?: () => void;
}

/** Handoff §5 TopBar (Insights header): a banner; actions are neutral IconButtons md. */
export function TopBar({ title, subtitle, user, hasUnread = true, unreadCount = 4, hasThemeToggle = true, hasLanguageSwitch = true, onNotifications, onThemeToggle, onLanguageSwitch, className, ...rest }: TopBarProps) {
  const [ref, isRtl] = useIsRtl<HTMLElement>();
  const l = isRtl
    ? { bell: hasUnread ? `الإشعارات، ${unreadCount.toLocaleString('ar-EG')} غير مقروءة` : 'الإشعارات', theme: 'تبديل المظهر', lang: 'تبديل اللغة' }
    : { bell: hasUnread ? `Notifications, ${unreadCount} unread` : 'Notifications', theme: 'Switch theme', lang: 'Switch language' };
  return (
    <header ref={ref} className={cx('nl-top-bar', className)} {...rest}>
      <div className="nl-top-bar__title-block">
        <p className="nl-top-bar__title">{title}</p>
        {subtitle && <p className="nl-top-bar__subtitle">{subtitle}</p>}
      </div>
      <div className="nl-top-bar__actions">
        <div className="nl-top-bar__buttons">
          <span className="nl-top-bar__notifications">
            <IconButton variant="neutral" icon={Bell} aria-label={l.bell} aria-haspopup="dialog" onClick={onNotifications} />
            {hasUnread && <CountBadge className="nl-top-bar__count" count={unreadCount} aria-hidden="true" />}
          </span>
          {hasThemeToggle && <IconButton variant="neutral" icon={Moon} aria-label={l.theme} onClick={onThemeToggle} />}
          {hasLanguageSwitch && <IconButton variant="neutral" icon={Languages} aria-label={l.lang} onClick={onLanguageSwitch} />}
        </div>
        <div className="nl-top-bar__user">
          <div className="nl-top-bar__user-text">
            <span className="nl-top-bar__user-name">{user.name}</span>
            {user.role && <span className="nl-top-bar__user-role">{user.role}</span>}
          </div>
          <Avatar name={user.name} initials={user.initials} variant="subtle" size="md" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
