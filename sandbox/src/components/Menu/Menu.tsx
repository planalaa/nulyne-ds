import { Search } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Button } from '../Button';
import { MenuItem, type MenuItemProps } from '../MenuItem';
import { cx } from '../shared/cx';
import { TextInput } from '../TextInput';
import type { MenuVariantProps } from './Menu.variants';
import './Menu.css';

export interface MenuOption extends Omit<MenuItemProps, 'label' | 'isSelected' | 'onSelect'> {
  value: string;
  label: string;
}

export interface MenuProps {
  /** Figma `hasTitle` + `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasSearch`. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Figma `hasActions` (multi): labels of Select all / Clear. */
  selectAllLabel?: string;
  clearLabel?: string;
  /** Figma `selection`. */
  /** Figma `selection`; `none` (code only) = an action menu: plain menuitems, no checked state (row actions, breadcrumb levels). */
  selection?: MenuVariantProps['selection'] | 'none';
  items: MenuOption[];
  /** Selected value(s). */
  value?: string | string[];
  /** Single: the chosen value; multi: the new list. */
  onSelect?: (value: string | string[]) => void;
  /** Esc and choosing (single) call it. */
  onClose?: () => void;
  'aria-label'?: string;
  className?: string;
}

/**
 * role="menu": ↑ ↓ (wrap), Home / End, Enter / Space choose, Esc closes, type-ahead on the first letters.
 * Focus moves to the selected (or first) item on open; the trigger owns aria-expanded and gets focus back.
 */
export function Menu({ title, searchable = false, searchPlaceholder, selectAllLabel, clearLabel, selection = 'single', items, value, onSelect, onClose, 'aria-label': ariaLabel, className }: MenuProps) {
  const multi = selection === 'multi';
  const selected = Array.isArray(value) ? value : value != null ? [value] : [];
  const [query, setQuery] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const shown = items.filter((i) => !query || i.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (searchable) return;
    const els = listRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]');
    const i = Math.max(0, shown.findIndex((o) => selected.includes(o.value)));
    els?.[i]?.focus();
    // focus once on open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (v: string) => {
    if (multi) onSelect?.(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
    else {
      onSelect?.(v);
      onClose?.();
    }
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const els = [...(listRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? [])];
    const i = els.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      els[(n + els.length) % els.length]?.focus();
    };
    if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i < 0 ? els.length - 1 : i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(els.length - 1);
    else if (e.key === 'Escape') {
      e.preventDefault();
      onClose?.();
    } else if ((e.key === 'Enter' || e.key === ' ') && i >= 0) {
      e.preventDefault();
      if (els[i].getAttribute('aria-disabled') !== 'true') choose(shown[i].value);
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && i >= 0) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 500 ? typed.current.text : '') + e.key.toLowerCase(), at: now };
      const start = typed.current.text.length > 1 ? i : i + 1;
      for (let k = 0; k < shown.length; k++) {
        const j = (start + k) % shown.length;
        if (shown[j].label.toLowerCase().startsWith(typed.current.text)) return go(j);
      }
    }
  };

  return (
    <div className={cx('nl-menu', `nl-menu--${selection}`, className)} onKeyDown={onKey}>
      {title != null && <div className="nl-menu__title">{title}</div>}
      {searchable && (
        <div className="nl-menu__header">
          <TextInput type="iconInside" size="lg" hasLabel={false} leadingIcon={Search} aria-label={searchPlaceholder} placeholder={searchPlaceholder} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      )}
      {multi && (selectAllLabel || clearLabel) && (
        <div className="nl-menu__actions">
          <Button variant="secondary" size="sm" onClick={() => onSelect?.(items.map((i) => i.value))}>
            {selectAllLabel}
          </Button>
          <Button variant="neutral" size="sm" onClick={() => onSelect?.([])}>
            {clearLabel}
          </Button>
        </div>
      )}
      <div ref={listRef} role="menu" aria-label={ariaLabel} className="nl-menu__list">
        {shown.map(({ value: v, label, ...item }, i) => (
          <MenuItem
            key={v}
            {...item}
            role={selection === 'none' ? 'menuitem' : multi ? 'menuitemcheckbox' : 'menuitemradio'}
            size="sm"
            label={label}
            isCheckbox={multi}
            isSelected={selection !== 'none' && selected.includes(v)}
            tabIndex={i === Math.max(0, shown.findIndex((o) => selected.includes(o.value))) ? 0 : -1}
            onClick={() => !item.disabled && choose(v)}
          />
        ))}
      </div>
    </div>
  );
}
