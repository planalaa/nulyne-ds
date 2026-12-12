import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import './AnalysisListItem.css';

export interface AnalysisListItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `code` / `codeAr` (Latin; the list passes U+200F in Arabic). */
  code?: string;
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Handoff `status`: the status Badge. */
  status?: ReactNode;
  /** Figma `hasSecondaryStatus`: the second Badge. */
  secondaryStatus?: ReactNode;
  /** Figma `hasPerformance`: the performance Badge (outline). */
  performance?: ReactNode;
  /** Figma `hasLinks` + `links` / `linksAr`: related codes. */
  links?: ReactNode;
  /** Handoff `source`: CardMetaItem status ("AI-edited"). */
  source?: ReactNode;
  /** Figma `state=selected`. */
  isSelected?: boolean;
  /** Figma `isClosing` (F15 open). */
  isClosing?: boolean;
}

/** A list row (the list decides the role and aria-current / aria-selected). */
export function AnalysisListItem({ code, title, status, secondaryStatus, performance, links, source, isSelected = false, isClosing = false, className, ...rest }: AnalysisListItemProps) {
  return (
    <div className={cx('nl-analysis-list-item', isSelected && 'nl-analysis-list-item--selected', isClosing && 'nl-analysis-list-item--closing', className)} {...rest}>
      <div className="nl-analysis-list-item__top">
        <span className="nl-analysis-list-item__code" dir="ltr">
          {code}
        </span>
        <span className="nl-analysis-list-item__badges">
          {status}
          {secondaryStatus}
          {performance}
        </span>
      </div>
      <span className="nl-analysis-list-item__title">{title}</span>
      {links != null && <span className="nl-analysis-list-item__links">{links}</span>}
      {source}
    </div>
  );
}
