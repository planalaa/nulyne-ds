import { useId, type LiHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { EditionTimelineEntryVariantProps } from './EditionTimelineEntry.variants';
import './EditionTimelineEntry.css';

export interface EditionTimelineEntryProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** Figma `type`: a published edition, or a period that has not ended (covered by another edition). */
  type?: EditionTimelineEntryVariantProps['type'];
  /** Figma `periodLabel`, `periodDate`, `editionType` (+Ar). */
  periodLabel: ReactNode;
  periodDate: ReactNode;
  editionType: ReactNode;
  /** Figma `title` / `titleAr` (h3 when published). */
  title: ReactNode;
  /** Figma `meta` / `metaAr`. */
  meta?: ReactNode;
  /** published: Open edition link and the Collapse / Expand button. */
  actions?: ReactNode;
  toggle?: ReactNode;
  /** Figma `summary` / `summaryAr`. */
  summary?: ReactNode;
  /** Figma `content` slot (AnalysisCards or compact rows); hidden when collapsed. */
  children?: ReactNode;
  isExpanded?: boolean;
  /** Figma `hasRailTop` / `hasRailBottom`. */
  hasRailTop?: boolean;
  hasRailBottom?: boolean;
}

/** One edition in an EditionTimeline (li): period · rail marker · the edition (or a "covered by" box). */
export function EditionTimelineEntry({ type = 'published', periodLabel, periodDate, editionType, title, meta, actions, toggle, summary, children, isExpanded = true, hasRailTop = true, hasRailBottom = true, className, ...rest }: EditionTimelineEntryProps) {
  const id = useId();
  return (
    <li className={cx('nl-edition-entry', `nl-edition-entry--${type}`, className)} {...rest}>
      <span className="nl-edition-entry__period">
        <span className="nl-edition-entry__period-label">{periodLabel}</span>
        <span className="nl-edition-entry__period-date">{periodDate}</span>
        <span className="nl-edition-entry__overline">{editionType}</span>
      </span>
      <span className="nl-edition-entry__rail" aria-hidden="true">
        <span className={cx('nl-edition-entry__line nl-edition-entry__line--top', !hasRailTop && 'nl-edition-entry__line--off')} />
        <span className="nl-edition-entry__dot" />
        <span className={cx('nl-edition-entry__line', !hasRailBottom && 'nl-edition-entry__line--off')} />
      </span>
      {type === 'notEnded' ? (
        <div className="nl-edition-entry__covered">
          <span className="nl-edition-entry__covered-title">{title}</span>
          {meta && <span className="nl-edition-entry__overline">{meta}</span>}
        </div>
      ) : (
        <div className="nl-edition-entry__block">
          <div className="nl-edition-entry__header">
            <h3 className="nl-edition-entry__title">{title}</h3>
            {meta && <span className="nl-edition-entry__meta">{meta}</span>}
            {actions}
            <span className="nl-edition-entry__spacer" />
            {toggle}
          </div>
          {summary && <p className="nl-edition-entry__summary">{summary}</p>}
          <div id={id} className="nl-edition-entry__content" hidden={!isExpanded}>{children}</div>
        </div>
      )}
    </li>
  );
}
