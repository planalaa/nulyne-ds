import type { LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import type { IconButtonVariantProps } from './IconButton.variants';
import '../Button/Button.css';
import './IconButton.css';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled' | 'children'> {
  /** Figma `icon` (instance swap). */
  icon: LucideIcon;
  /** Required: the button has no visible text (handoff §5). */
  'aria-label': string;
  /** Figma `variant` (same colours as Button; §19.4 `dangerSubtle` → `errorSubtle`). */
  variant?: IconButtonVariantProps['variant'];
  /** Figma `size`: square 32 / 36 / 40. */
  size?: IconButtonVariantProps['size'];
  /** Figma `state=disabled`. */
  isDisabled?: boolean;
}

export function IconButton({ icon: Icon, variant = 'primary', size = 'md', isDisabled = false, type = 'button', className, ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cx('nl-button', 'nl-icon-button', `nl-button--${variant}`, `nl-button--${size}`, isDisabled && 'nl-button--disabled', className)}
      disabled={isDisabled}
      {...rest}
    >
      <Icon className="nl-button__icon" aria-hidden="true" />
    </button>
  );
}
