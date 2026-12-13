import type { HTMLAttributes } from 'react';
import { StatusBarSegment } from '../StatusBarSegment';
import { ChartFigure } from '../shared/ChartFigure';
import '../shared/ChartFigure.css';
import { cx } from '../shared/cx';
import type { StatusTone } from '../shared/statusTones';
import './StatusBar.css';

export interface StatusBarProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The bar's name (figure name and table caption). */
  label: string;
  /** Figma `segments` slot, as data: each segment's tone, share and name. Starts at the inline start (right in RTL). */
  segments: { tone: StatusTone; value: number; label: string; text?: string }[];
  valueLabel?: string;
}

/** Handoff §17 StatusBar: segments in a 12-high rounded bar (gap space.3xs), next to a StatusLegendItem list. */
export function StatusBar({ label, segments, valueLabel = 'Value', className, ...rest }: StatusBarProps) {
  return (
    <ChartFigure className={cx('nl-status-bar', className)} label={label} data={{ headers: [label, valueLabel], rows: segments.map((s) => [s.label, s.text ?? String(s.value)]) }} {...rest}>
      <div className="nl-status-bar__track">
        {segments.map((s, i) => <StatusBarSegment key={i} tone={s.tone} value={s.value} />)}
      </div>
    </ChartFigure>
  );
}
