import type { LucideIcon } from 'lucide-react';
import { createContext, useContext, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { ButtonGroupItemVariantProps } from './ButtonGroupItem.variants';
import './ButtonGroupItem.css';

/** Provided by ButtonGroup (batch 5): the selected value for a choice group, and the shared size. */
export interface ButtonGroupContextValue {
  value?: string;
  onChange?: (value: string) => void;
  size?: ButtonGroupItemVariantProps['size'];
  /** True when one item matches `value` (set by ButtonGroup). */
  hasSelection?: boolean;
}
export const ButtonGroupContext = createContext<ButtonGroupContextValue | null>(null);

export interface ButtonGroupItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  /** Identifies the item in its group (handoff §5). */
  value?: string;
  /** Figma `label` / `labelAr`. */
  children?: ReactNode;
  /** Figma `hasLabel`. Icon-only items need `aria-label`. */
  hasLabel?: boolean;
  /** Figma `hasIcon`. */
  hasIcon?: boolean;
  /** Figma `icon` (instance swap). */
  icon?: LucideIcon;
  /** Figma `size`; a ButtonGroup's size wins. */
  size?: ButtonGroupItemVariantProps['size'];
}

export function ButtonGroupItem({ value, children, hasLabel = true, hasIcon = false, icon: Icon, size, type = 'button', className, onClick, ...rest }: ButtonGroupItemProps) {
  const group = useContext(ButtonGroupContext);
  const isChoice = group?.value !== undefined;
  const isSelected = isChoice && value !== undefined && group?.value === value;
  const finalSize = group?.size ?? size ?? 'sm'; // Figma default variant: size=sm
  return (
    <button
      type={type}
      className={cx('nl-button-group-item', `nl-button-group-item--${finalSize}`, isSelected && 'nl-button-group-item--selected', className)}
      role={isChoice ? 'radio' : undefined}
      aria-checked={isChoice ? isSelected : undefined}
      // Roving tabindex in a radiogroup: only the selected item is in the tab order (ButtonGroup moves it with the arrow keys).
      tabIndex={isChoice && !isSelected && group?.hasSelection ? -1 : undefined}
      onClick={(e) => {
        if (isChoice && value !== undefined) group?.onChange?.(value);
        onClick?.(e);
      }}
      {...rest}
    >
      {hasIcon && Icon && <Icon className="nl-button-group-item__icon" aria-hidden="true" />}
      {hasLabel && children != null && <span className="nl-button-group-item__label">{children}</span>}
    </button>
  );
}
