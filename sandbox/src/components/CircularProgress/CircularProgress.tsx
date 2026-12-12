import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { CircularProgressVariantProps } from './CircularProgress.variants';
import './CircularProgress.css';

export interface CircularProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `value`, 0–100. */
  value?: number;
  /** Figma `size`: 48 / 64 / 80. */
  size?: CircularProgressVariantProps['size'];
  /** Figma `tone` (§19.4: default → neutral). */
  tone?: CircularProgressVariantProps['tone'];
  /** Figma `hasLabel`. */
  hasLabel?: boolean;
  /** Handoff §5: text in the centre; default "{value}%". */
  label?: string;
}

/**
 * Ring thickness in SVG units of 100, from Figma's arc inner radius (sm 0.80, md 0.86, lg 0.88). This is drawing
 * geometry inside the SVG, not a CSS size; Figma has no token for it.
 */
const RING = { sm: 10, md: 7, lg: 6 } as const;

/** Ring drawn in a 100 × 100 SVG; it starts at 12 o'clock and runs clockwise (handoff §5). */
export function CircularProgress({ value = 0, size = 'sm', tone = 'neutral', hasLabel = true, label, className, ...rest }: CircularProgressProps) {
  const pct = Math.max(0, Math.min(100, value));
  const ring = RING[size];
  const r = 50 - ring / 2;
  return (
    <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className={cx('nl-circular-progress', `nl-circular-progress--${size}`, `nl-circular-progress--${tone}`, className)} {...rest}>
      <svg className="nl-circular-progress__ring" viewBox="0 0 100 100" aria-hidden="true">
        <circle className="nl-circular-progress__track" cx="50" cy="50" r={r} strokeWidth={ring} pathLength="100" />
        {pct > 0 && <circle className="nl-circular-progress__fill" cx="50" cy="50" r={r} strokeWidth={ring} pathLength="100" strokeDasharray={`${pct} 100`} />}
      </svg>
      {hasLabel && (
        <span className="nl-circular-progress__label" dir="ltr">
          {label ?? `${pct}%`}
        </span>
      )}
    </div>
  );
}
