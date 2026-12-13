import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './StrategySummary.css';

export interface StrategySummaryProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr` (h2). */
  title: ReactNode;
  /** Figma `visionLabel` / `vision` (+Ar): the vision quote. */
  visionLabel: ReactNode;
  vision: ReactNode;
  /** Figma `currentLabel` / `currentValue`, `futureLabel` / `futureValue` (scores, Latin). */
  current: { label: ReactNode; value: ReactNode };
  future: { label: ReactNode; value: ReactNode };
  /** Figma `pillarsLabel` / `pillarsCount` + `pillarChips` slot (Badges). */
  pillars: { label: ReactNode; count: ReactNode; chips: ReactNode };
}

/** The strategy overview card: vision on bg.brand, then current level · pillars · future level. */
export function StrategySummary({ title, visionLabel, vision, current, future, pillars, className, ...rest }: StrategySummaryProps) {
  return (
    <section className={cx('nl-strategy-summary', className)} {...rest}>
      <div className="nl-strategy-summary__vision">
        <h2 className="nl-strategy-summary__title">{title}</h2>
        <span className="nl-strategy-summary__rule" aria-hidden="true" />
        <figure className="nl-strategy-summary__quote">
          <figcaption className="nl-strategy-summary__overline">{visionLabel}</figcaption>
          <blockquote className="nl-strategy-summary__vision-text">{vision}</blockquote>
        </figure>
      </div>
      <div className="nl-strategy-summary__levels">
        <div className="nl-strategy-summary__level nl-strategy-summary__level--current"><span className="nl-strategy-summary__level-label">{current.label}</span><span className="nl-strategy-summary__level-value">{current.value}</span></div>
        <div className="nl-strategy-summary__pillars">
          <span className="nl-strategy-summary__overline nl-strategy-summary__overline--accent">{pillars.label}</span>
          <span className="nl-strategy-summary__count">{pillars.count}</span>
          <div className="nl-strategy-summary__chips">{pillars.chips}</div>
        </div>
        <div className="nl-strategy-summary__level nl-strategy-summary__level--future"><span className="nl-strategy-summary__level-label">{future.label}</span><span className="nl-strategy-summary__level-value">{future.value}</span></div>
      </div>
    </section>
  );
}
