import { ChevronDown, type LucideIcon } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Badge } from '../Badge';
import { MenuItem } from '../MenuItem';
import { cx } from '../shared/cx';
import { FieldLabel, FieldMessage, fieldError } from '../shared/FieldLabel';
import type { SelectVariantProps } from './Select.variants';
import './Select.css';

export interface SelectOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  icon?: LucideIcon;
  disabled?: boolean;
}

export interface SelectProps {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `hasLabel`. Without a label, pass `aria-label` (e.g. the filter name). */
  hasLabel?: boolean;
  /** Figma `isRequired`. */
  isRequired?: boolean;
  /** Figma `placeholder` / `placeholderAr`. For `multi` it stays visible (the filter name). */
  placeholder?: string;
  /** Figma `value`; an array for `multi`. */
  value?: string | string[];
  /** Handoff: called with the new value (or values). */
  onChange?: (value: string | string[]) => void;
  /** Handoff: the options. */
  options: SelectOption[];
  /** Figma `hasHelperText`. */
  hasHelperText?: boolean;
  /** Figma `helperText` / `helperTextAr`. */
  helperText?: ReactNode;
  /** Figma `state=error`: the message, or `true` to show `helperText` as the error message (even without `hasHelperText`). Replaces the helper and sets aria-invalid. */
  error?: string | boolean;
  /** Figma `state=disabled`. */
  disabled?: boolean;
  /** Figma `hasLeadingIcon`. */
  hasLeadingIcon?: boolean;
  /** Figma `leadingIcon` (instance swap). */
  leadingIcon?: LucideIcon;
  /** Figma `type`. */
  type?: SelectVariantProps['type'];
  /** Figma `size`. */
  size?: SelectVariantProps['size'];
  id?: string;
  className?: string;
  'aria-label'?: string;
}

/**
 * Field + listbox (WAI-ARIA select-only combobox): ↑ ↓ move, Enter / Space choose, Esc closes. Multi keeps the
 * list open and shows the first value as a read-only chip plus "+n" (handoff 23 Nov). The full Menu (search,
 * Select all / Clear) is built in batch 8; this popup is a plain list.
 */
export function Select({
  label,
  hasLabel = true,
  isRequired = false,
  placeholder,
  value,
  onChange,
  options,
  hasHelperText = false,
  helperText,
  error,
  disabled = false,
  hasLeadingIcon = false,
  leadingIcon: Icon,
  type = 'default',
  size = 'md',
  id,
  className,
  'aria-label': ariaLabel,
}: SelectProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const listId = `${fieldId}-list`;
  const messageId = `${fieldId}-message`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const multi = type === 'multi';
  const selected = multi ? (Array.isArray(value) ? value : []) : typeof value === 'string' ? [value] : [];
  const labelOf = (v: string) => options.find((o) => o.value === v)?.label;
  const errorMessage = fieldError(error, helperText);
  const hasMessage = errorMessage != null || (hasHelperText && helperText != null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const choose = (v: string) => {
    if (multi) onChange?.(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
    else {
      onChange?.(v);
      setOpen(false);
    }
  };

  const openList = () => {
    setActive(Math.max(0, options.findIndex((o) => selected.includes(o.value))));
    setOpen(true);
  };

  const onKey = (e: KeyboardEvent) => {
    if (disabled) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) {
      e.preventDefault();
      if (!open) openList();
      else setActive((a) => (a + step + options.length) % options.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) openList();
      else if (!options[active]?.disabled) choose(options[active].value);
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={cx('nl-field', 'nl-select', `nl-select--${size}`, open && 'nl-select--open', error && 'nl-select--error', disabled && 'nl-field--disabled nl-select--disabled', className)}>
      {hasLabel && <FieldLabel htmlFor={fieldId} label={label} isRequired={isRequired} />}
      <div className="nl-select__anchor">
        <button
          id={fieldId}
          type="button"
          role="combobox"
          className="nl-select__field"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open ? `${listId}-${active}` : undefined}
          aria-label={hasLabel ? undefined : ariaLabel}
          aria-required={isRequired || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={onKey}
        >
          {hasLeadingIcon && Icon && <Icon className="nl-select__icon" aria-hidden="true" />}
          <span className="nl-select__content">
            {multi ? (
              <>
                <span className="nl-select__placeholder">{placeholder}</span>
                {selected.length > 0 && (
                  <Badge tone="info" className="nl-select__chip">
                    {labelOf(selected[0])}
                  </Badge>
                )}
                {selected.length > 1 && <Badge tone="info">{`+${selected.length - 1}`}</Badge>}
              </>
            ) : selected.length ? (
              <span className="nl-select__value">{labelOf(selected[0])}</span>
            ) : (
              <span className="nl-select__placeholder">{placeholder}</span>
            )}
          </span>
          <ChevronDown className="nl-select__icon nl-select__chevron" aria-hidden="true" />
        </button>
        {open && (
          <div id={listId} role="listbox" aria-multiselectable={multi || undefined} className="nl-select__list">
            {options.map((o, i) => (
              <MenuItem
                key={o.value}
                id={`${listId}-${i}`}
                size="sm"
                label={o.label}
                hasDescription={o.description != null}
                description={o.description}
                hasLeadingIcon={Boolean(o.icon)}
                leadingIcon={o.icon}
                isCheckbox={multi}
                isSelected={selected.includes(o.value)}
                disabled={o.disabled}
                className={cx(i === active && 'nl-menu-item--active')}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => !o.disabled && choose(o.value)}
              />
            ))}
          </div>
        )}
      </div>
      <FieldMessage id={messageId} error={errorMessage} hasHelperText={hasHelperText} helperText={helperText} />
    </div>
  );
}
