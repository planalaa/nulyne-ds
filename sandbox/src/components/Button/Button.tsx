import { LoaderCircle, type LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react';
import { cx } from '../shared/cx';
import type { ButtonVariantProps } from './Button.variants';
import './Button.css';

export type ButtonVariant = ButtonVariantProps['variant'];
export type ButtonSize = ButtonVariantProps['size'];

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> {
  /** React 19 ref, passed to the <button> (dialogs focus their buttons). */
  ref?: Ref<HTMLButtonElement>;
  /** Figma `variant`. */
  variant?: ButtonVariant;
  /** Figma `size`: 32 / 36 / 40 (control.height.*). */
  size?: ButtonSize;
  /** Figma `hasLeadingIcon`. */
  hasLeadingIcon?: boolean;
  /** Figma `leadingIcon` (instance swap). */
  leadingIcon?: LucideIcon;
  /** Figma `hasTrailingIcon`. */
  hasTrailingIcon?: boolean;
  /** Figma `trailingIcon` (instance swap). */
  trailingIcon?: LucideIcon;
  /** Figma `isLoading`: loader-circle in place of the leading icon. */
  isLoading?: boolean;
  /** Figma `state=disabled` (handoff §5: `isDisabled`). */
  isDisabled?: boolean;
  /** Figma `label` / `labelAr`. */
  children?: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  hasLeadingIcon = true,
  leadingIcon: LeadingIcon,
  hasTrailingIcon = false,
  trailingIcon: TrailingIcon,
  isLoading = false,
  isDisabled = false,
  type = 'button',
  className,
  onClick,
  children,
  ...rest
}: ButtonProps) {
  // errorOutline keeps its red look when disabled and stays focusable (handoff §7, 26 Nov).
  const softDisabled = isDisabled && variant === 'errorOutline';
  const blocked = softDisabled || isLoading;
  return (
    <button
      type={type}
      className={cx('nl-button', `nl-button--${variant}`, `nl-button--${size}`, isDisabled && 'nl-button--disabled', className)}
      disabled={isDisabled && !softDisabled}
      aria-disabled={blocked || undefined}
      aria-busy={isLoading || undefined}
      onClick={blocked ? (e: MouseEvent<HTMLButtonElement>) => e.preventDefault() : onClick}
      {...rest}
    >
      {isLoading ? (
        <LoaderCircle className="nl-button__icon nl-button__spinner" aria-hidden="true" />
      ) : (
        hasLeadingIcon && LeadingIcon && <LeadingIcon className="nl-button__icon" aria-hidden="true" />
      )}
      {children != null && <span className="nl-button__label">{children}</span>}
      {hasTrailingIcon && TrailingIcon && <TrailingIcon className="nl-button__icon" aria-hidden="true" />}
    </button>
  );
}
