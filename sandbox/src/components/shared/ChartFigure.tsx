import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';
import './VisuallyHidden.css';

export interface ChartData {
  /** Column headers of the data table (first = the category). */
  headers: string[];
  /** One row per category: the category, then its values as text. */
  rows: (string | number)[][];
}

export interface ChartFigureProps extends HTMLAttributes<HTMLElement> {
  /** The chart's name: the table caption and the figure's name. */
  label: string;
  /** The data, as a table for screen readers (batch 10 D1 A: visually hidden). */
  data: ChartData;
  /** The drawing: hidden from screen readers. */
  children: ReactNode;
  /** The drawing has focusable labels: the chart hides its other parts itself. */
  isLabelled?: boolean;
}

/**
 * Charts are reference SVG / CSS; swap for the chosen chart library (front-end has not picked one).
 * A figure: the drawing is aria-hidden and a visually hidden table carries the same data.
 */
export function ChartFigure({ label, data, children, isLabelled = false, className, ...rest }: ChartFigureProps) {
  return (
    <figure className={cx('nl-chart-figure', className)} aria-label={label} {...rest}>
      <div className="nl-chart-figure__drawing" aria-hidden={isLabelled ? undefined : true}>{children}</div>
      <table className="nl-visually-hidden">
        <caption>{label}</caption>
        <thead>
          <tr>{data.headers.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {data.rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
