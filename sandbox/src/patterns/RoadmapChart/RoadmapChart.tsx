import { Fragment, useId, type HTMLAttributes, type ReactNode } from 'react';
import { ChartFigure } from '../../components/shared/ChartFigure';
import '../../components/shared/ChartFigure.css';
import { cx } from '../../components/shared/cx';
import { RoadmapGroup } from '../RoadmapGroup';
import './RoadmapChart.css';

export type RoadmapBar = { label: string; start: number; end: number; progress: number };

export interface RoadmapChartProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `description` (+Ar). */
  title: ReactNode;
  description?: ReactNode;
  /** Figma `period1–6` (+Ar): 4 years (`scale=year`) or 6 periods (`scale=quarter`). */
  periods: string[];
  /** Figma `rows` slot: groups (RoadmapGroup) of rows; each row holds one or more bars. start / end in periods from the first (0–n), progress 0–100. */
  groups: { label: string; rows: RoadmapBar[][] }[];
  /** Name for the data table (chart reference: SVG/CSS, swap for the chosen library). */
  label: string;
  headers?: { item: string; start: string; end: string; progress: string };
}

/** RoadmapChart: bar position = schedule, shaded fill = completion (handoff 4 Dec / §17). Geometry from the data; RTL mirrors. */
export function RoadmapChart({ title, description, periods, groups, label, headers = { item: 'Item', start: 'Start', end: 'End', progress: 'Completion' }, className, ...rest }: RoadmapChartProps) {
  const id = useId();
  const n = periods.length;
  const pct = (v: number) => `${(Math.max(0, Math.min(n, v)) / n) * 100}%`;
  const rows = groups.flatMap((g) => g.rows.flat().map((b) => [b.label, periods[Math.floor(b.start)] ?? '', periods[Math.min(n - 1, Math.ceil(b.end) - 1)] ?? '', `${b.progress}%`]));
  return (
    <section aria-labelledby={id} className={cx('nl-roadmap-chart', className)} {...rest}>
      <div className="nl-roadmap-chart__header">
        <h2 id={id} className="nl-roadmap-chart__title">{title}</h2>
        {description && <p className="nl-roadmap-chart__description">{description}</p>}
      </div>
      <ChartFigure label={label} data={{ headers: [headers.item, headers.start, headers.end, headers.progress], rows }}>
        <div className="nl-roadmap-chart__periods" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {periods.map((p, i) => <span key={i} className={cx('nl-roadmap-chart__period', i === n - 1 && 'nl-roadmap-chart__period--last')}>{p}</span>)}
        </div>
        <div className="nl-roadmap-chart__body">
          <div className="nl-roadmap-chart__grid" aria-hidden="true">{periods.slice(1).map((_, i) => <span key={i} style={{ insetInlineStart: pct(i + 1) }} />)}</div>
          {groups.map((g, gi) => (
            <Fragment key={gi}>
              <RoadmapGroup label={g.label} />
              {g.rows.map((row, ri) => (
                <div key={ri} className="nl-roadmap-chart__row">
                  {row.map((b, bi) => (
                    <span key={bi} className="nl-roadmap-chart__bar" style={{ insetInlineStart: pct(b.start), inlineSize: `calc(${pct(b.end - b.start)} - var(--nl-space-2xs))` }}>
                      <span className="nl-roadmap-chart__fill" style={{ inlineSize: `${b.progress}%` }} />
                      <span className="nl-roadmap-chart__label">{b.label}</span>
                      <span className="nl-roadmap-chart__value">{b.progress}%</span>
                    </span>
                  ))}
                </div>
              ))}
            </Fragment>
          ))}
        </div>
      </ChartFigure>
    </section>
  );
}
