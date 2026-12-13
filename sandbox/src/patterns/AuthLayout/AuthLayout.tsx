import type { HTMLAttributes, ReactNode } from 'react';
import logo from '../../assets/logo/logo-default.svg';
import { cx } from '../../components/shared/cx';
import './AuthLayout.css';

export interface AuthLayoutProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `hero` (exposed AuthHero) on the end. */
  hero: ReactNode;
  /** Figma `form` slot: the page's main content, with its <h1> ("Welcome Back"). */
  children: ReactNode;
}

/** Handoff §7 AuthLayout: no AppShell; logo top-start, the form in <main>, the hero on the end. */
export function AuthLayout({ hero, children, className, ...rest }: AuthLayoutProps) {
  return (
    <div className={cx('nl-auth-layout', className)} {...rest}>
      <img className="nl-auth-layout__logo" src={logo} alt="NuLyne" />
      <main className="nl-auth-layout__form">{children}</main>
      <div className="nl-auth-layout__hero">{hero}</div>
    </div>
  );
}
