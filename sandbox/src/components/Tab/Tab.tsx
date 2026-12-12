import type { LucideIcon } from 'lucide-react';
import { createContext, useContext, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { TabVariantProps } from './Tab.variants';
import './Tab.css';

/** Provided by Tabs (batch 8): the selected value, the variant and the change handler. */
export interface TabsContextValue {
  value?: string;
  variant?: TabVariantProps['variant'];
  onChange?: (value: string) => void;
}
export const TabsContext = createContext<TabsContextValue | null>(null);

export interface TabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  /** Handoff `<Tab value>`. */
  value: string;
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `variant`; defaults to the Tabs variant. */
  variant?: TabVariantProps['variant'];
  /** Figma `hasLeadingIcon`. */
  hasLeadingIcon?: boolean;
  /** Figma `leadingIcon` (instance swap). */
  leadingIcon?: LucideIcon;
  /** Figma `hasCount`. */
  hasCount?: boolean;
  /** Figma `count` / `countAr`. Include it in the name, e.g. aria-label "Missions, 3 items" (handoff). */
  count?: ReactNode;
}

/** role="tab"; Tabs owns the tablist, roving tabindex and arrow keys (reversed in RTL). */
export function Tab({ value, label, variant, hasLeadingIcon = false, leadingIcon: Icon, hasCount = false, count, className, onClick, ...rest }: TabProps) {
  const tabs = useContext(TabsContext);
  const v = variant ?? tabs?.variant ?? 'segmented';
  const isSelected = tabs?.value === value;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isSelected}
      tabIndex={isSelected ? 0 : -1}
      className={cx('nl-tab', `nl-tab--${v}`, isSelected && 'nl-tab--selected', className)}
      onClick={(e) => {
        tabs?.onChange?.(value);
        onClick?.(e);
      }}
      {...rest}
    >
      {hasLeadingIcon && Icon && <Icon className="nl-tab__icon" aria-hidden="true" />}
      <span className="nl-tab__label">{label}</span>
      {hasCount && <span className="nl-tab__count">{count}</span>}
    </button>
  );
}
