import { Award, ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, CircleQuestionMark } from 'lucide-react';
import { useId, useMemo, type HTMLAttributes, type ReactNode } from 'react';
import logo from '../../assets/logo/logo-inverse.svg';
import logoMark from '../../assets/logo/logomark-inverse.svg';
import { Avatar } from '../Avatar';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import { SidebarContext } from './SidebarContext';
import type { SidebarVariantProps } from './Sidebar.variants';
import './Sidebar.css';

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Figma `product`: header and footer layout (strategyWorkspace is an open question, handoff 29 Nov). */
  product?: SidebarVariantProps['product'];
  /** Figma `isCollapsed`: icon-only items, LogoMark, no section titles, no footer text. */
  isCollapsed?: boolean;
  /** The collapse button. Without it the button is not shown. */
  onCollapsedChange?: (isCollapsed: boolean) => void;
  /** Navigation: SidebarItems and SidebarSections (Figma `hasConfiguration` = whether the Configuration section is given). */
  children?: ReactNode;
  /** The signed-in user (footer). */
  user: { name: string; role?: string; initials?: string };
  /** strategyWorkspace: the workspace switcher (opens a workspace menu). */
  workspace?: { label: string; onOpen?: () => void };
  /** strategyWorkspace: licence text, e.g. "Organization + AI". */
  license?: string;
  /** strategyWorkspace: Help & Documentation link. */
  helpHref?: string;
  /** strategyWorkspace: the user button (opens the user menu). */
  onUserMenu?: () => void;
}

/** Handoff §5 Sidebar (+ strategyWorkspace, 29 Nov). An aside with one nav; collapse persists per user (product code). */
export function Sidebar({ product = 'insights', isCollapsed = false, onCollapsedChange, children, user, workspace, license, helpHref = '#', onUserMenu, className, ...rest }: SidebarProps) {
  const [ref, isRtl] = useIsRtl<HTMLElement>();
  const navId = useId();
  const ctx = useMemo(() => ({ isCollapsed }), [isCollapsed]);
  const isWorkspace = product === 'strategyWorkspace';
  const l = isRtl
    ? { nav: 'التنقل الرئيسي', product: 'الاستراتيجية', workspace: 'مساحة العمل', license: 'الترخيص', help: 'المساعدة والتوثيق', collapse: 'طي الشريط الجانبي', expand: 'توسيع الشريط الجانبي' }
    : { nav: 'Main navigation', product: 'Strategy', workspace: 'Workspace', license: 'License', help: 'Help & Documentation', collapse: 'Collapse sidebar', expand: 'Expand sidebar' };
  const CollapseIcon = isCollapsed ? ChevronRight : ChevronLeft;
  return (
    <SidebarContext.Provider value={ctx}>
      <aside ref={ref} className={cx('nl-sidebar', isCollapsed && 'nl-sidebar--collapsed', className)} {...rest}>
        <div className="nl-sidebar__header">
          <div className="nl-sidebar__brand">
            <img className={isCollapsed ? 'nl-sidebar__logo-mark' : 'nl-sidebar__logo'} src={isCollapsed ? logoMark : logo} alt="NuLyne" />
            {isWorkspace && !isCollapsed && <span className="nl-sidebar__product">{l.product}</span>}
          </div>
        </div>
        {isWorkspace && !isCollapsed && workspace && (
          <div className="nl-sidebar__workspace">
            <button type="button" className="nl-sidebar__workspace-switcher" aria-haspopup="menu" onClick={workspace.onOpen}>
              <span className="nl-sidebar__workspace-text">
                <span className="nl-sidebar__overline">{l.workspace}</span>
                <span className="nl-sidebar__workspace-value">{workspace.label}</span>
              </span>
              <ChevronDown className="nl-sidebar__small-icon" aria-hidden="true" />
            </button>
          </div>
        )}
        <nav id={navId} className={cx('nl-sidebar__nav', isWorkspace && 'nl-sidebar__nav--sections')} aria-label={l.nav}>
          {children}
        </nav>
        {!isCollapsed && !isWorkspace && (
          <div className="nl-sidebar__footer">
            <span className="nl-sidebar__name">{user.name}</span>
            {user.role && <span className="nl-sidebar__role">{user.role}</span>}
          </div>
        )}
        {!isCollapsed && isWorkspace && (
          <div className="nl-sidebar__footer nl-sidebar__footer--workspace">
            {license && (
              <div className="nl-sidebar__footer-row">
                <Award className="nl-sidebar__small-icon" aria-hidden="true" />
                <span className="nl-sidebar__footer-text">
                  <span className="nl-sidebar__role">{l.license}</span>
                  <span className="nl-sidebar__name">{license}</span>
                </span>
              </div>
            )}
            <a className="nl-sidebar__footer-row nl-sidebar__help" href={helpHref}>
              <CircleQuestionMark className="nl-sidebar__small-icon" aria-hidden="true" />
              <span className="nl-sidebar__role">{l.help}</span>
            </a>
            <button type="button" className="nl-sidebar__user" aria-haspopup="menu" onClick={onUserMenu}>
              <Avatar name={user.name} initials={user.initials} variant="solid" size="md" aria-hidden="true" />
              <span className="nl-sidebar__footer-text">
                <span className="nl-sidebar__name">{user.name}</span>
                {user.role && <span className="nl-sidebar__role">{user.role}</span>}
              </span>
              <ChevronsUpDown className="nl-sidebar__small-icon" aria-hidden="true" />
            </button>
          </div>
        )}
        {onCollapsedChange && (
          <button type="button" className="nl-sidebar__collapse" aria-controls={navId} aria-expanded={!isCollapsed} aria-label={isCollapsed ? l.expand : l.collapse} onClick={() => onCollapsedChange(!isCollapsed)}>
            <CollapseIcon className="nl-sidebar__collapse-icon" aria-hidden="true" />
          </button>
        )}
      </aside>
    </SidebarContext.Provider>
  );
}
