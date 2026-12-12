import { ChevronDown, ChevronUp, LayoutDashboard, type LucideIcon } from 'lucide-react';
import { useContext, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { SidebarContext } from '../Sidebar/SidebarContext';
import { cx } from '../shared/cx';
import type { SidebarItemVariantProps } from './SidebarItem.variants';
import './SidebarItem.css';

export interface SidebarItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma `label` / `labelAr`. */
  label: string;
  /** Figma `icon` (instance swap; required, handoff). */
  icon?: LucideIcon;
  /** Figma `hasBadge`: the count Badge. */
  badge?: ReactNode;
  /** Figma `hasChevron`: a parent item; true / false = open / closed. */
  isExpanded?: boolean;
  /** Figma `level`. */
  level?: SidebarItemVariantProps['level'];
  /** Figma `state=selected`: the current page. */
  isSelected?: boolean;
  /** Figma `isCollapsed`: icon only; the label stays as the name (Sidebar shows it in a Tooltip). */
  isCollapsed?: boolean;
}

export function SidebarItem({ label, icon: Icon = LayoutDashboard, badge, isExpanded, level = 1, isSelected = false, isCollapsed: isCollapsedProp, href = '#', className, ...rest }: SidebarItemProps) {
  const sidebar = useContext(SidebarContext);
  const isCollapsed = isCollapsedProp ?? sidebar?.isCollapsed ?? false;
  const hasChevron = isExpanded !== undefined;
  const Chevron = isExpanded ? ChevronUp : ChevronDown;
  return (
    <a
      href={href}
      aria-current={isSelected ? 'page' : undefined}
      aria-expanded={hasChevron ? isExpanded : undefined}
      aria-label={isCollapsed ? label : undefined}
      className={cx('nl-sidebar-item', `nl-sidebar-item--level-${level}`, isSelected && 'nl-sidebar-item--selected', isCollapsed && 'nl-sidebar-item--collapsed', className)}
      {...rest}
    >
      <Icon className="nl-sidebar-item__icon" aria-hidden="true" />
      {!isCollapsed && (
        <>
          <span className="nl-sidebar-item__label">{label}</span>
          {badge}
          {hasChevron && <Chevron className="nl-sidebar-item__chevron" aria-hidden="true" />}
        </>
      )}
    </a>
  );
}
