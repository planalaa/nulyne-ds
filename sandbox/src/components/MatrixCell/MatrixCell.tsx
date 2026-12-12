import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { MatrixCellVariantProps } from './MatrixCell.variants';
import './MatrixCell.css';

export interface MatrixCellProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `caption` / `captionAr` (hidden when `tone="empty"`). */
  caption?: ReactNode;
  /** Figma `tone` (`empty` shows "—"). */
  tone?: MatrixCellVariantProps['tone'];
  /** Figma `state`: data states set by the grid. */
  state?: MatrixCellVariantProps['state'];
}

/** A cell of CoverageGrid; the grid adds the interaction (e.g. aria-selected in a grid). */
export function MatrixCell({ label, caption, tone = 'success', state = 'default', className, ...rest }: MatrixCellProps) {
  const empty = tone === 'empty';
  return (
    <div className={cx('nl-matrix-cell', `nl-matrix-cell--${tone}`, `nl-matrix-cell--${state}`, className)} {...rest}>
      <span className="nl-matrix-cell__label">{empty ? '—' : label}</span>
      {!empty && caption != null && <span className="nl-matrix-cell__caption">{caption}</span>}
    </div>
  );
}
