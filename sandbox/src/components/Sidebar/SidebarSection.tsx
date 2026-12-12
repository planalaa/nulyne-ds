import { useContext, useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import { SidebarContext } from './SidebarContext';

export interface SidebarSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Section title (overline); hidden when the Sidebar is collapsed. */
  title?: ReactNode;
  children?: ReactNode;
}

/** A group of SidebarItems with an overline title (Figma `section` frame). */
export function SidebarSection({ title, children, className, ...rest }: SidebarSectionProps) {
  const ctx = useContext(SidebarContext);
  const id = useId();
  const showTitle = title && !ctx?.isCollapsed;
  return (
    <div role="group" aria-labelledby={showTitle ? id : undefined} className={cx('nl-sidebar__section', className)} {...rest}>
      {showTitle && <div id={id} className="nl-sidebar__section-title nl-sidebar__overline">{title}</div>}
      {children}
    </div>
  );
}
