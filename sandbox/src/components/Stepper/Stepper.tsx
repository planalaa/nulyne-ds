import { Fragment, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import { StepItem } from '../StepItem';
import type { StepperVariantProps } from './Stepper.variants';
import './Stepper.css';

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  /** Figma `steps` slot; handoff `steps`. */
  steps: { label: ReactNode; description?: ReactNode }[];
  /** Handoff: 0-based current step; earlier steps are complete. */
  activeStep?: number;
  /** Figma `orientation`. */
  orientation?: StepperVariantProps['orientation'];
}

/** An <ol>; step numbers are counts (Arabic-Indic in Arabic). */
export function Stepper({ steps, activeStep = 0, orientation = 'horizontal', className, ...rest }: StepperProps) {
  const [ref, isRtl] = useIsRtl<HTMLOListElement>();
  const fmt = new Intl.NumberFormat(isRtl ? 'ar-EG' : 'en');
  return (
    <ol ref={ref} className={cx('nl-stepper', `nl-stepper--${orientation}`, className)} {...rest}>
      {steps.map((s, i) => (
        <Fragment key={i}>
          {orientation === 'horizontal' && i > 0 && <li aria-hidden="true" className={cx('nl-stepper__connector', i <= activeStep && 'nl-stepper__connector--done')} />}
          <StepItem
            layout={orientation === 'horizontal' ? 'stacked' : 'inline'}
            state={i < activeStep ? 'complete' : i === activeStep ? 'current' : 'upcoming'}
            number={fmt.format(i + 1)}
            label={s.label}
            description={s.description}
            hasDescription={s.description != null}
          />
        </Fragment>
      ))}
    </ol>
  );
}
