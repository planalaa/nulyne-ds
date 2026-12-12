import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import './PaginationItem.css';

export interface PaginationItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma `label` / `labelAr`: a page number, "Previous" / "Next" or "…". */
  children?: ReactNode;
  /** Figma `state=selected`: the current page (aria-current="page"). */
  isSelected?: boolean;
}

/**
 * One segment of Pagination (batch 8), which wraps them in <nav aria-label="Pagination">. Position (start,
 * middle, end) comes from :first-child / :last-child, like ButtonGroupItem.
 */
export function PaginationItem({ children, isSelected = false, className, type = 'button', ...rest }: PaginationItemProps) {
  return (
    <button type={type} aria-current={isSelected ? 'page' : undefined} className={cx('nl-pagination-item', isSelected && 'nl-pagination-item--selected', className)} {...rest}>
      {children}
    </button>
  );
}
