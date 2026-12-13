import type { HTMLAttributes, ReactNode } from 'react';
import { Badge } from '../Badge';
import { cx } from '../shared/cx';
import { VisuallyHidden } from '../shared/VisuallyHidden';
import './DateRange.css';

export interface DateRangeProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `startLabel` / `start` (+Ar). */
  startLabel: string;
  start: string;
  /** Figma `endLabel` / `end` (+Ar). */
  endLabel: string;
  end: string;
  /** Figma `hasDuration`: Badge info on the line, e.g. "18 months". */
  duration?: string;
  /** dateTime values for the two <time> elements (ISO). */
  startDateTime?: string;
  endDateTime?: string;
}

/** Handoff G12 A: read as one text "Start Apr 1, 2026 – End Sep 30, 2027 (18 months)"; the line is decorative. */
export function DateRange({ startLabel, start, endLabel, end, duration, startDateTime, endDateTime, className, ...rest }: DateRangeProps) {
  const part = (label: string, date: string, dt?: string, edge?: ReactNode) => (
    <span className="nl-date-range__part">
      <span className="nl-date-range__label">{label}</span>
      <time className="nl-date-range__date" dateTime={dt}>{date}</time>
      {edge}
    </span>
  );
  return (
    <div className={cx('nl-date-range', className)} {...rest}>
      {part(startLabel, start, startDateTime, <VisuallyHidden> – </VisuallyHidden>)}
      <span className="nl-date-range__track" aria-hidden="true">
        <span className="nl-date-range__dot" />
        <span className="nl-date-range__line" />
        <span className="nl-date-range__dot" />
        {duration && <Badge className="nl-date-range__duration" tone="info">{duration}</Badge>}
      </span>
      {part(endLabel, end, endDateTime, duration && <VisuallyHidden> ({duration})</VisuallyHidden>)}
    </div>
  );
}
