import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { BreadcrumbItemVariantProps } from './BreadcrumbItem.variants';
import './BreadcrumbItem.css';

export interface BreadcrumbItemProps extends Omit<AnchorHTMLAttributes<HTMLElement>, 'type'> {
  /** Figma `label` / `labelAr`. */
  children?: ReactNode;
  /** Figma `type`: link, current page, or the "…" that opens a Menu (handoff). */
  type?: BreadcrumbItemVariantProps['type'];
  /** Link target. */
  href?: string;
}

/** Breadcrumb (batch 8) puts these in <nav aria-label="Breadcrumb"><ol> with the "›" separator. */
export function BreadcrumbItem({ children, type = 'link', href = '#', className, onClick, ...rest }: BreadcrumbItemProps) {
  const [ref, isRtl] = useIsRtl<HTMLSpanElement>();
  const classes = cx('nl-breadcrumb-item', `nl-breadcrumb-item--${type}`, className);
  if (type === 'current')
    return (
      <span aria-current="page" className={classes} {...rest}>
        {children}
      </span>
    );
  if (type === 'ellipsis')
    return (
      // Arabic "مستويات أخرى" is our translation.
      <span ref={ref} className="nl-breadcrumb-item__wrap">
        <button type="button" className={classes} aria-label={isRtl ? 'مستويات أخرى' : 'More levels'} aria-haspopup="menu" onClick={onClick}>
          …
        </button>
      </span>
    );
  return (
    <a href={href} className={classes} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
