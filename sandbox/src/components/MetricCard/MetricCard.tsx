import { CircleQuestionMark } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { ProgressBar } from '../ProgressBar';
import { cx } from '../shared/cx';
import type { MetricCardVariantProps } from './MetricCard.variants';
import './MetricCard.css';

export interface MetricCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `value` / `valueAr`. */
  value?: ReactNode;
  /** Figma `hasDetail`. */
  hasDetail?: boolean;
  /** Figma `detail` / `detailAr`. */
  detail?: ReactNode;
  /** Figma `hasHelp`: a help button before the label (opens a Tooltip). */
  hasHelp?: boolean;
  /** Name of the help button. */
  helpLabel?: string;
  onHelp?: () => void;
  /** Figma `hasProgress`; handoff `progress={52}`: ProgressBar sm under the value. */
  progress?: number;
  /** Figma `tone`. */
  tone?: MetricCardVariantProps['tone'];
  /** Figma `surface`. */
  surface?: MetricCardVariantProps['surface'];
}

export function MetricCard({ label, value, hasDetail = false, detail, hasHelp = false, helpLabel, onHelp, progress, tone = 'neutral', surface = 'card', className, ...rest }: MetricCardProps) {
  return (
    <div className={cx('nl-metric-card', `nl-metric-card--${surface}`, `nl-metric-card--${tone}`, className)} {...rest}>
      <div className="nl-metric-card__label-row">
        {hasHelp && surface !== 'tinted' && (
          <button type="button" className="nl-metric-card__help" aria-label={helpLabel} onClick={onHelp}>
            <CircleQuestionMark aria-hidden="true" />
          </button>
        )}
        <span className="nl-metric-card__label">{label}</span>
      </div>
      <span className="nl-metric-card__value">{value}</span>
      {progress != null && surface !== 'tinted' && <ProgressBar value={progress} size="sm" hasLabel={false} aria-label={typeof label === 'string' ? label : undefined} />}
      {hasDetail && <span className="nl-metric-card__detail">{detail}</span>}
    </div>
  );
}
