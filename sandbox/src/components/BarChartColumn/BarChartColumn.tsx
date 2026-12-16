import type { HTMLAttributes, ReactNode } from 'react';
import { ClampedLabel } from '../shared/ClampedLabel';
import { cx } from '../shared/cx';
import type { BarChartColumnVariantProps } from './BarChartColumn.variants';
import './BarChartColumn.css';

export interface BarChartColumnProps extends HTMLAttributes<HTMLDivElement> {
  /** 0–100: the bar height is value % of the bar area (handoff §17: computed, not Figma padding). */
  value: number;
  /** Figma `hasValue` + `value` / `valueAr`: the text above the bar, e.g. "86%". */
  valueLabel?: ReactNode;
  /** Figma `label` / `labelAr`: the category under the bar. Max 2 lines; a cut label shows its full name in a Tooltip (16 Dec). */
  label?: string;
  /** Figma `tone`. */
  tone?: BarChartColumnVariantProps['tone'];
  /** Figma `state=muted`: not in the selected status (status Tabs filter). */
  isMuted?: boolean;
}

/** One column of BarChart `palette="status"`. Decorative inside the chart (the chart's table carries the data). */
export function BarChartColumn({ value, valueLabel, label, tone = 'success', isMuted = false, className, style, ...rest }: BarChartColumnProps) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={cx('nl-bar-chart-column', `nl-bar-chart-column--${tone}`, isMuted && 'nl-bar-chart-column--muted', className)} style={style} {...rest}>
      <div className="nl-bar-chart-column__area">
        {valueLabel != null && <span className="nl-bar-chart-column__value">{valueLabel}</span>}
        <span className="nl-bar-chart-column__bar" style={{ blockSize: `${v}%` }} />
      </div>
      {label != null && <ClampedLabel text={label} className="nl-bar-chart-column__label nl-chart-axis-text--label" />}
    </div>
  );
}
