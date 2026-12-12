import type { HTMLAttributes, ReactNode } from 'react';
import { Badge } from '../Badge';
import { ProgressBar } from '../ProgressBar';
import { cx } from '../shared/cx';
import type { BarListItemVariantProps } from './BarListItem.variants';
import './BarListItem.css';

export interface BarListItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `value` / `valueAr` (shown at the end). */
  value?: ReactNode;
  /** Bar value 0–100. */
  progress?: number;
  /** Figma `hasPlanMarker`; handoff: the plan position 0–100. */
  plan?: number;
  /** Figma `hasMeta` + `caption` / `captionAr`. */
  caption?: ReactNode;
  /** Figma `hasDelta`: the delta Badge in the meta row. */
  delta?: ReactNode;
  /** Figma `tone`: the bar and delta tone. */
  tone?: BarListItemVariantProps['tone'];
  /** Figma `size`: ProgressBar md / sm. */
  size?: BarListItemVariantProps['size'];
}

export function BarListItem({ label, value, progress = 0, plan, caption, delta, tone = 'neutral', size = 'md', className, ...rest }: BarListItemProps) {
  return (
    <div className={cx('nl-bar-list-item', `nl-bar-list-item--${size}`, className)} {...rest}>
      <div className="nl-bar-list-item__label-row">
        <span className="nl-bar-list-item__label">{label}</span>
        <span className="nl-bar-list-item__value">{value}</span>
      </div>
      <div className="nl-bar-list-item__track">
        <ProgressBar value={progress} size={size} tone={tone} hasLabel={false} aria-label={typeof label === 'string' ? label : undefined} />
        {plan != null && <span className="nl-bar-list-item__plan" style={{ insetInlineStart: `${plan}%` }} aria-hidden="true" />}
      </div>
      {(caption != null || delta != null) && (
        <div className="nl-bar-list-item__meta">
          <span className="nl-bar-list-item__caption">{caption}</span>
          {delta != null && <Badge tone={tone}>{delta}</Badge>}
        </div>
      )}
    </div>
  );
}
