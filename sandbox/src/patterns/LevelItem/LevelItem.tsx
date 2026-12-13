import type { LiHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { LevelItemVariantProps } from './LevelItem.variants';
import './LevelItem.css';

export interface LevelItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Figma `label` / `labelAr`, e.g. "Initial (0–20%)". */
  label: ReactNode;
  /** Figma `level`: the dot colour chart.level.N. */
  level?: LevelItemVariantProps['level'];
}

/** One level of a scale (li); the dot is decorative, the label carries it. */
export function LevelItem({ label, level = 1, className, ...rest }: LevelItemProps) {
  return (
    <li className={cx('nl-level-item', `nl-level-item--${level}`, className)} {...rest}>
      <span className="nl-level-item__dot" aria-hidden="true" />
      {label}
    </li>
  );
}
