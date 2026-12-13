import { RefreshCcw, Search } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from '../../components/IconButton';
import { TextInput } from '../../components/TextInput';
import { cx } from '../../components/shared/cx';
import { useIsRtl } from '../../components/shared/useIsRtl';
import type { FilterBarVariantProps } from './FilterBar.variants';
import './FilterBar.css';

export interface FilterBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onReset'> {
  /** Figma `layout`: inline = row of fields without labels; labelled = a card with labels above the fields (filter card). */
  layout?: FilterBarVariantProps['layout'];
  /** Figma `hasSearch`: the search field. `label` names it (visible in labelled, aria-label inline). */
  search?: { label: string; placeholder?: string; value?: string; onChange?: (value: string) => void };
  /** Figma `filters` slot: Selects lg (max 3). */
  children?: ReactNode;
  /** Figma `hasReset`: the reset IconButton. */
  onReset?: () => void;
  /** The list it filters, for the search landmark name. */
  label?: string;
}

/** Handoff §7 FilterBar: role="search". Labelled = the "filter card" of list pages (Alaa, 23 Nov). */
export function FilterBar({ layout = 'inline', search, children, onReset, label, className, ...rest }: FilterBarProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const labelled = layout === 'labelled';
  return (
    <div ref={ref} role="search" aria-label={label} className={cx('nl-filter-bar', `nl-filter-bar--${layout}`, className)} {...rest}>
      {search && (
        <TextInput
          className="nl-filter-bar__search"
          type={labelled ? 'default' : 'iconInside'}
          size="lg"
          hasLabel={labelled}
          label={search.label}
          aria-label={labelled ? undefined : search.label}
          hasLeadingIcon={!labelled}
          leadingIcon={Search}
          placeholder={search.placeholder}
          value={search.value}
          onChange={(e) => search.onChange?.(e.currentTarget.value)}
          inputMode="search"
        />
      )}
      <div className="nl-filter-bar__filters">{children}</div>
      {onReset && <IconButton className="nl-filter-bar__reset" variant="outline" size="lg" icon={RefreshCcw} aria-label={isRtl ? 'إعادة ضبط عوامل التصفية' : 'Reset filters'} onClick={onReset} />}
    </div>
  );
}
