import type { ReactNode, TableHTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './ComparisonBarChart.css';

export interface ComparisonBarChartProps extends TableHTMLAttributes<HTMLTableElement> {
  /** The chart's name (table caption, visually hidden). */
  label: string;
  /** Figma `rows` slot: ComparisonBarRows. */
  children: ReactNode;
  /** Column headers; default "KPI" / "Variance" / "Status" (Arabic: ours). */
  headers?: { kpi: string; variance: string; status: string };
  /** Scale ticks over the bars (0–100). */
  ticks?: number[];
}

/** Handoff §17 ComparisonBarChart. A real table: KPI (row header), bars (decorative), variance, status; captions carry the numbers. */
export function ComparisonBarChart({ label, children, headers, ticks = [0, 25, 50, 75, 100], className, ...rest }: ComparisonBarChartProps) {
  const [ref, isRtl] = useIsRtl<HTMLTableElement>();
  const h = headers ?? (isRtl ? { kpi: 'المؤشر', variance: 'الفرق', status: 'الحالة' } : { kpi: 'KPI', variance: 'Variance', status: 'Status' });
  return (
    <table ref={ref} className={cx('nl-comparison-bar-chart', className)} {...rest}>
      <caption className="nl-visually-hidden">{label}</caption>
      <thead>
        <tr>
          <th scope="col">{h.kpi}</th>
          <td className="nl-comparison-bar-chart__scale" aria-hidden="true">
            {ticks.map((t) => <span key={t} className={`nl-comparison-bar-chart__tick${t === ticks[0] ? ' nl-comparison-bar-chart__tick--first' : t === ticks[ticks.length - 1] ? ' nl-comparison-bar-chart__tick--last' : ''}`} style={{ insetInlineStart: `${t}%` }}>{t}</span>)}
          </td>
          <th scope="col">{h.variance}</th>
          <th scope="col">{h.status}</th>
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}
