import type { HTMLAttributes } from 'react';
import { ChartFigure } from '../shared/ChartFigure';
import '../shared/ChartFigure.css';
import { cx } from '../shared/cx';
import type { PieChartVariantProps } from './PieChart.variants';
import './PieChart.css';

export type PieStatusTone = 'success' | 'warning' | 'error' | 'progress' | 'track';

export interface PieChartProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The chart's name (figure name and table caption). */
  label: string;
  /** Slices from the top, clockwise (counter-clockwise in RTL). */
  data: { label: string; value: number; tone?: PieStatusTone }[];
  /** Figma `type`. */
  type?: PieChartVariantProps['type'];
  /** Figma `palette`: series = chart.series.1–6 in order; status = each slice's `tone` (status splits only, handoff). */
  palette?: PieChartVariantProps['palette'];
  /** Name of the value column; values are shown as a share in the table. */
  valueLabel?: string;
}

const R = 50;
const point = (a: number, r: number) => [50 + r * Math.sin(a), 50 - r * Math.cos(a)];

/** Handoff PieChart: arcs from each value's share of the total. */
export function PieChart({ label, data, type = 'pie', palette = 'series', valueLabel = 'Share', className, ...rest }: PieChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const inner = type === 'donut' ? R * 0.6 : 0;
  let start = 0;
  const slices = data.map((d, i) => {
    const sweep = (d.value / total) * Math.PI * 2;
    const end = start + sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const [x1, y1] = point(start, R);
    const [x2, y2] = point(end - (sweep >= Math.PI * 2 ? 0.0001 : 0), R);
    let dPath = `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2}`;
    if (inner) {
      const [x3, y3] = point(end - (sweep >= Math.PI * 2 ? 0.0001 : 0), inner);
      const [x4, y4] = point(start, inner);
      dPath += ` L ${x3} ${y3} A ${inner} ${inner} 0 ${large} 0 ${x4} ${y4} Z`;
    } else dPath += ' L 50 50 Z';
    start = end;
    const fill = palette === 'series' ? `series-${(i % 6) + 1}` : `status-${d.tone ?? 'track'}`;
    return <path key={i} className={`nl-pie-chart__slice nl-pie-chart__slice--${fill}`} d={dPath} vectorEffect="non-scaling-stroke" />;
  });
  return (
    <ChartFigure className={cx('nl-pie-chart', `nl-pie-chart--${type}`, className)} label={label} data={{ headers: [label, valueLabel], rows: data.map((d) => [d.label, `${Math.round((d.value / total) * 100)}%`]) }} {...rest}>
      <svg className="nl-pie-chart__svg" viewBox="-2 -2 104 104">{slices}</svg>
    </ChartFigure>
  );
}
