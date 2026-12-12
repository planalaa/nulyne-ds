import type { HTMLAttributes, ReactNode } from 'react';
import { ProgressBar, type ProgressBarProps } from '../ProgressBar';
import { cx } from '../shared/cx';
import './CardProgress.css';

export interface CardProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `label` / `labelAr` ("Progress:"). */
  label?: ReactNode;
  /** Figma `value` / `valueAr` ("2/5 Submitted"). */
  valueText?: ReactNode;
  /** The bar value 0–100. */
  value?: number;
  /** The bar tone (handoff: success at 100%). */
  tone?: ProgressBarProps['tone'];
}

export function CardProgress({ label, valueText, value = 0, tone = 'neutral', className, ...rest }: CardProgressProps) {
  return (
    <div className={cx('nl-card-progress', className)} {...rest}>
      <div className="nl-card-progress__row">
        <span className="nl-card-progress__label">{label}</span>
        <span className="nl-card-progress__value">{valueText}</span>
      </div>
      <ProgressBar value={value} tone={tone} hasLabel={false} aria-label={typeof label === 'string' ? label.replace(/:$/, '') : undefined} aria-valuetext={typeof valueText === 'string' ? valueText : undefined} />
    </div>
  );
}
