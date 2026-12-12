import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { FormFooterVariantProps } from './FormFooter.variants';
import './FormFooter.css';

export interface FormFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `hasCancelAction`: Button ghost lg. */
  cancelAction?: ReactNode;
  /** Figma `hasSecondaryAction`: Button secondary lg. */
  secondaryAction?: ReactNode;
  /** Figma `hasPrimaryAction`: Button primary lg. */
  primaryAction?: ReactNode;
  /** Figma `hasMessage` + `message` / `messageAr`. */
  message?: ReactNode;
  /** Figma `hasMeta` + `meta` slot. */
  meta?: ReactNode;
  /** Figma `layout`. */
  layout?: FormFooterVariantProps['layout'];
}

export function FormFooter({ cancelAction, secondaryAction, primaryAction, message, meta, layout = 'bar', className, ...rest }: FormFooterProps) {
  return (
    <div className={cx('nl-form-footer', `nl-form-footer--${layout}`, className)} {...rest}>
      {meta != null && <div className="nl-form-footer__meta">{meta}</div>}
      {message != null && <p className="nl-form-footer__message">{message}</p>}
      <div className="nl-form-footer__actions">
        {cancelAction}
        {secondaryAction}
        {primaryAction}
      </div>
    </div>
  );
}
