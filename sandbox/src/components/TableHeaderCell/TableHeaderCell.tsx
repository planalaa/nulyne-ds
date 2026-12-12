import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';
import type { ReactNode, ThHTMLAttributes } from 'react';
import { Checkbox } from '../Checkbox';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { TableHeaderCellVariantProps } from './TableHeaderCell.variants';
import './TableHeaderCell.css';

export interface TableHeaderCellProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> {
  /** Figma `label` / `labelAr`. */
  children?: ReactNode;
  /** Figma `type`. */
  type?: TableHeaderCellVariantProps['type'];
  /** Figma `sort`: none = not sortable; unsorted / ascending / descending = a sort button. */
  sort?: TableHeaderCellVariantProps['sort'];
  /** Figma `align`. */
  align?: TableHeaderCellVariantProps['align'];
  /** Called by the sort button. */
  onSort?: () => void;
  /** Select-all checkbox (type="checkbox"). */
  checked?: boolean | 'indeterminate';
  onCheckedChange?: (checked: boolean) => void;
  /** Name of the select-all checkbox; default "Select all" / "تحديد الكل" (our translation). */
  checkboxLabel?: string;
}

/** A <th scope="col">. Sortable headers are buttons; aria-sort sits on the th (handoff Table). */
export function TableHeaderCell({ children, type = 'text', sort = 'none', align = 'start', onSort, checked = false, onCheckedChange, checkboxLabel, className, ...rest }: TableHeaderCellProps) {
  const [ref, isRtl] = useIsRtl<HTMLTableCellElement>();
  const SortIcon = sort === 'ascending' ? ArrowUp : sort === 'descending' ? ArrowDown : ChevronsUpDown;
  const ariaSort = sort === 'ascending' || sort === 'descending' ? sort : sort === 'unsorted' ? 'none' : undefined;
  return (
    <th ref={ref} scope="col" aria-sort={ariaSort} className={cx('nl-table-header-cell', `nl-table-header-cell--${type}`, `nl-table-header-cell--${align}`, className)} {...rest}>
      {type === 'checkbox' ? (
        <Checkbox hasLabel={false} checked={checked} aria-label={checkboxLabel ?? (isRtl ? 'تحديد الكل' : 'Select all')} onChange={(e) => onCheckedChange?.(e.target.checked)} />
      ) : sort === 'none' ? (
        <span className="nl-table-header-cell__content">{children}</span>
      ) : (
        <button type="button" className="nl-table-header-cell__content nl-table-header-cell__sort" onClick={onSort}>
          {children}
          <SortIcon className={cx('nl-table-header-cell__icon', sort !== 'unsorted' && 'nl-table-header-cell__icon--active')} aria-hidden="true" />
        </button>
      )}
    </th>
  );
}
