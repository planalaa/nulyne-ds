import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import { useIsRtl } from '../../components/shared/useIsRtl';
import './AppShell.css';

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** The Sidebar (start side). */
  sidebar: ReactNode;
  /** The TopBar (the banner, sticky). */
  topBar: ReactNode;
  /** Figma `content` slot: PageHeader + blocks, in <main id="main">. */
  children: ReactNode;
  /** Name of the skip link; default "Skip to content" / "انتقل إلى المحتوى" (our translation). */
  skipLabel?: string;
}

/** Handoff §7 AppShell: skip link first; Sidebar + TopBar + main; only main scrolls. */
export function AppShell({ sidebar, topBar, children, skipLabel, className, ...rest }: AppShellProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  return (
    <div ref={ref} className={cx('nl-app-shell', className)} {...rest}>
      <a className="nl-app-shell__skip" href="#main">{skipLabel ?? (isRtl ? 'انتقل إلى المحتوى' : 'Skip to content')}</a>
      <div className="nl-app-shell__sidebar">{sidebar}</div>
      <div className="nl-app-shell__column">
        {topBar}
        <main id="main" tabIndex={-1} className="nl-app-shell__main">{children}</main>
      </div>
    </div>
  );
}
