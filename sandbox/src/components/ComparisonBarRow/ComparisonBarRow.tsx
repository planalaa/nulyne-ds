import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { ComparisonBarRowVariantProps } from './ComparisonBarRow.variants';
import './ComparisonBarRow.css';

export interface ComparisonBarRowProps extends Omit<HTMLAttributes<HTMLTableRowElement>, 'title'> {
  /** Figma `title` / `titleAr`: the KPI (row header). */
  title: ReactNode;
  /** Figma `caption` / `captionAr`: the numbers in words, e.g. "Target 100 · Actual 78" (the bars repeat it visually). */
  caption?: ReactNode;
  /** Target and actual, 0–100 of the scale; bar width = value % (handoff §17: computed). */
  target: number;
  actual?: number;
  /** Figma `hasActual`. */
  hasActual?: boolean;
  /** Figma `variance` / `varianceAr`, e.g. "−22". */
  variance: ReactNode;
  /** Figma `varianceTone`. */
  varianceTone?: ComparisonBarRowVariantProps['varianceTone'];
  /** Status Badge. */
  status?: ReactNode;
}

/** One row (tr) of a ComparisonBarChart table. The bars cell is decorative; the caption carries the numbers. */
export function ComparisonBarRow({ title, caption, target, actual = 0, hasActual = true, variance, varianceTone = 'neutral', status, className, ...rest }: ComparisonBarRowProps) {
  const w = (v: number) => `${Math.max(0, Math.min(100, v))}%`;
  return (
    <tr className={cx('nl-comparison-bar-row', className)} {...rest}>
      <th scope="row" className="nl-comparison-bar-row__kpi">
        <span className="nl-comparison-bar-row__title">{title}</span>
        {caption && <span className="nl-comparison-bar-row__caption">{caption}</span>}
      </th>
      <td className="nl-comparison-bar-row__bars" aria-hidden="true">
        {[25, 50, 75].map((g) => <span key={g} className="nl-comparison-bar-row__grid" style={{ insetInlineStart: `${g}%` }} />)}
        <span className="nl-comparison-bar-row__track"><span className="nl-comparison-bar-row__target" style={{ inlineSize: w(target) }} /></span>
        {hasActual && <span className="nl-comparison-bar-row__track"><span className="nl-comparison-bar-row__actual" style={{ inlineSize: w(actual) }} /></span>}
      </td>
      <td className={cx('nl-comparison-bar-row__variance', `nl-comparison-bar-row__variance--${varianceTone}`)}>{variance}</td>
      <td className="nl-comparison-bar-row__status">{status}</td>
    </tr>
  );
}
