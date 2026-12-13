import { Search, SearchX } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { Modal } from '../../components/Modal';
import { TextInput } from '../../components/TextInput';
import './LibraryPicker.css';

export interface LibraryPickerProps {
  open: boolean;
  onClose: () => void;
  /** Render in place (previews). */
  inline?: boolean;
  title: ReactNode;
  description?: ReactNode;
  search: { label: string; placeholder?: string; value?: string; onChange?: (v: string) => void };
  /** Filters beside the search (grouped): Selects. */
  filters?: ReactNode;
  /** "Showing 4 of 4 · 2 selected" (announced). */
  status?: ReactNode;
  /** The items: LibraryItems in a list, or groups of them. Empty → noResults. */
  children?: ReactNode;
  isEmpty?: boolean;
  emptyTitle?: ReactNode;
  cancelLabel: string;
  addLabel: string;
  addDisabled?: boolean;
  onAdd?: () => void;
}

/** Pick items from a library in a Modal (md): search, optional filters, a selectable list, Add selected. */
export function LibraryPicker({ open, onClose, inline, title, description, search, filters, status, children, isEmpty, emptyTitle, cancelLabel, addLabel, addDisabled, onAdd }: LibraryPickerProps) {
  return (
    <Modal open={open} onClose={onClose} inline={inline} size="md" title={title}
      secondaryAction={<Button variant="ghost" onClick={onClose}>{cancelLabel}</Button>}
      primaryAction={<Button isDisabled={addDisabled} onClick={onAdd}>{addLabel}</Button>}>
      <div className="nl-library-picker">
        {description && <p className="nl-library-picker__description">{description}</p>}
        <div className="nl-library-picker__search">
          <TextInput className="nl-library-picker__input" type="iconInside" hasLabel={false} aria-label={search.label} hasLeadingIcon leadingIcon={Search} placeholder={search.placeholder} value={search.value} onChange={(e) => search.onChange?.(e.currentTarget.value)} inputMode="search" />
          {filters}
        </div>
        {status && <p className="nl-library-picker__status" role="status">{status}</p>}
        {isEmpty ? <EmptyState icon={SearchX} surface="plain" title={emptyTitle} /> : <div className="nl-library-picker__list">{children}</div>}
      </div>
    </Modal>
  );
}

/** A goal group in the grouped state: code, title and count above its items. */
export function LibraryGroup({ code, title, count, children }: { code: ReactNode; title: ReactNode; count: ReactNode; children: ReactNode }) {
  return (
    <section className="nl-library-picker__group">
      <h3 className="nl-library-picker__group-title"><span className="nl-library-picker__code">{code}</span>{title}<span className="nl-library-picker__count">{count}</span></h3>
      <ul className="nl-library-picker__items">{children}</ul>
    </section>
  );
}
