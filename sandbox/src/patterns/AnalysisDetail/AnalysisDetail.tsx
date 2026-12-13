import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Divider } from '../../components/Divider';
import { cx } from '../../components/shared/cx';
import type { AnalysisDetailVariantProps } from './AnalysisDetail.variants';
import './AnalysisDetail.css';

type Block = { heading: ReactNode; content: ReactNode };

export interface AnalysisDetailProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `mode`: edit shows the actions row. */
  mode?: AnalysisDetailVariantProps['mode'];
  /** Figma `code` / `codeAr` (Latin) and `title` / `titleAr` (h3). */
  code: ReactNode;
  title: ReactNode;
  /** Figma `meta` slot: status, performance and dates. */
  meta?: ReactNode;
  /** Figma `source` slot: Badges (AI-edited, As of …). */
  source?: ReactNode;
  /** Figma `summary` / `summaryAr` under its heading. */
  summary: Block;
  /** Figma `gapsHeading` + `gapsList`, `recommendationsHeading` + `recommendationsList`. */
  gaps: Block;
  recommendations: Block;
  /** Figma `isClosing`: the analysis sits in a warning box (closing analysis). */
  isClosing?: boolean;
  /** Figma `hasFootnote` + `footnote`. */
  footnote?: ReactNode;
  /** Figma `hasRelatedProjects` + `relatedProjectsHeading` + list. */
  relatedProjects?: Block;
  /** Edit mode: Edit, Regenerate … Clear (Buttons). */
  actions?: ReactNode;
  endActions?: ReactNode;
}

/** One project's analysis for an edition: header, meta, source, summary, gaps and recommendations; actions in edit mode. */
export function AnalysisDetail({ mode = 'edit', code, title, meta, source, summary, gaps, recommendations, isClosing = false, footnote, relatedProjects, actions, endActions, className, ...rest }: AnalysisDetailProps) {
  const id = useId();
  const block = (b: Block, k: string) => (
    <section className="nl-analysis-detail__block" aria-labelledby={`${id}-${k}`}>
      <h4 id={`${id}-${k}`} className="nl-analysis-detail__heading">{b.heading}</h4>
      {b.content}
    </section>
  );
  return (
    <article aria-labelledby={id} className={cx('nl-analysis-detail', className)} {...rest}>
      <header className="nl-analysis-detail__header">
        <span className="nl-analysis-detail__code">{code}</span>
        <h3 id={id} className="nl-analysis-detail__title">{title}</h3>
      </header>
      {meta && <div className="nl-analysis-detail__meta">{meta}</div>}
      <Divider />
      {source && <div className="nl-analysis-detail__source">{source}</div>}
      <div className={cx('nl-analysis-detail__analysis', isClosing && 'nl-analysis-detail__analysis--closing')}>
        {block(summary, 's')}
        {block(gaps, 'g')}
        {block(recommendations, 'r')}
      </div>
      {footnote && <p className="nl-analysis-detail__footnote">{footnote}</p>}
      {relatedProjects && block(relatedProjects, 'p')}
      {mode === 'edit' && (actions || endActions) && (
        <>
          <Divider />
          <div className="nl-analysis-detail__actions">{actions}<span className="nl-analysis-detail__spacer" />{endActions}</div>
        </>
      )}
    </article>
  );
}
