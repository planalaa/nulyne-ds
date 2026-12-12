import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { SegmentedProgressVariantProps } from './SegmentedProgress.variants';
import './SegmentedProgress.css';

export interface SegmentedProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `value`, 0–100; rounded to the step (10 or 20). */
  value?: number;
  /** Figma `count`: 10 segments in one pill, or 5 separate pills. */
  count?: SegmentedProgressVariantProps['count'];
  /** Figma `tone`. */
  tone?: SegmentedProgressVariantProps['tone'];
  /** Figma `hasHeader`: "Progress:" + value. */
  hasHeader?: boolean;
}

export function SegmentedProgress({ value = 0, count = 10, tone = 'neutral', hasHeader = true, className, ...rest }: SegmentedProgressProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const pct = Math.max(0, Math.min(100, value));
  const filled = Math.round((pct / 100) * count);
  return (
    <div ref={ref} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className={cx('nl-segmented-progress', `nl-segmented-progress--count-${count}`, `nl-segmented-progress--${tone}`, className)} {...rest}>
      {hasHeader && (
        <div className="nl-segmented-progress__header">
          {/* Fixed copy in Figma; Arabic is our translation. */}
          <span className="nl-segmented-progress__title">{isRtl ? 'التقدم:' : 'Progress:'}</span>
          <span className="nl-segmented-progress__value" dir="ltr">
            {pct}%
          </span>
        </div>
      )}
      <div className="nl-segmented-progress__segments" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className={cx('nl-segmented-progress__segment', i < filled && 'nl-segmented-progress__segment--filled')} />
        ))}
      </div>
    </div>
  );
}
