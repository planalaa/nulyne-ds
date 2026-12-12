import type { HTMLAttributes, ReactNode } from 'react';
import { ProgressBar } from '../ProgressBar';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { ProgressSummaryVariantProps } from './ProgressSummary.variants';
import './ProgressSummary.css';

export interface ProgressSummaryProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasDescription`. */
  hasDescription?: boolean;
  /** Figma `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `value` (percent, Latin). */
  value?: number;
  /** Figma `valueLabel` / `valueLabelAr` ("Complete"), summary layout. */
  valueLabel?: ReactNode;
  /** Figma `hasAction`. */
  hasAction?: boolean;
  /** The exposed Link (handoff `action={<Link…>Save & Exit</Link>}`). */
  action?: ReactNode;
  /** Figma `layout`. */
  layout?: ProgressSummaryVariantProps['layout'];
}

export function ProgressSummary({ title, hasDescription = true, description, value = 0, valueLabel, hasAction = true, action, layout = 'question', className, ...rest }: ProgressSummaryProps) {
  const [ref, isRtl] = useIsRtl<HTMLElement>();
  const pct = `${Math.round(value)}%`;
  return (
    <section ref={ref} className={cx('nl-progress-summary', `nl-progress-summary--${layout}`, className)} {...rest}>
      <div className="nl-progress-summary__header">
        <div className="nl-progress-summary__title-block">
          <h2 className="nl-progress-summary__title">{title}</h2>
          {hasDescription && <p className="nl-progress-summary__description">{description}</p>}
        </div>
        {layout === 'question' && hasAction && action}
        {layout === 'summary' && (
          <div className="nl-progress-summary__value">
            <span className="nl-progress-summary__percent" dir="ltr">
              {pct}
            </span>
            <span className="nl-progress-summary__value-label">{valueLabel}</span>
          </div>
        )}
      </div>
      {layout === 'question' && (
        <p className="nl-progress-summary__progress-label">
          {/* "التقدم:" is our translation. */}
          {isRtl ? 'التقدم:' : 'Progress:'}{' '}
          <span className="nl-progress-summary__progress-value" dir="ltr">
            {pct}
          </span>
        </p>
      )}
      <ProgressBar value={value} hasLabel={false} aria-label={typeof title === 'string' ? title : isRtl ? 'التقدم' : 'Progress'} />
    </section>
  );
}
