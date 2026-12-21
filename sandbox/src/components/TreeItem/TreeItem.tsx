import { ChevronDown, ChevronRight, ChevronUp, GripVertical } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { Badge } from '../Badge';
import { cx } from '../shared/cx';
import { TreeNodeIcon, type TreeNodeIconProps } from '../TreeNodeIcon';
import type { TreeItemVariantProps } from './TreeItem.variants';
import './TreeItem.css';

export interface TreeItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasDescription`. */
  hasDescription?: boolean;
  /** Figma `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `hasChildren`. */
  hasChildren?: boolean;
  /** Figma `hasLeadingIcon`; handoff `icon={<TreeNodeIcon type />}`. The node's type, never its level (decision 20 Dec). */
  icon?: TreeNodeIconProps['type'];
  /** Figma `hasDragHandle` (builder level 1). */
  hasDragHandle?: boolean;
  /** Figma `hasCount`: the count Badge ("14 Items"). */
  count?: ReactNode;
  /** Figma `variant`. */
  variant?: TreeItemVariantProps['variant'];
  /** Figma `level`. */
  level?: TreeItemVariantProps['level'];
  /** Figma `isExpanded`. */
  isExpanded?: boolean;
  /** Figma `state=selected`. */
  isSelected?: boolean;
  /** Called by the chevron (the tree also toggles with → / ←). */
  onToggle?: () => void;
}

/** role="treeitem" in a role="tree" (StructureTree owns the arrow keys). The chevron is decorative; the row carries aria-expanded. */
export function TreeItem({
  title,
  hasDescription = true,
  description,
  hasChildren = true,
  icon,
  hasDragHandle = false,
  count,
  variant = 'outline',
  level = 1,
  isExpanded = false,
  isSelected = false,
  onToggle,
  className,
  ...rest
}: TreeItemProps) {
  const Chevron = variant === 'builder' ? (isExpanded ? ChevronUp : ChevronDown) : isExpanded ? ChevronDown : ChevronRight;
  const toggle = (
    <span className="nl-tree-item__toggle" aria-hidden="true" onClick={hasChildren ? onToggle : undefined}>
      {hasChildren && <Chevron className="nl-tree-item__chevron" />}
    </span>
  );
  return (
    <div
      role="treeitem"
      aria-level={level}
      aria-expanded={hasChildren ? isExpanded : undefined}
      aria-selected={isSelected}
      tabIndex={isSelected ? 0 : -1}
      className={cx('nl-tree-item', `nl-tree-item--${variant}`, `nl-tree-item--level-${level}`, isSelected && 'nl-tree-item--selected', className)}
      {...rest}
    >
      {hasDragHandle && <GripVertical className="nl-tree-item__handle" aria-hidden="true" />}
      <span className="nl-tree-item__indent" aria-hidden="true" />
      {variant === 'outline' && toggle}
      {icon && <TreeNodeIcon type={icon} />}
      <span className="nl-tree-item__text">
        <span className="nl-tree-item__title">{title}</span>
        {hasDescription && description != null && <span className="nl-tree-item__description">{description}</span>}
      </span>
      {count != null && <Badge tone="info">{count}</Badge>}
      {variant === 'builder' && toggle}
    </div>
  );
}
