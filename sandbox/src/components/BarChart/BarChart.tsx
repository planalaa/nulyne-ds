import type { HTMLAttributes } from 'react';
import { BarChartColumn } from '../BarChartColumn';
import { ChartFigure } from '../shared/ChartFigure';
import '../shared/ChartFigure.css';
import { ClampedLabel } from '../shared/ClampedLabel';
import { cx } from '../shared/cx';
import type { BarChartVariantProps } from './BarChart.variants';
import './BarChart.css';

export type BarChartTone = 'success' | 'warning' | 'error' | 'neutral';

export interface BarChartProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The chart's name (figure name and table caption). */
  label: string;
  /** Figma `palette`: series = grouped bars in chart.series.N on a score scale; status = one BarChartColumn per category. */
  palette?: BarChartVariantProps['palette'];
  /** Categories in reading order; `values` has one value per series (status: one). RTL reverses the order. */
  data: { label: string; values: number[]; tone?: BarChartTone; isMuted?: boolean }[];
  /** Series names (palette series), for the legend and the table. */
  series?: string[];
  /** Scale: 0 to max (series 5, status 100), with ticks every `step`. */
  max?: number;
  step?: number;
  /** Text of a value, e.g. (v) => `${v}%`. */
  format?: (v: number) => string;
  /** Table headers: the category column and (status palette) the value column. */
  categoryLabel?: string;
  valueLabel?: string;
  /** Figma `hasThreshold` + `thresholdLabel` / `thresholdLabelAr` (status): dashed line at its value. */
  threshold?: { value: number; label: string };
}

/** Handoff §17 BarChart. Geometry from values: bar height = value / max of the plot; ticks and threshold at their value. */
export function BarChart({ label, palette = 'status', data, series = [], max = palette === 'status' ? 100 : 5, step = palette === 'status' ? 25 : 1, format = palette === 'status' ? (v) => `${v}%` : (v) => String(v), threshold, categoryLabel, valueLabel, className, ...rest }: BarChartProps) {
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
  const pct = (v: number) => `${(Math.max(0, Math.min(max, v)) / max) * 100}%`;
  const headers = [categoryLabel ?? label, ...(palette === 'series' ? series : [valueLabel ?? label])];
  return (
    <ChartFigure className={cx('nl-bar-chart', `nl-bar-chart--${palette}`, className)} label={label} data={{ headers, rows: data.map((d) => [d.label, ...d.values.map(format)]) }} isLabelled={palette === 'status'} {...rest}>
      <div className="nl-bar-chart__body">
        <div className="nl-bar-chart__axis" aria-hidden="true">
          {ticks.map((t) => <span key={t} className="nl-bar-chart__tick nl-chart-axis-text" style={{ insetBlockEnd: pct(t) }}>{format(t)}</span>)}
        </div>
        <div className="nl-bar-chart__plot" aria-hidden="true">
          {palette === 'series' && ticks.slice(0, -1).map((t, i) => (i % 2 === 0 ? <span key={`b${t}`} className="nl-bar-chart__band" style={{ insetBlockEnd: pct(t), blockSize: pct(step) }} /> : null))}
          {ticks.map((t) => <span key={t} className="nl-bar-chart__grid" style={{ insetBlockEnd: pct(t) }} />)}
          {threshold && (
            <span className="nl-bar-chart__threshold" style={{ insetBlockEnd: pct(threshold.value) }}>
              <span className="nl-bar-chart__threshold-label">{threshold.label}</span>
            </span>
          )}
          <div className="nl-bar-chart__groups">
            {data.map((d, i) =>
              palette === 'status' ? (
                <BarChartColumn key={i} className="nl-bar-chart__column" value={(d.values[0] / max) * 100} valueLabel={format(d.values[0])} tone={d.tone ?? 'success'} isMuted={d.isMuted} />
              ) : (
                <div key={i} className="nl-bar-chart__group">
                  {d.values.map((v, j) => <span key={j} className={`nl-bar-chart__bar nl-bar-chart__bar--series-${j + 1}`} style={{ blockSize: pct(v) }} />)}
                </div>
              ),
            )}
          </div>
        </div>
        <div className="nl-bar-chart__labels">
          {/* The first and last tooltips open inwards, so they stay on the page. */}
          {data.map((d, i) => {
            const cls = cx('nl-bar-chart__label nl-chart-axis-text nl-chart-axis-text--label', d.isMuted && 'nl-bar-chart__label--muted');
            return (
              <div key={i} className="nl-bar-chart__label-cell">
                {palette === 'status' ? <ClampedLabel text={d.label} className={cls} placement={i === 0 ? 'end' : i === data.length - 1 ? 'start' : 'top'} /> : <span className={cls}>{d.label}</span>}
              </div>
            );
          })}
        </div>
      </div>
    </ChartFigure>
  );
}
