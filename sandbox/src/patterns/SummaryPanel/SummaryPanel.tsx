import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './SummaryPanel.css';

export interface SummaryPanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr` (h2). */
  title: ReactNode;
  /** Figma `hasDescription` + `description`. */
  description?: ReactNode;
  /** Figma `hasBadge`: status Badge on the end. */
  badge?: ReactNode;
  /** Figma `value` / `valueAr`: the big number (Latin for percentages). */
  value: ReactNode;
  /** Figma `visual`: the SegmentedProgress / StatusBar (+ legend) / ProgressBar under the value. */
  visual?: ReactNode;
  /** Figma `footer` slot, e.g. CardMeta counts. */
  footer?: ReactNode;
}

/** Handoff §17 SummaryPanel: a dashboard summary block (a section). */
export function SummaryPanel({ title, description, badge, value, visual, footer, className, ...rest }: SummaryPanelProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cx('nl-summary-panel', className)} {...rest}>
      <div className="nl-summary-panel__header">
        <div className="nl-summary-panel__title-block">
          <h2 id={id} className="nl-summary-panel__title">{title}</h2>
          {description && <p className="nl-summary-panel__description">{description}</p>}
        </div>
        {badge}
      </div>
      <div className="nl-summary-panel__body">
        <p className="nl-summary-panel__value">{value}</p>
        {visual}
        {footer}
      </div>
    </section>
  );
}
