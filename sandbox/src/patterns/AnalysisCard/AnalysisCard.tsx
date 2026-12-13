import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './AnalysisCard.css';

type Column = { heading: ReactNode; list: ReactNode; more?: ReactNode };

export interface AnalysisCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr` (h3) + type Badge. */
  title: ReactNode;
  type?: ReactNode;
  /** Figma `counts` / `countsAr`. */
  counts?: ReactNode;
  /** Status Badges on the cut-off date and now. */
  statuses?: ReactNode;
  /** Figma `summary` / `summaryAr` + its Show more link. */
  summary: ReactNode;
  summaryMore?: ReactNode;
  /** Figma `gapsList` / `recommendationsList` slots, each with a heading and a Show N more link. */
  gaps: Column;
  recommendations: Column;
  /** Figma `hasRelated` + `relatedProjects` slot (a table) under its heading and Expand all link. */
  related?: { heading: ReactNode; action?: ReactNode; content: ReactNode };
}

/** One goal's analysis in an edition: header, summary, gaps and recommendations side by side, related projects. */
export function AnalysisCard({ title, type, counts, statuses, summary, summaryMore, gaps, recommendations, related, className, ...rest }: AnalysisCardProps) {
  const id = useId();
  const col = (c: Column, k: string) => (
    <section className="nl-analysis-card__column" aria-labelledby={`${id}-${k}`}>
      <h4 id={`${id}-${k}`} className="nl-analysis-card__overline">{c.heading}</h4>
      {c.list}
      {c.more}
    </section>
  );
  return (
    <article aria-labelledby={id} className={cx('nl-analysis-card', className)} {...rest}>
      <header className="nl-analysis-card__header">
        <h3 id={id} className="nl-analysis-card__title">{title}</h3>
        {type}
        <span className="nl-analysis-card__spacer" />
        {counts && <span className="nl-analysis-card__counts">{counts}</span>}
        {statuses}
      </header>
      <div className="nl-analysis-card__summary"><p>{summary}</p>{summaryMore}</div>
      <div className="nl-analysis-card__columns">{col(gaps, 'g')}{col(recommendations, 'r')}</div>
      {related && (
        <section className="nl-analysis-card__related" aria-labelledby={`${id}-p`}>
          <div className="nl-analysis-card__related-header"><h4 id={`${id}-p`} className="nl-analysis-card__overline">{related.heading}</h4>{related.action}</div>
          <div className="nl-analysis-card__table">{related.content}</div>
        </section>
      )}
    </article>
  );
}
