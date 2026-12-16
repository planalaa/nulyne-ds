import type { HTMLAttributes } from 'react';
import { RadarLabel } from '../RadarLabel';
import type { RadarLabelVariantProps } from '../RadarLabel/RadarLabel.variants';
import { ChartFigure } from '../shared/ChartFigure';
import '../shared/ChartFigure.css';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './RadarChart.css';

export interface RadarChartProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The chart's name (figure name and table caption). */
  label: string;
  /** One axis per item, from the top, clockwise (counter-clockwise in RTL). Values 0–100. Figma `axes`: 5 or 8. */
  data: { label: string; value: number; tone?: RadarLabelVariantProps['tone'] }[];
  /** Show values under the axis labels (axes=8, toned RadarLabels). */
  showValues?: boolean;
  /** Scale rings, as % of the radius (axes=5: thirds; axes=8: 25–100 with labels). */
  rings?: number[];
  showScale?: boolean;
  valueLabel?: string;
}

/** Handoff §17 RadarChart. Points at value % of the radius on equal angles; fill chart.series.4 at 10% under a 2px line. */
export function RadarChart({ label, data, showValues = data.length > 5, rings = data.length > 5 ? [25, 50, 75, 100] : [100 / 3, 200 / 3, 100], showScale = data.length > 5, valueLabel = 'Score', className, ...rest }: RadarChartProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const n = data.length;
  const angle = (i: number) => ((isRtl ? -1 : 1) * (i * 2 * Math.PI)) / n;
  const at = (i: number, r: number) => [50 + (r / 2) * Math.sin(angle(i)), 50 - (r / 2) * Math.cos(angle(i))];
  const poly = (r: (i: number) => number) => data.map((_, i) => at(i, r(i)).join(',')).join(' ');
  return (
    <ChartFigure className={cx('nl-radar-chart', n > 5 && 'nl-radar-chart--large', className)} label={label} data={{ headers: [label, valueLabel], rows: data.map((d) => [d.label, `${d.value}%`]) }} {...rest}>
      <div ref={ref} className="nl-radar-chart__body">
        <svg className="nl-radar-chart__svg" viewBox="0 0 100 100">
          {rings.map((r) => <polygon key={r} className="nl-radar-chart__ring" points={poly(() => r)} vectorEffect="non-scaling-stroke" />)}
          {data.map((_, i) => { const [x, y] = at(i, 100); return <line key={i} className="nl-radar-chart__spoke" x1="50" y1="50" x2={x} y2={y} vectorEffect="non-scaling-stroke" />; })}
          <polygon className="nl-radar-chart__fill" points={poly((i) => Math.max(0, Math.min(100, data[i].value)))} />
          <polygon className="nl-radar-chart__line" points={poly((i) => Math.max(0, Math.min(100, data[i].value)))} vectorEffect="non-scaling-stroke" />
        </svg>
        {showScale && rings.map((r) => <span key={r} className="nl-radar-chart__scale nl-chart-axis-text" style={{ top: `${50 - r / 2}%` }}>{Math.round(r)}%</span>)}
        {data.map((d, i) => {
          const [x, y] = at(i, 100);
          const sx = Math.sin(angle(i));
          const cy = -Math.cos(angle(i));
          // The label box sits outside the point: half its own size plus a gap (a full step sideways on the diagonals).
          const side = sx / Math.max(Math.abs(sx), Math.abs(cy));
          return (
            <RadarLabel
              key={i}
              className="nl-radar-chart__label"
              style={{ left: `${x}%`, top: `${y}%`, transform: `translate(calc(-50% + ${side} * (50% + var(--_label-gap-x))), calc(-50% + ${cy} * (50% + var(--_label-gap-y))))` }}
              label={d.label}
              value={showValues ? `${d.value}%` : undefined}
              tone={showValues ? d.tone : 'neutral'}
            />
          );
        })}
      </div>
    </ChartFigure>
  );
}
