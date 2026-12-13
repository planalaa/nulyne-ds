import { ChevronDown, ChevronUp } from 'lucide-react';
import { useId, type LiHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './GroupedListGroup.css';

export interface GroupedListGroupProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `hasCount`: exposed Badge, e.g. "4 Questions". */
  count?: ReactNode;
  /** Figma `isExpanded`. */
  isExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
  /** Figma `items` slot: QuestionItems. */
  children: ReactNode;
}

/** Handoff §7 GroupedList group: a disclosure button header and a list of items. */
export function GroupedListGroup({ title, count, isExpanded = true, onExpandedChange, children, className, ...rest }: GroupedListGroupProps) {
  const id = useId();
  const Chevron = isExpanded ? ChevronUp : ChevronDown;
  return (
    <li className={cx('nl-grouped-list-group', className)} {...rest}>
      <h3 className="nl-grouped-list-group__heading">
        <button type="button" className="nl-grouped-list-group__header" aria-expanded={isExpanded} aria-controls={id} onClick={() => onExpandedChange?.(!isExpanded)}>
          <span className="nl-grouped-list-group__title-block">
            <span className="nl-grouped-list-group__title">{title}</span>
            {count}
          </span>
          <Chevron className="nl-grouped-list-group__chevron" aria-hidden="true" />
        </button>
      </h3>
      <ul id={id} className="nl-grouped-list-group__items" hidden={!isExpanded}>{children}</ul>
    </li>
  );
}
