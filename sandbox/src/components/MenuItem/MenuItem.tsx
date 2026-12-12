import { Check, CircleQuestionMark, CircleUser, type LucideIcon } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { MenuItemVariantProps } from './MenuItem.variants';
import './MenuItem.css';

export interface MenuItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `hasDescription`. */
  hasDescription?: boolean;
  /** Figma `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `hasTrailingText`. */
  hasTrailingText?: boolean;
  /** Figma `trailingText` (shortcut or count). */
  trailingText?: ReactNode;
  /** Figma `hasLeadingIcon`. */
  hasLeadingIcon?: boolean;
  /** Figma `leadingIcon` (instance swap). */
  leadingIcon?: LucideIcon;
  /** Figma `hasLeadingText`. */
  hasLeadingText?: boolean;
  /** Figma `leadingText` / `leadingTextAr` ("EN"). */
  leadingText?: ReactNode;
  /** Figma `hasHelpIcon` (handoff 29 Nov): a help button that stays enabled on a disabled item. */
  hasHelpIcon?: boolean;
  /** Accessible name of the help button, e.g. "Why is Delete unavailable?". */
  helpLabel?: string;
  /** Called by the help button (opens a Tooltip). */
  onHelp?: () => void;
  /** Figma `hasBadge`. */
  hasBadge?: boolean;
  /** The exposed Badge (handoff 7 Dec). */
  badge?: ReactNode;
  /** Figma `size`. */
  size?: MenuItemVariantProps['size'];
  /** Figma `type` (`error` = handoff "destructive", renamed by §19.4). */
  type?: MenuItemVariantProps['type'];
  /** Figma `isCheckbox`: a checkbox at the start (multi-select). */
  isCheckbox?: boolean;
  /** Figma `state=selected`. */
  isSelected?: boolean;
  /** Figma `state=disabled`: aria-disabled, stays focusable (handoff 29 Nov). */
  disabled?: boolean;
}

/**
 * One item of a listbox (Select) or a menu. The parent sets `role` (option, menuitem, menuitemcheckbox) and the
 * keyboard; aria-selected / aria-checked follow `isSelected`.
 */
export function MenuItem({
  label,
  hasDescription = false,
  description,
  hasTrailingText = false,
  trailingText,
  hasLeadingIcon = true,
  leadingIcon: Icon = CircleUser,
  hasLeadingText = false,
  leadingText,
  hasHelpIcon = false,
  helpLabel,
  onHelp,
  hasBadge = false,
  badge,
  size = 'md',
  type = 'default',
  isCheckbox = false,
  isSelected = false,
  disabled = false,
  role = 'option',
  className,
  ...rest
}: MenuItemProps) {
  const stateAttr = role === 'option' ? { 'aria-selected': isSelected } : role === 'menuitemcheckbox' || role === 'menuitemradio' ? { 'aria-checked': isSelected } : {};
  return (
    <div
      role={role}
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      {...stateAttr}
      className={cx('nl-menu-item', `nl-menu-item--${size}`, `nl-menu-item--${type}`, isCheckbox && 'nl-menu-item--checkbox', isSelected && 'nl-menu-item--selected', disabled && 'nl-menu-item--disabled', className)}
      {...rest}
    >
      {isCheckbox && (
        <span className={cx('nl-menu-item__checkbox', isSelected && 'nl-menu-item__checkbox--checked')} aria-hidden="true">
          {isSelected && <Check className="nl-menu-item__checkbox-mark" />}
        </span>
      )}
      {type === 'dot' ? <span className="nl-menu-item__dot" aria-hidden="true" /> : hasLeadingIcon && <Icon className="nl-menu-item__icon" aria-hidden="true" />}
      {hasLeadingText && <span className="nl-menu-item__leading-text">{leadingText}</span>}
      <span className="nl-menu-item__content">
        <span className="nl-menu-item__label">{label}</span>
        {hasDescription && <span className="nl-menu-item__description">{description}</span>}
      </span>
      {hasTrailingText && <span className="nl-menu-item__trailing-text">{trailingText}</span>}
      {isSelected && !isCheckbox && <Check className="nl-menu-item__icon nl-menu-item__check" aria-hidden="true" />}
      {hasBadge && badge}
      {hasHelpIcon && (
        <button
          type="button"
          className="nl-menu-item__help"
          aria-label={helpLabel}
          onClick={(e) => {
            e.stopPropagation();
            onHelp?.();
          }}
        >
          <CircleQuestionMark className="nl-menu-item__icon" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
