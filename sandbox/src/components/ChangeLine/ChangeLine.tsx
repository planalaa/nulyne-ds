import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import { VisuallyHidden } from '../shared/VisuallyHidden';
import type { ChangeLineVariantProps } from './ChangeLine.variants';
import './ChangeLine.css';

export interface ChangeLineProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Figma `label` / `labelAr` ("Project Status:"). */
  label?: ReactNode;
  /** Figma `oldValue` / `oldValueAr`. */
  oldValue?: ReactNode;
  /** Figma `hasOldValue`: hides the old value and the arrow. */
  hasOldValue?: boolean;
  /** Figma `newValue` / `newValueAr`. */
  newValue?: ReactNode;
  /** Figma `tone` (§19.4: default → neutral). */
  tone?: ChangeLineVariantProps['tone'];
}

/** The arrow is aria-hidden; screen readers hear "changed from X to Y" (handoff). */
export function ChangeLine({ label, oldValue, hasOldValue = true, newValue, tone = 'neutral', className, ...rest }: ChangeLineProps) {
  const [ref, isRtl] = useIsRtl<HTMLParagraphElement>();
  return (
    <p ref={ref} className={cx('nl-change-line', `nl-change-line--${tone}`, className)} {...rest}>
      <span className="nl-change-line__label">{label}</span>
      {hasOldValue && (
        <>
          <VisuallyHidden>{isRtl ? ' تغيّر من ' : ' changed from '}</VisuallyHidden>
          <span className="nl-change-line__old">{oldValue}</span>
          <span className="nl-change-line__arrow" aria-hidden="true">
            {isRtl ? '←' : '→'}
          </span>
          <VisuallyHidden>{isRtl ? ' إلى ' : ' to '}</VisuallyHidden>
        </>
      )}
      <span className="nl-change-line__new">{newValue}</span>
    </p>
  );
}
