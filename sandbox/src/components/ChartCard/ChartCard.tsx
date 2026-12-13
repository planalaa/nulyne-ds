import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { ChartLegendItem } from '../ChartLegendItem';
import { cx } from '../shared/cx';
import './ChartCard.css';

export interface ChartCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Card title (the section's name). */
  title: ReactNode;
  /** Figma `chart` (instance swap): the chart. */
  children: ReactNode;
  /** Figma `hasLegend`: series names in chart.series order. */
  legend?: string[];
  /** Figma `hasCount`: exposed Badge, e.g. "3 Assessments". */
  count?: ReactNode;
  /** Figma `hasCaption` + `caption` / `captionAr`, e.g. "Y axis = Score   X axis = Pillars". */
  caption?: ReactNode;
  /** Figma `hasFilter`: exposed Select sm (160). */
  filter?: ReactNode;
}

/** Handoff §5 / 22 Nov ChartCard: a section named by its title; the chart inside is a figure with its own table. */
export function ChartCard({ title, children, legend, count, caption, filter, className, ...rest }: ChartCardProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cx('nl-chart-card', className)} {...rest}>
      <div className="nl-chart-card__header">
        <h3 id={id} className="nl-chart-card__title">{title}</h3>
        {count}
        {legend && legend.length > 0 && (
          <ul className="nl-chart-card__legend">
            {legend.map((l, i) => <ChartLegendItem key={i} series={((i % 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6} label={l} />)}
          </ul>
        )}
        {(caption || filter) && (
          <div className="nl-chart-card__trailing">
            {caption && <span className="nl-chart-card__caption">{caption}</span>}
            {filter}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
