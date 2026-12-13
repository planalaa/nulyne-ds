import { Target, type LucideIcon } from 'lucide-react';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { FeaturedIcon } from '../../components/FeaturedIcon';
import { cx } from '../../components/shared/cx';
import './FilterGroup.css';

export interface FilterGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr`, e.g. "What". */
  title: ReactNode;
  /** Figma `summary` / `summaryAr`: the current choice in words. */
  summary?: ReactNode;
  /** Figma `icon` swap. */
  icon?: LucideIcon;
  /** Figma `fields` slot. */
  children?: ReactNode;
}

/** One column of a FilterPanel: icon, title and summary, then its fields (role group, named by the title). */
export function FilterGroup({ title, summary, icon = Target, children, className, ...rest }: FilterGroupProps) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} aria-describedby={summary ? `${id}-s` : undefined} className={cx('nl-filter-group', className)} {...rest}>
      <div className="nl-filter-group__header">
        <FeaturedIcon icon={icon} tone="info" />
        <span className="nl-filter-group__text">
          <span id={id} className="nl-filter-group__title">{title}</span>
          {summary && <span id={`${id}-s`} className="nl-filter-group__summary">{summary}</span>}
        </span>
      </div>
      <div className="nl-filter-group__fields">{children}</div>
    </div>
  );
}
