import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { StatusTone } from '../shared/statusTones';
import '../shared/statusTones.css';
import './StatusBarSegment.css';

export interface StatusBarSegmentProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `tone`. */
  tone?: StatusTone;
  /** Its share: the segment grows by its value (handoff §17). */
  value: number;
}

/** One segment of a StatusBar (decorative; the StatusBar's table carries the data). */
export function StatusBarSegment({ tone = 'success', value, className, style, ...rest }: StatusBarSegmentProps) {
  return <span className={cx('nl-status-bar-segment', `nl-tone--${tone}`, className)} style={{ flexGrow: value, ...style }} {...rest} />;
}
