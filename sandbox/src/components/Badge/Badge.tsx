import type { LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { BadgeVariantProps } from './Badge.variants';
import './Badge.css';

type Common = {
  /** Figma `tone` (selectable is neutral only). */
  tone?: BadgeVariantProps['tone'];
  /** Figma `hasLeadingIcon`. */
  hasLeadingIcon?: boolean;
  /** Figma `leadingIcon` (instance swap); a selected chip passes `Check` (handoff §7). */
  leadingIcon?: LucideIcon;
  /** Figma `hasTrailingIcon`. */
  hasTrailingIcon?: boolean;
  /** Figma `trailingIcon` (instance swap). */
  trailingIcon?: LucideIcon;
  /** Figma `label` / `labelAr`. */
  children?: ReactNode;
};

/** A plain Badge is text. `variant="selectable"` is a chip button: selected = `aria-pressed`, disabled = native (handoff §7). */
export type BadgeProps =
  | (Common & { variant?: 'subtle' | 'outline' | 'solid' } & HTMLAttributes<HTMLSpanElement>)
  | (Common & { variant: 'selectable' } & ButtonHTMLAttributes<HTMLButtonElement>);

export function Badge(props: BadgeProps) {
  const { variant = 'subtle', tone = 'neutral', hasLeadingIcon = false, leadingIcon: LeadingIcon, hasTrailingIcon = false, trailingIcon: TrailingIcon, className, children, ...rest } = props;
  const classes = cx('nl-badge', `nl-badge--${variant}`, variant !== 'selectable' && `nl-badge--${tone}`, className);
  const content = (
    <>
      {hasLeadingIcon && LeadingIcon && <LeadingIcon className="nl-badge__icon" aria-hidden="true" />}
      <span className="nl-badge__label">{children}</span>
      {hasTrailingIcon && TrailingIcon && <TrailingIcon className="nl-badge__icon" aria-hidden="true" />}
    </>
  );
  if (variant === 'selectable') {
    const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button type={type} className={classes} {...buttonRest}>
        {content}
      </button>
    );
  }
  return (
    <span className={classes} {...(rest as HTMLAttributes<HTMLSpanElement>)}>
      {content}
    </span>
  );
}
