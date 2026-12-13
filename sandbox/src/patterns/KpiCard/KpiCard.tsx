import { ChevronDown, ChevronUp } from 'lucide-react';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './KpiCard.css';

export interface KpiCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `hasOverline` + `overline` / `overlineAr`, e.g. the enabler. */
  overline?: ReactNode;
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `meta` / `metaAr`. */
  meta?: ReactNode;
  /** Figma `value` / `valueAr` (Latin) + `valueLabel` / `valueLabelAr`. */
  value: ReactNode;
  valueLabel?: ReactNode;
  /** Figma `isExpanded` + `body` slot (shown when expanded). */
  isExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
  children?: ReactNode;
}

/** A collapsible KPI summary: the header is a disclosure button (aria-expanded / aria-controls). */
export function KpiCard({ overline, title, meta, value, valueLabel, isExpanded = false, onExpandedChange, children, className, ...rest }: KpiCardProps) {
  const bodyId = useId();
  const Chevron = isExpanded ? ChevronUp : ChevronDown;
  return (
    <article className={cx('nl-kpi-card', className)} {...rest}>
      <button type="button" className="nl-kpi-card__header" aria-expanded={isExpanded} aria-controls={bodyId} onClick={() => onExpandedChange?.(!isExpanded)}>
        <span className="nl-kpi-card__title-block">
          {overline && <span className="nl-kpi-card__overline">{overline}</span>}
          <span className="nl-kpi-card__title">{title}</span>
          {meta && <span className="nl-kpi-card__meta">{meta}</span>}
        </span>
        <span className="nl-kpi-card__value-block">
          <span className="nl-kpi-card__value">{value}</span>
          {valueLabel && <span className="nl-kpi-card__meta">{valueLabel}</span>}
        </span>
        <Chevron className="nl-kpi-card__chevron" aria-hidden="true" />
      </button>
      <div id={bodyId} className="nl-kpi-card__body" hidden={!isExpanded}>{children}</div>
    </article>
  );
}
