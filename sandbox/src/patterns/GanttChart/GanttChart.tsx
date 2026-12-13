import type { HTMLAttributes, ReactNode } from 'react';
import { ChartFigure } from '../../components/shared/ChartFigure';
import '../../components/shared/ChartFigure.css';
import { cx } from '../../components/shared/cx';
import './GanttChart.css';

/** Positions on the time track are fractions 0–1 (the caller maps dates onto its range). */
export type GanttStatus = 'notStarted' | 'info' | 'success' | 'warning' | 'error' | 'onHold' | 'completed' | 'canceled';

export interface EditionLane {
  title: string;
  isGoal?: boolean;
  badges?: ReactNode;
  /** Coloured segments per edition period (status between cut-offs). */
  segments: { from: number; to: number; status: GanttStatus }[];
  /** Status at each edition cut-off (a dot on the cut-off line). */
  cutoffs: GanttStatus[];
  /** Dashed planned line from today to the planned end, and its label. */
  plannedEnd?: { at: number; label: string };
  /** Text for the data table: status now, performance. */
  statusText: string;
  performance?: string;
}

interface Common extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Names the chart (figure and data table). */
  label: string;
  legend?: ReactNode;
}
export interface GanttEditionsProps extends Common {
  layout: 'editions';
  /** The editions row: its label, the edition type, and one cut-off per edition (with a button to open it). */
  editionsLabel: ReactNode;
  editionType: ReactNode;
  cutoffs: { at: number; label: string; openLabel: string; onOpen?: () => void }[];
  /** The axis: label column title and tick labels. */
  axisLabel: ReactNode;
  ticks: { at: number; label: string }[];
  currentPeriod: { from: number; to: number };
  today: { at: number; label: string };
  strategyEnd: { at: number; label: string };
  lanes: EditionLane[];
  headers: { item: string; status: string; performance: string; plannedEnd: string };
}
export interface GanttRoadmapProps extends Common {
  layout: 'roadmap';
  labelHeader: ReactNode;
  progressHeader: ReactNode;
  /** Years with their quarter labels; years share the track equally. */
  years: { label: string; quarters: string[] }[];
  today: { at: number; label: string };
  /** Figma `lanes` slot: GanttRows. */
  children: ReactNode;
}
export type GanttChartProps = GanttEditionsProps | GanttRoadmapProps;

const pct = (v: number) => `${v * 100}%`;

/** GanttChart (handoff §17): reference CSS geometry from the data; swap for the chosen chart library. RTL mirrors the time axis. */
export function GanttChart(props: GanttChartProps) {
  if (props.layout === 'roadmap') {
    const { layout, label, legend, labelHeader, progressHeader, years, today, children, className, ...rest } = props;
    return (
      <section aria-label={label} className={cx('nl-gantt', 'nl-gantt--roadmap', className)} {...rest}>
        <div className="nl-gantt__header">
          <span className="nl-gantt__col-label">{labelHeader}</span>
          <span className="nl-gantt__col-value">{progressHeader}</span>
          <span className="nl-gantt__years" aria-hidden="true">
            {years.map((y, i) => (
              <span key={i} className={cx('nl-gantt__year', i % 2 === 0 && 'nl-gantt__year--band')}>
                <span className="nl-gantt__year-label">{y.label}</span>
                <span className="nl-gantt__quarters">{y.quarters.map((q, j) => <span key={j}>{q}</span>)}</span>
              </span>
            ))}
          </span>
        </div>
        <div className="nl-gantt__body">
          <span className="nl-gantt__bands" aria-hidden="true">{years.map((_, i) => <span key={i} className={cx(i % 2 === 0 && 'nl-gantt__year--band')} />)}</span>
          <ul className="nl-gantt__rows">{children}</ul>
          <span className="nl-gantt__today-line" style={{ insetInlineStart: `calc(var(--sandbox-gantt-label-width) + var(--sandbox-gantt-value-width) + (100% - var(--sandbox-gantt-label-width) - var(--sandbox-gantt-value-width)) * ${today.at})` }} aria-hidden="true">
            <span className="nl-gantt__today-chip">{today.label}</span>
          </span>
        </div>
        {legend}
      </section>
    );
  }
  const { layout, label, legend, editionsLabel, editionType, cutoffs, axisLabel, ticks, currentPeriod, today, strategyEnd, lanes, headers, className, ...rest } = props;
  const period = <span className="nl-gantt__current" style={{ insetInlineStart: pct(currentPeriod.from), inlineSize: pct(currentPeriod.to - currentPeriod.from) }} />;
  return (
    <section aria-label={label} className={cx('nl-gantt', 'nl-gantt--editions', className)} {...rest}>
      <div className="nl-gantt__frame">
        <div className="nl-gantt__lane nl-gantt__lane--editions">
          <span className="nl-gantt__lane-label nl-gantt__lane-label--row"><span className="nl-gantt__overline">{editionsLabel}</span><span className="nl-gantt__edition-type">{editionType}</span></span>
          <span className="nl-gantt__track">
            {period}
            {cutoffs.map((c, i) => <span key={i} className="nl-gantt__cutoff" style={{ insetInlineStart: pct(c.at) }}><button type="button" className="nl-gantt__open" onClick={c.onOpen} aria-label={c.openLabel}>{c.label}</button></span>)}
          </span>
        </div>
        <div className="nl-gantt__lane nl-gantt__lane--axis" aria-hidden="true">
          <span className="nl-gantt__lane-label nl-gantt__lane-label--row"><span className="nl-gantt__overline">{axisLabel}</span></span>
          <span className="nl-gantt__track">
            {period}
            {ticks.map((tk, i) => <span key={i} className="nl-gantt__tick" style={{ insetInlineStart: pct(tk.at) }}>{tk.label}</span>)}
            <span className="nl-gantt__flag nl-gantt__flag--today" style={{ insetInlineStart: pct(today.at) }}>{today.label}</span>
            <span className="nl-gantt__flag nl-gantt__flag--end" style={{ insetInlineEnd: pct(1 - strategyEnd.at) }}>{strategyEnd.label}</span>
          </span>
        </div>
        <ChartFigure label={label} data={{ headers: [headers.item, headers.status, headers.performance, headers.plannedEnd], rows: lanes.map((l) => [l.title, l.statusText, l.performance ?? '', l.plannedEnd?.label ?? '']) }}>
          {lanes.map((l, i) => (
            <div key={i} className={cx('nl-gantt__lane', l.isGoal && 'nl-gantt__lane--goal')}>
              <span className="nl-gantt__lane-label">
                <span className="nl-gantt__lane-title">{!l.isGoal && <span className="nl-gantt__sub" aria-hidden="true">↳</span>}{l.title}</span>
                {l.badges && <span className="nl-gantt__badges">{l.badges}</span>}
              </span>
              <span className="nl-gantt__track">
                {period}
                {cutoffs.map((c, j) => <span key={j} className="nl-gantt__cutline" style={{ insetInlineStart: pct(c.at) }} />)}
                <span className="nl-gantt__today" style={{ insetInlineStart: pct(today.at) }} />
                <span className="nl-gantt__end" style={{ insetInlineStart: pct(strategyEnd.at) }} />
                {l.segments.map((s, j) => <span key={j} className={cx('nl-gantt__segment', `nl-gantt--${s.status}`)} style={{ insetInlineStart: pct(s.from), inlineSize: pct(s.to - s.from) }} />)}
                {l.plannedEnd && <span className="nl-gantt__planned" style={{ insetInlineStart: pct(today.at), inlineSize: pct(l.plannedEnd.at - today.at) }} />}
                {l.cutoffs.map((st, j) => cutoffs[j] && <span key={j} className={cx('nl-gantt__dot', `nl-gantt--${st}`)} style={{ insetInlineStart: pct(cutoffs[j].at) }} />)}
                {l.plannedEnd && <span className={cx('nl-gantt__end-label', l.plannedEnd.at > 0.75 && 'nl-gantt__end-label--before')} style={l.plannedEnd.at > 0.75 ? { insetInlineEnd: pct(1 - l.plannedEnd.at) } : { insetInlineStart: pct(l.plannedEnd.at) }}>{l.plannedEnd.label}</span>}
              </span>
            </div>
          ))}
        </ChartFigure>
      </div>
      {legend}
    </section>
  );
}

/** Legend rows for the editions chart: a bold title, then swatches or Badges with labels. */
export function GanttLegend({ groups }: { groups: { title: ReactNode; items: { swatch?: GanttStatus | 'end' | 'planned' | 'cutoff'; badge?: ReactNode; label: ReactNode }[] }[] }) {
  return (
    <div className="nl-gantt__legend">
      {groups.map((g, i) => (
        <div key={i} className="nl-gantt__legend-row">
          <span className="nl-gantt__legend-title">{g.title}</span>
          {g.items.map((it, j) => <span key={j} className="nl-gantt__legend-item">{it.badge ?? <span className={cx('nl-gantt__swatch', it.swatch && `nl-gantt--${it.swatch}`)} aria-hidden="true" />}{it.label}</span>)}
        </div>
      ))}
    </div>
  );
}
