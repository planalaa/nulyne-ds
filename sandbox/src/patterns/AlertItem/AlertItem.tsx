import '../../components/shared/VisuallyHidden.css';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { AlertItemVariantProps } from './AlertItem.variants';
import './AlertItem.css';

export interface AlertItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `tone`: error, warning or info (the start bar). */
  tone?: AlertItemVariantProps['tone'];
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `hasDescription` + `description`. */
  description?: ReactNode;
  /** Figma `hasDivider`: a line below (off for the last item). */
  hasDivider?: boolean;
  /** Spoken before the title, since the tone is only a colour bar (WCAG 1.4.1). */
  toneLabel?: string;
}

/** One alert in an alert list: a tone bar, a title and a description. The tone is announced with toneLabel. */
export function AlertItem({ tone = 'error', title, description, hasDivider = true, toneLabel, className, ...rest }: AlertItemProps) {
  return (
    <div className={cx('nl-alert-item', `nl-alert-item--${tone}`, hasDivider && 'nl-alert-item--divided', className)} {...rest}>
      <span className="nl-alert-item__bar" aria-hidden="true" />
      <span className="nl-alert-item__text">
        <span className="nl-alert-item__title">{toneLabel && <span className="nl-visually-hidden">{toneLabel}: </span>}{title}</span>
        {description && <span className="nl-alert-item__description">{description}</span>}
      </span>
    </div>
  );
}
