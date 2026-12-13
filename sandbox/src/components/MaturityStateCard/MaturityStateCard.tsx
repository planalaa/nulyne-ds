import type { HTMLAttributes, ReactNode } from 'react';
import { SegmentedProgress } from '../SegmentedProgress';
import { cx } from '../shared/cx';
import type { MaturityStateCardVariantProps } from './MaturityStateCard.variants';
import './MaturityStateCard.css';

export interface MaturityStateCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `side`: current = info colours, target = success colours. */
  side?: MaturityStateCardVariantProps['side'];
  /** Figma `label` / `labelAr`, e.g. "Current state". */
  label: ReactNode;
  /** Figma `level` / `levelAr`, e.g. "Builder". */
  level: ReactNode;
  /** Level position for the 5 steps (handoff: levelIndex, levelCount). */
  levelIndex: number;
  levelCount?: number;
}

/** Handoff §18 MaturityStateCard. Show both cards and say the gap in words next to them. */
export function MaturityStateCard({ side = 'current', label, level, levelIndex, levelCount = 5, className, ...rest }: MaturityStateCardProps) {
  return (
    <div className={cx('nl-maturity-state-card', `nl-maturity-state-card--${side}`, className)} {...rest}>
      <span className="nl-maturity-state-card__label">{label}</span>
      <span className="nl-maturity-state-card__level">{level}</span>
      <SegmentedProgress className="nl-maturity-state-card__steps" aria-hidden="true" count={5} hasHeader={false} tone={side === 'target' ? 'success' : 'neutral'} value={(levelIndex / levelCount) * 100} />
    </div>
  );
}
