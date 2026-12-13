import { ChevronDown, ChevronRight } from 'lucide-react';
import { useId, type LiHTMLAttributes, type ReactNode } from 'react';
import { ProgressBar } from '../../components/ProgressBar';
import { cx } from '../../components/shared/cx';
import type { ProgressTreeItemVariantProps } from './ProgressTreeItem.variants';
import './ProgressTreeItem.css';

export interface ProgressTreeItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title' | 'value'> {
  /** Figma `level`: goal, initiative or project (a leaf). */
  level?: ProgressTreeItemVariantProps['level'];
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `hasCodes`: exposed Badge, e.g. "P1 · P2". */
  codes?: ReactNode;
  /** Figma `hasMeta` + `meta`, e.g. "Budget AED 2.1M". */
  meta?: ReactNode;
  /** Figma `hasDescription` + `description`, e.g. "2 initiatives". */
  description?: ReactNode;
  /** Figma `hasStatus`: exposed Badge (projects). */
  status?: ReactNode;
  /** Completion 0–100 (Figma `value` / `valueAr`, Latin). */
  progress: number;
  /** Figma `isExpanded` + `children` slot: nested ProgressTreeItems. */
  isExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
  children?: ReactNode;
}

/** A row of the execution progress tree (li). Goals and initiatives disclose their children. */
export function ProgressTreeItem({ level = 'goal', title, codes, meta, description, status, progress, isExpanded = false, onExpandedChange, children, className, ...rest }: ProgressTreeItemProps) {
  const id = useId();
  const hasChildren = level !== 'project';
  const Chevron = isExpanded ? ChevronDown : ChevronRight;
  const head = (
    <>
      {hasChildren && <Chevron className="nl-progress-tree-item__chevron" aria-hidden="true" />}
      <span className="nl-progress-tree-item__title-block">
        <span className="nl-progress-tree-item__title-row">
          <span className="nl-progress-tree-item__title">{title}</span>
          {codes}
          {meta && <span className="nl-progress-tree-item__meta">{meta}</span>}
        </span>
        {description && <span className="nl-progress-tree-item__description">{description}</span>}
      </span>
    </>
  );
  return (
    <li className={cx('nl-progress-tree-item', `nl-progress-tree-item--${level}`, isExpanded && 'nl-progress-tree-item--expanded', className)} {...rest}>
      <div className="nl-progress-tree-item__header">
        {hasChildren ? (
          <button type="button" className="nl-progress-tree-item__toggle" aria-expanded={isExpanded} aria-controls={id} onClick={() => onExpandedChange?.(!isExpanded)}>{head}</button>
        ) : (
          <span className="nl-progress-tree-item__toggle">{head}</span>
        )}
        {status}
        <span className="nl-progress-tree-item__progress">
          <ProgressBar size="sm" value={progress} hasLabel={false} aria-hidden="true" />
          <span className="nl-progress-tree-item__value">{progress}%</span>
        </span>
      </div>
      {hasChildren && <ul id={id} className="nl-progress-tree-item__children" hidden={!isExpanded}>{children}</ul>}
    </li>
  );
}
