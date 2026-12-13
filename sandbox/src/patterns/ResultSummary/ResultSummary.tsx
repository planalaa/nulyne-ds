import { Calendar, User } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { CardMetaItem } from '../../components/CardMetaItem';
import { cx } from '../../components/shared/cx';
import './ResultSummary.css';

export interface ResultSummaryProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr` (h2, under the page h1). */
  title: ReactNode;
  /** Figma `hasStatus`: exposed Badge. */
  status?: ReactNode;
  /** Figma `hasDescription` + `description`. */
  description?: ReactNode;
  /** Figma `hasMeta` + metaAuthor / metaDate. */
  meta?: { author: ReactNode; date: ReactNode };
}

/** Handoff §7 ResultSummary (22 Nov): the result header card. */
export function ResultSummary({ title, status, description, meta, className, ...rest }: ResultSummaryProps) {
  return (
    <section className={cx('nl-result-summary', className)} {...rest}>
      <div className="nl-result-summary__title-row">
        <h2 className="nl-result-summary__title">{title}</h2>
        {status}
      </div>
      {description && <p className="nl-result-summary__description">{description}</p>}
      {meta && (
        <div className="nl-result-summary__meta">
          <CardMetaItem icon={User} label={meta.author} />
          <CardMetaItem icon={Calendar} label={meta.date} />
        </div>
      )}
    </section>
  );
}
