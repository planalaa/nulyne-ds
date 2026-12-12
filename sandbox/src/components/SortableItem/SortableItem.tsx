import { GripVertical, Pencil, Trash2 } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from '../IconButton';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import { TreeNodeIcon, type TreeNodeIconProps } from '../TreeNodeIcon';
import type { SortableItemVariantProps } from './SortableItem.variants';
import './SortableItem.css';

export interface SortableItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr` (nav, item) or `question` / `questionAr` (row). */
  title?: ReactNode;
  /** Figma `hasDescription` (nav). */
  hasDescription?: boolean;
  /** Figma `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `hasBadges` (row): the exposed Badges. */
  badges?: ReactNode;
  /** Figma `hasDragHandle`. */
  hasDragHandle?: boolean;
  /** Figma `hasEditAction` (row). */
  hasEditAction?: boolean;
  /** Figma `hasDeleteAction` (row, item). */
  hasDeleteAction?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  /** Handoff `nodeIcon` (item): the TreeNodeIcon type. */
  nodeIcon?: TreeNodeIconProps['type'];
  /** Figma `variant`. */
  variant?: SortableItemVariantProps['variant'];
  /** Figma `state=selected` (nav, item). */
  isSelected?: boolean;
  /** Figma `state=dragging`. */
  isDragging?: boolean;
}

/** One reorderable item. Drag-and-drop logic belongs to the list; the handle is a keyboard-reachable button. Arabic button names are our translation. */
export function SortableItem({
  title,
  hasDescription = true,
  description,
  badges,
  hasDragHandle = true,
  hasEditAction = true,
  hasDeleteAction = true,
  onEdit,
  onDelete,
  nodeIcon = 'dimension',
  variant = 'nav',
  isSelected = false,
  isDragging = false,
  className,
  ...rest
}: SortableItemProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const name = typeof title === 'string' ? title : '';
  const handle = hasDragHandle && (
    <button type="button" className="nl-sortable-item__handle" aria-label={`${isRtl ? 'إعادة ترتيب' : 'Reorder'} ${name}`.trim()}>
      <GripVertical aria-hidden="true" />
    </button>
  );
  const del = hasDeleteAction && <IconButton variant="ghost" size="sm" icon={Trash2} className="nl-sortable-item__delete" aria-label={`${isRtl ? 'حذف' : 'Delete'} ${name}`.trim()} onClick={onDelete} />;
  const classes = cx('nl-sortable-item', `nl-sortable-item--${variant}`, isSelected && 'nl-sortable-item--selected', isDragging && 'nl-sortable-item--dragging', className);
  if (variant === 'row')
    return (
      <div ref={ref} className={classes} {...rest}>
        {handle}
        <div className="nl-sortable-item__card">
          <div className="nl-sortable-item__text">
            <span className="nl-sortable-item__question">{title}</span>
            {badges && <div className="nl-sortable-item__badges">{badges}</div>}
          </div>
          <div className="nl-sortable-item__actions">
            {hasEditAction && <IconButton variant="ghost" size="sm" icon={Pencil} aria-label={`${isRtl ? 'تعديل' : 'Edit'} ${name}`.trim()} onClick={onEdit} />}
            {del}
          </div>
        </div>
      </div>
    );
  return (
    <div ref={ref} aria-current={isSelected || undefined} className={classes} {...rest}>
      {handle}
      {variant === 'item' && <TreeNodeIcon type={nodeIcon} />}
      <div className="nl-sortable-item__text">
        <span className="nl-sortable-item__title">{title}</span>
        {variant === 'nav' && hasDescription && <span className="nl-sortable-item__description">{description}</span>}
      </div>
      {variant === 'item' && del}
    </div>
  );
}
