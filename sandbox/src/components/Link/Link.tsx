import type { LucideIcon } from 'lucide-react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { LinkVariantProps } from './Link.variants';
import './Link.css';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma `variant`: `default` = brand link (text.link), `neutral` = text.primary. */
  variant?: LinkVariantProps['variant'];
  /** Figma `hasLeadingIcon`. */
  hasLeadingIcon?: boolean;
  /** Figma `leadingIcon` (instance swap). */
  leadingIcon?: LucideIcon;
  /** Figma `hasTrailingIcon`. */
  hasTrailingIcon?: boolean;
  /** Figma `trailingIcon` (instance swap), e.g. external-link. */
  trailingIcon?: LucideIcon;
  /** Figma `label` / `labelAr`. */
  children?: ReactNode;
}

export function Link({ variant = 'default', hasLeadingIcon = false, leadingIcon: LeadingIcon, hasTrailingIcon = false, trailingIcon: TrailingIcon, className, children, ...rest }: LinkProps) {
  return (
    <a className={cx('nl-link', `nl-link--${variant}`, className)} {...rest}>
      {hasLeadingIcon && LeadingIcon && <LeadingIcon className="nl-link__icon" aria-hidden="true" />}
      <span className="nl-link__label">{children}</span>
      {hasTrailingIcon && TrailingIcon && <TrailingIcon className="nl-link__icon" aria-hidden="true" />}
    </a>
  );
}
