import { Check } from 'lucide-react';
import type { LiHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import { VisuallyHidden } from '../shared/VisuallyHidden';
import type { StepItemVariantProps } from './StepItem.variants';
import './StepItem.css';

export interface StepItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `number` / `numberAr`. */
  number?: ReactNode;
  /** Figma `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `hasDescription`. */
  hasDescription?: boolean;
  /** Figma `layout`. */
  layout?: StepItemVariantProps['layout'];
  /** Figma `state` (handoff: complete | current | upcoming). */
  state?: StepItemVariantProps['state'];
}

/** An <li> in Stepper's <ol>. Current has aria-current="step"; complete adds hidden "Completed". */
export function StepItem({ label, number, description, hasDescription = true, layout = 'stacked', state = 'upcoming', className, ...rest }: StepItemProps) {
  const [ref, isRtl] = useIsRtl<HTMLLIElement>();
  return (
    <li ref={ref} aria-current={state === 'current' ? 'step' : undefined} className={cx('nl-step-item', `nl-step-item--${layout}`, `nl-step-item--${state}`, className)} {...rest}>
      <span className="nl-step-item__indicator" aria-hidden="true">
        {state === 'complete' ? <Check className="nl-step-item__icon" /> : number}
      </span>
      <span className="nl-step-item__text">
        <span className="nl-step-item__label">
          {label}
          {/* Arabic "مكتمل" is our translation. */}
          {state === 'complete' && <VisuallyHidden>{isRtl ? ' (مكتمل)' : ' (completed)'}</VisuallyHidden>}
        </span>
        {hasDescription && description != null && <span className="nl-step-item__description">{description}</span>}
      </span>
    </li>
  );
}
