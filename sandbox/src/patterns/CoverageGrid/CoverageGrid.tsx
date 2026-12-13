import '../../components/shared/VisuallyHidden.css';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '../../components/Button';
import { PeriodChip, type PeriodChipProps } from '../../components/PeriodChip';
import { cx } from '../../components/shared/cx';
import './CoverageGrid.css';

type Status = NonNullable<PeriodChipProps['status']>;

export interface CoverageGridProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Names the block (h2, visually hidden: the scope Select is the visible title). */
  label: string;
  /** The scope Select (Figma `scope`). */
  scope?: ReactNode;
  /** e.g. "Editions, 2025–2027". */
  range?: ReactNode;
  /** Summary counts: number (font.title.md, tone colour) + label. */
  counts: { value: ReactNode; label: ReactNode; tone?: 'primary' | 'warning' | 'error' }[];
  hideLabel?: string;
  onHide?: () => void;
  /** Figma `rows` slot: one row per year, each a list of PeriodChips. */
  rows: { year: string; chips: PeriodChipProps[] }[];
  /** Legend labels per status. */
  legend: { status: Status | 'draft'; label: ReactNode }[];
}

/** Which editions exist per period: a row of PeriodChips per year, summary counts and a legend. */
export function CoverageGrid({ label, scope, range, counts, hideLabel, onHide, rows, legend, className, ...rest }: CoverageGridProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cx('nl-coverage-grid', className)} {...rest}>
      <h2 id={id} className="nl-visually-hidden">{label}</h2>
      <div className="nl-coverage-grid__summary">
        {scope}
        {range && <span className="nl-coverage-grid__range">{range}</span>}
        {counts.map((c, i) => <span key={i} className="nl-coverage-grid__count"><span className={cx('nl-coverage-grid__value', `nl-coverage-grid__value--${c.tone ?? 'primary'}`)}>{c.value}</span> <span className="nl-coverage-grid__count-label">{c.label}</span></span>)}
        {hideLabel && <Button className="nl-coverage-grid__hide" variant="link" size="sm" onClick={onHide}>{hideLabel}</Button>}
      </div>
      <div className="nl-coverage-grid__rows">
        {rows.map((r) => (
          <div key={r.year} className="nl-coverage-grid__row">
            <h3 id={`${id}-${r.year}`} className="nl-coverage-grid__year">{r.year}</h3>
            <ul className="nl-coverage-grid__chips" aria-labelledby={`${id}-${r.year}`}>{r.chips.map((c, i) => <li key={i}><PeriodChip {...c} /></li>)}</ul>
          </div>
        ))}
      </div>
      <ul className="nl-coverage-grid__legend">
        {legend.map((l) => <li key={l.status}><span className={cx('nl-coverage-grid__swatch', `nl-coverage-grid__swatch--${l.status}`)} aria-hidden="true" />{l.label}</li>)}
      </ul>
    </section>
  );
}
