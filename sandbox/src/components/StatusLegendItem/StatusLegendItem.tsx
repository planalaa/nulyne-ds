import type { LiHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { StatusTone } from '../shared/statusTones';
import '../shared/statusTones.css';
import './StatusLegendItem.css';

export interface StatusLegendItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'value'> {
  /** Figma `label` / `labelAr`. */
  label: ReactNode;
  /** Figma `hasValue` + `value` / `valueAr` (a count: Arabic-Indic in RTL). */
  value?: ReactNode;
  /** Figma `hasPercent` + `percent` / `percentAr` (Latin). */
  percent?: ReactNode;
  /** Figma `tone`. */
  tone?: StatusTone;
  /** Figma `layout`: inline (label fills, values at the end) or stacked (value under the label). */
  layout?: 'inline' | 'stacked';
}

/** Handoff §17 StatusLegendItem: li in a ul next to its StatusBar. */
export function StatusLegendItem({ label, value, percent, tone = 'success', layout = 'inline', className, ...rest }: StatusLegendItemProps) {
  const dot = <span className={cx('nl-status-legend-item__dot', `nl-tone--${tone}`)} aria-hidden="true" />;
  const values = (
    <>
      {value != null && <span className="nl-status-legend-item__value">{value}</span>}
      {percent != null && <span className="nl-status-legend-item__percent">{percent}</span>}
    </>
  );
  return (
    <li className={cx('nl-status-legend-item', `nl-status-legend-item--${layout}`, className)} {...rest}>
      {layout === 'inline' ? (
        <>
          {dot}
          <span className="nl-status-legend-item__label">{label}</span>
          {values}
        </>
      ) : (
        <>
          <span className="nl-status-legend-item__row">{dot}<span className="nl-status-legend-item__label">{label}</span></span>
          <span className="nl-status-legend-item__row nl-status-legend-item__row--values">{values}</span>
        </>
      )}
    </li>
  );
}
