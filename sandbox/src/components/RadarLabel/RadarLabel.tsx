import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { RadarLabelVariantProps } from './RadarLabel.variants';
import './RadarLabel.css';

export interface RadarLabelProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `label` / `labelAr`: the axis name. */
  label: ReactNode;
  /** Figma `hasValue` + `value` / `valueAr` (a percentage, Latin). */
  value?: ReactNode;
  /** Figma `tone`: the value colour. */
  tone?: RadarLabelVariantProps['tone'];
}

/** Axis label around a RadarChart. Decorative inside the chart (the data table carries the values). */
export function RadarLabel({ label, value, tone = 'neutral', className, ...rest }: RadarLabelProps) {
  return (
    <span className={cx('nl-radar-label', `nl-radar-label--${tone}`, className)} {...rest}>
      <span className="nl-radar-label__label">{label}</span>
      {value != null && <span className="nl-radar-label__value">{value}</span>}
    </span>
  );
}
