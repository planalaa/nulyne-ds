import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { PillarWheelPointVariantProps } from './PillarWheelPoint.variants';
import './PillarWheelPoint.css';

export interface PillarWheelPointProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `label` / `labelAr`: the pillar name, on the outer side (max 140). */
  label: ReactNode;
  /** Figma `value` / `valueAr`, e.g. "47%" (Latin). */
  value: ReactNode;
  /** Figma `tone`: the dot colour. */
  tone?: PillarWheelPointVariantProps['tone'];
  /** Figma `side`: start = label before the dot (left half of the wheel in LTR), end = after. */
  side?: PillarWheelPointVariantProps['side'];
}

/** A point on the PillarWheel. Decorative in the wheel (aria-hidden there); the wheel lists the pillars for screen readers. */
export function PillarWheelPoint({ label, value, tone = 'success', side = 'start', className, ...rest }: PillarWheelPointProps) {
  return (
    <span className={cx('nl-pillar-wheel-point', `nl-pillar-wheel-point--${side}`, `nl-pillar-wheel-point--${tone}`, className)} {...rest}>
      <span className="nl-pillar-wheel-point__label">{label}</span>
      <span className="nl-pillar-wheel-point__dot">{value}</span>
    </span>
  );
}
