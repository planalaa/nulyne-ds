import { Plus } from 'lucide-react';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { cx } from '../../components/shared/cx';
import { useReadOnly } from '../../components/shared/readOnly';
import './TableField.css';

export interface TableFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr` (names the table). */
  title: ReactNode;
  /** Figma `hasCount`. */
  count?: ReactNode;
  /** Figma `hasAddAction`. */
  addLabel?: string;
  onAdd?: () => void;
  /** Header cells (TableHeaderCells) and body rows (tr of TableCells). */
  columns: ReactNode;
  children?: ReactNode;
  /** Figma `state=empty`: the text under the header row. */
  emptyText?: ReactNode;
  columnCount: number;
}

/** A table inside a form: title, count, Add button, editable rows (or an empty row). */
export function TableField({ title, count, addLabel, onAdd, columns, children, emptyText, columnCount, className, ...rest }: TableFieldProps) {
  const id = useId();
  const readOnly = useReadOnly();
  return (
    <div className={cx('nl-table-field', className)} {...rest}>
      <div className="nl-table-field__header">
        <span className="nl-table-field__title-block"><span id={id} className="nl-table-field__title">{title}</span>{count != null && <Badge tone="info">{count}</Badge>}</span>
        {addLabel && !readOnly && <Button variant="outline" size="md" leadingIcon={Plus} onClick={onAdd}>{addLabel}</Button>}
      </div>
      <div className="nl-table-field__table">
        <table aria-labelledby={id}>
          <thead><tr>{columns}</tr></thead>
          <tbody>{children ?? <tr><td className="nl-table-field__empty" colSpan={columnCount}>{emptyText}</td></tr>}</tbody>
        </table>
      </div>
    </div>
  );
}
