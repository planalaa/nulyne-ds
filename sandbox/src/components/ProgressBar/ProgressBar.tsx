import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { ProgressBarVariantProps } from './ProgressBar.variants';
import './ProgressBar.css';

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `value` (Figma has steps; code takes 0–100). */
  value?: number;
  /** Figma `size`: track 12 / 6. */
  size?: ProgressBarVariantProps['size'];
  /** Figma `tone` (§19.4: default → neutral). */
  tone?: ProgressBarVariantProps['tone'];
  /** Figma `hasLabel`: the value as text on the end side (always show it, handoff §5). */
  hasLabel?: boolean;
}

export function ProgressBar({ value = 0, size = 'md', tone = 'neutral', hasLabel = true, className, ...rest }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className={cx('nl-progress-bar', `nl-progress-bar--${size}`, `nl-progress-bar--${tone}`, className)} {...rest}>
      <span className="nl-progress-bar__track">
        {pct > 0 && <span className="nl-progress-bar__fill" style={{ inlineSize: `${pct}%` }} />}
      </span>
      {hasLabel && (
        <span className="nl-progress-bar__label" dir="ltr">
          {pct}%
        </span>
      )}
    </div>
  );
}
