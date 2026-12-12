import { ArrowLeft, LayoutGrid, List } from 'lucide-react';
import { Fragment, type HTMLAttributes, type ReactNode } from 'react';
import { ButtonGroup } from '../ButtonGroup';
import { ButtonGroupItem } from '../ButtonGroupItem';
import { Link } from '../Link';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { PageHeaderVariantProps } from './PageHeader.variants';
import './PageHeader.css';

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr`: the page h1. */
  title: ReactNode;
  /** Figma `hasDescription` + `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `type` (handoff writes `variant`): default = list and form pages; detail = record pages, in a card. */
  type?: PageHeaderVariantProps['type'];
  /** Figma `hasBadge`: exposed Badge after the title. */
  badge?: ReactNode;
  /** Figma `hasStatusRow` + `statusRow` slot (Badges). */
  statusRow?: ReactNode;
  /** Figma `hasMeta` + `meta` slot: text items joined by "·" ("،" in Arabic). */
  meta?: string[];
  /** Figma `hasViewToggle` (default only): grid / list, a radiogroup. */
  viewToggle?: { value: 'grid' | 'list'; onChange: (value: 'grid' | 'list') => void };
  /** Figma `hasControl`: exposed Select (saved view), before the actions. */
  control?: ReactNode;
  /** Figma `hasTertiaryAction`, `hasSecondaryAction`, `hasPrimaryAction`: exposed Buttons lg, in this order. */
  tertiaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  primaryAction?: ReactNode;
  /** Figma `hasBackLink` (detail): Link default + arrow, above the card. */
  backLink?: { label: string; href: string };
  /** Figma `hasBreadcrumb` (detail): exposed Breadcrumb above the card, instead of the back link. */
  breadcrumb?: ReactNode;
  /** Figma `hasAlert` (detail): exposed Alert at the bottom of the card. */
  alert?: ReactNode;
}

/** Handoff §7 PageHeader (22–26 Nov, 7 Dec). The title block fills the row; actions stay on the end.
 * A div, not <header>: at the top of the page content a header would become a second banner landmark (TopBar is the banner). */
export function PageHeader({ title, description, type = 'default', badge, statusRow, meta, viewToggle, control, tertiaryAction, secondaryAction, primaryAction, backLink, breadcrumb, alert, className, ...rest }: PageHeaderProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const isDetail = type === 'detail';
  const sep = isRtl ? '،' : '·';
  const titleBlock = (
    <div className="nl-page-header__title-block">
      <div className="nl-page-header__title-row">
        <h1 className="nl-page-header__title">{title}</h1>
        {badge}
        {!isDetail && statusRow && <div className="nl-page-header__status-row">{statusRow}</div>}
      </div>
      {description && <p className="nl-page-header__description">{description}</p>}
      {isDetail && meta && meta.length > 0 && (
        <p className="nl-page-header__meta">
          {meta.map((m, i) => (
            <Fragment key={i}>
              {i > 0 && <span aria-hidden="true">{sep}</span>}
              <span>{m}</span>
            </Fragment>
          ))}
        </p>
      )}
      {isDetail && statusRow && <div className="nl-page-header__status-row">{statusRow}</div>}
    </div>
  );
  const actions = (control || viewToggle || tertiaryAction || secondaryAction || primaryAction) && (
    <div className="nl-page-header__actions">
      {control}
      {!isDetail && viewToggle && (
        <ButtonGroup value={viewToggle.value} onChange={(v) => viewToggle.onChange(v as 'grid' | 'list')} aria-label={isRtl ? 'طريقة العرض' : 'View'}>
          <ButtonGroupItem value="grid" hasLabel={false} hasIcon icon={LayoutGrid} aria-label={isRtl ? 'عرض شبكي' : 'Grid view'} />
          <ButtonGroupItem value="list" hasLabel={false} hasIcon icon={List} aria-label={isRtl ? 'عرض قائمة' : 'List view'} />
        </ButtonGroup>
      )}
      {tertiaryAction}
      {secondaryAction}
      {primaryAction}
    </div>
  );
  if (!isDetail) {
    return (
      <div ref={ref} className={cx('nl-page-header', className)} {...rest}>
        {titleBlock}
        {actions}
      </div>
    );
  }
  return (
    <div ref={ref} className={cx('nl-page-header', 'nl-page-header--detail', className)} {...rest}>
      {breadcrumb ?? (backLink && <Link className="nl-page-header__back" href={backLink.href} hasLeadingIcon leadingIcon={ArrowLeft}>{backLink.label}</Link>)}
      <div className="nl-page-header__card">
        <div className="nl-page-header__row">
          {titleBlock}
          {actions}
        </div>
        {alert}
      </div>
    </div>
  );
}
