import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { HeatmapCellVariantProps } from './HeatmapCell.variants';
import './HeatmapCell.css';

export interface HeatmapCellProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma `count` / `countAr` (Latin digits in RTL too, Mustafa #23). */
  count: ReactNode;
  /** Figma `severity`: chart.level.1–5; none = no tint. */
  severity?: HeatmapCellVariantProps['severity'];
  /** Figma `intensity`: tint strength (low / medium / high; bands are a product rule). */
  intensity?: HeatmapCellVariantProps['intensity'];
  /** Figma `isSelected`: the open cell (its Tooltip list shows). */
  isSelected?: boolean;
}

/** Handoff §17 HeatmapCell: a button in the risk grid; name it with row, column and count (aria-label). */
export function HeatmapCell({ count, severity = 'severe', intensity = 'low', isSelected = false, type = 'button', className, ...rest }: HeatmapCellProps) {
  return (
    <button type={type} aria-pressed={isSelected} className={cx('nl-heatmap-cell', `nl-heatmap-cell--severity-${severity}`, `nl-heatmap-cell--intensity-${intensity}`, isSelected && 'nl-heatmap-cell--selected', className)} {...rest}>
      <span className="nl-heatmap-cell__tint" aria-hidden="true" />
      <span className="nl-heatmap-cell__count">{count}</span>
    </button>
  );
}
