import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './DayGroup.css';

export interface DayGroupProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Figma `hasDay` + `day` / `dayAr`, e.g. "Today". */
  day?: ReactNode;
  /** Figma `date` / `dateAr`. */
  date: ReactNode;
  /** Figma `count`: exposed Badge (info), e.g. "8 events". */
  count?: ReactNode;
}

/** The heading of one day in an activity timeline (h3). */
export function DayGroup({ day, date, count, className, ...rest }: DayGroupProps) {
  return (
    <h3 className={cx('nl-day-group', className)} {...rest}>
      {day && <span className="nl-day-group__day">{day}</span>}
      <span className="nl-day-group__date">{date}</span>
      {count}
    </h3>
  );
}
