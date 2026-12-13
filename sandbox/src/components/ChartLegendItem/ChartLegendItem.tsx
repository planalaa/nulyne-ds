import type { LiHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { ChartLegendItemVariantProps } from './ChartLegendItem.variants';
import './ChartLegendItem.css';

export interface ChartLegendItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Figma `label` / `labelAr`. */
  label: ReactNode;
  /** Figma `series`: chart.series.N. */
  series?: ChartLegendItemVariantProps['series'];
}

/** A legend entry (li in a ul). The swatch is decorative; the chart's data table carries the values. */
export function ChartLegendItem({ label, series = 1, className, ...rest }: ChartLegendItemProps) {
  return (
    <li className={cx('nl-chart-legend-item', `nl-chart-legend-item--series-${series}`, className)} {...rest}>
      <span className="nl-chart-legend-item__swatch" aria-hidden="true" />
      {label}
    </li>
  );
}
