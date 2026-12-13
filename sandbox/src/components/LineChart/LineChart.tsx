import type { HTMLAttributes } from 'react';
import { ChartFigure } from '../shared/ChartFigure';
import '../shared/ChartFigure.css';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './LineChart.css';

export interface LineChartProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The chart's name (figure name and table caption). */
  label: string;
  /** Points in reading order (Figma `points`: 5 or 7). RTL mirrors the x axis. */
  data: { label: string; value: number }[];
  /** y scale (Figma: 0–5 for 5 points, 1–5 for 7). */
  min?: number;
  max?: number;
  /** Figma `hasValueLabels`: the value above each point. */
  hasValueLabels?: boolean;
  /** Name of the value column in the table. */
  valueLabel?: string;
  format?: (v: number) => string;
}

/** Handoff §5 / 22 Nov LineChart. Points are spread evenly; y = (value − min) / (max − min) of the plot. */
export function LineChart({ label, data, min = 0, max = 5, hasValueLabels = false, valueLabel = 'Score', format = (v) => v.toFixed(1), className, ...rest }: LineChartProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const n = data.length;
  const x = (i: number) => { const p = n > 1 ? ((i + 0.5) / n) * 100 : 50; return isRtl ? 100 - p : p; };
  const y = (v: number) => 100 - ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * 100;
  const ticks = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  return (
    <ChartFigure className={cx('nl-line-chart', className)} label={label} data={{ headers: [label, valueLabel], rows: data.map((d) => [d.label, format(d.value)]) }} {...rest}>
      <div ref={ref} className="nl-line-chart__body">
        <div className="nl-line-chart__axis">
          {ticks.map((t) => <span key={t} className="nl-line-chart__tick nl-chart-axis-text" style={{ insetBlockStart: `${y(t)}%` }}>{t}</span>)}
        </div>
        <div className="nl-line-chart__plot">
          {ticks.map((t) => <span key={t} className="nl-line-chart__grid-h" style={{ insetBlockStart: `${y(t)}%` }} />)}
          {data.map((_, i) => <span key={i} className="nl-line-chart__grid-v" style={{ left: `${x(i)}%` }} />)}
          <svg className="nl-line-chart__svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polyline className="nl-line-chart__line" points={data.map((d, i) => `${x(i)},${y(d.value)}`).join(' ')} vectorEffect="non-scaling-stroke" />
          </svg>
          {data.map((d, i) => (
            <span key={i} className="nl-line-chart__point" style={{ left: `${x(i)}%`, top: `${y(d.value)}%` }}>
              {hasValueLabels && <span className="nl-line-chart__value">{format(d.value)}</span>}
            </span>
          ))}
        </div>
        <div className="nl-line-chart__labels">
          {data.map((d, i) => <span key={i} className="nl-line-chart__label nl-chart-axis-text nl-chart-axis-text--label" style={{ left: `${x(i)}%` }}>{d.label}</span>)}
        </div>
      </div>
    </ChartFigure>
  );
}
