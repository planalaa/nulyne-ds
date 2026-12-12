import { Check, Minus } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import { VisuallyHidden } from '../shared/VisuallyHidden';
import type { RaciCellVariantProps } from './RaciCell.variants';
import './RaciCell.css';

export interface RaciCellProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `state`. */
  state?: RaciCellVariantProps['state'];
}

/** Content of a <td> in a real <table> (handoff, RACI matrix). Icons carry visually hidden text. */
export function RaciCell({ state = 'allowed', className, ...rest }: RaciCellProps) {
  const [ref, isRtl] = useIsRtl<HTMLSpanElement>();
  return (
    <span ref={ref} className={cx('nl-raci-cell', `nl-raci-cell--${state}`, className)} {...rest}>
      {state === 'allowed' && <Check className="nl-raci-cell__icon" aria-hidden="true" />}
      {state === 'denied' && <Minus className="nl-raci-cell__icon" aria-hidden="true" />}
      {state !== 'none' && <VisuallyHidden>{state === 'allowed' ? (isRtl ? 'مسموح' : 'Allowed') : isRtl ? 'غير مسموح' : 'Not allowed'}</VisuallyHidden>}
    </span>
  );
}
