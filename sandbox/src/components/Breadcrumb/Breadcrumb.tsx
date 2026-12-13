import { Fragment, useState, type HTMLAttributes } from 'react';
import { BreadcrumbItem } from '../BreadcrumbItem';
import { Menu } from '../Menu';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './Breadcrumb.css';

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Handoff: levels; the last is the current page. */
  items: { label: string; href?: string }[];
  /** Handoff: above this, first + "…" (a Menu of the hidden levels) + last two. */
  maxItems?: number;
  /** Called with a hidden level's href (default: navigate). */
  onNavigate?: (href: string) => void;
}

/** <nav aria-label="Breadcrumb"><ol>; "›" separators are aria-hidden and mirror in RTL (U+203A). */
export function Breadcrumb({ items, maxItems = 4, onNavigate, className, ...rest }: BreadcrumbProps) {
  const [ref, isRtl] = useIsRtl<HTMLElement>();
  const [open, setOpen] = useState(false);
  const collapse = items.length > maxItems;
  const hidden = collapse ? items.slice(1, -2) : [];
  const shown: ({ label: string; href?: string } | 'ellipsis')[] = collapse ? [items[0], 'ellipsis', ...items.slice(-2)] : items;
  return (
    <nav ref={ref} aria-label={isRtl ? 'مسار التنقل' : 'Breadcrumb'} className={cx('nl-breadcrumb', className)} {...rest}>
      <ol className="nl-breadcrumb__list">
        {shown.map((item, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <li aria-hidden="true" className="nl-breadcrumb__separator">
                ›
              </li>
            )}
            <li className="nl-breadcrumb__item">
              {item === 'ellipsis' ? (
                <span className="nl-breadcrumb__more">
                  <BreadcrumbItem type="ellipsis" aria-expanded={open} onClick={() => setOpen((o) => !o)} />
                  {open && (
                    <span className="nl-breadcrumb__menu">
                      <Menu
                        selection="none"
                        aria-label={isRtl ? 'مستويات أخرى' : 'More levels'}
                        items={hidden.map((h) => ({ value: h.href ?? '#', label: h.label, hasLeadingIcon: false }))}
                        onSelect={(v) => (onNavigate ? onNavigate(v as string) : (window.location.href = v as string))}
                        onClose={() => setOpen(false)}
                      />
                    </span>
                  )}
                </span>
              ) : (
                <BreadcrumbItem type={i === shown.length - 1 ? 'current' : 'link'} href={item.href}>
                  {item.label}
                </BreadcrumbItem>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
