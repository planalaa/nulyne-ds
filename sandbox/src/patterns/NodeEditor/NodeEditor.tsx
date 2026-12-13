import { Plus, Trash2 } from 'lucide-react';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '../../components/Button';
import { IconButton } from '../../components/IconButton';
import { cx } from '../../components/shared/cx';
import './NodeEditor.css';

export interface NodeEditorProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr` (h2) and `hasDescription` + `description`. */
  title: ReactNode;
  description?: ReactNode;
  /** Figma `hasDeleteAction`: the delete button's name, e.g. "Delete dimension". */
  deleteLabel?: string;
  onDelete?: () => void;
  /** Figma `fields` slot. */
  fields: ReactNode;
  /** Figma `hasChildren` + `childrenTitle`, `hasAddChildAction`, `childItems` slot (SortableItems) or `emptyText` (content=empty). */
  childrenTitle?: ReactNode;
  addChildLabel?: string;
  onAddChild?: () => void;
  childItems?: ReactNode;
  emptyText?: ReactNode;
}

/** The editor beside a StructureTree: the node's fields and its child list. */
export function NodeEditor({ title, description, deleteLabel, onDelete, fields, childrenTitle, addChildLabel, onAddChild, childItems, emptyText, className, ...rest }: NodeEditorProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cx('nl-node-editor', className)} {...rest}>
      <div className="nl-node-editor__head">
        <div className="nl-node-editor__titles">
          <h2 id={id} className="nl-node-editor__title">{title}</h2>
          {description && <p className="nl-node-editor__description">{description}</p>}
        </div>
        {deleteLabel && <IconButton variant="ghost" icon={Trash2} aria-label={deleteLabel} onClick={onDelete} />}
      </div>
      <div className="nl-node-editor__body">
        <div className="nl-node-editor__fields">{fields}</div>
        {childrenTitle && (
          <section className="nl-node-editor__children" aria-labelledby={`${id}-c`}>
            <div className="nl-node-editor__children-head">
              <h3 id={`${id}-c`} className="nl-node-editor__children-title">{childrenTitle}</h3>
              {addChildLabel && <Button variant="secondary" size="sm" leadingIcon={Plus} onClick={onAddChild}>{addChildLabel}</Button>}
            </div>
            {childItems ? <ul className="nl-node-editor__list">{childItems}</ul> : <p className="nl-node-editor__empty">{emptyText}</p>}
          </section>
        )}
      </div>
    </section>
  );
}
