import { Search } from 'lucide-react';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '../../components/Button';
import { TextInput } from '../../components/TextInput';
import { cx } from '../../components/shared/cx';
import './FilterPanel.css';

export interface FilterPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Names the search landmark. */
  label: string;
  search: { label: string; placeholder?: string; value?: string; onChange?: (value: string) => void };
  /** Figma `isExpanded`: the groups show or hide; the toggle button says which. */
  isExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
  toggleLabels: { show: string; hide: string };
  /** Figma `groups` slot: FilterGroups. */
  groups: ReactNode;
  /** Figma `chips` slot: Tags for the active filters, under a "Showing" label, with Clear all. */
  showingLabel: ReactNode;
  chips?: ReactNode;
  clearLabel?: string;
  onClear?: () => void;
}

/** Search, the filter groups (show / hide) and the active filters as chips. */
export function FilterPanel({ label, search, isExpanded = true, onExpandedChange, toggleLabels, groups, showingLabel, chips, clearLabel, onClear, className, ...rest }: FilterPanelProps) {
  const id = useId();
  return (
    <div role="search" aria-label={label} className={cx('nl-filter-panel', className)} {...rest}>
      <div className="nl-filter-panel__search">
        <TextInput className="nl-filter-panel__input" type="iconInside" hasLabel={false} aria-label={search.label} hasLeadingIcon leadingIcon={Search} placeholder={search.placeholder} value={search.value} onChange={(e) => search.onChange?.(e.currentTarget.value)} inputMode="search" />
        <Button variant="neutral" aria-expanded={isExpanded} aria-controls={id} onClick={() => onExpandedChange?.(!isExpanded)}>{isExpanded ? toggleLabels.hide : toggleLabels.show}</Button>
      </div>
      <div id={id} className="nl-filter-panel__groups" hidden={!isExpanded}>{groups}</div>
      <div className="nl-filter-panel__showing">
        <span className="nl-filter-panel__overline">{showingLabel}</span>
        <div className="nl-filter-panel__chips">{chips}</div>
        {clearLabel && <Button variant="link" size="sm" onClick={onClear}>{clearLabel}</Button>}
      </div>
    </div>
  );
}
