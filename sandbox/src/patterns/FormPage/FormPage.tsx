import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './FormPage.css';

export interface FormPageProps extends HTMLAttributes<HTMLFormElement> {
  /** PageHeader (h1). */
  header: ReactNode;
  /** Figma `sections` slot: FormSections. */
  children: ReactNode;
  /** Figma `hasFooter`: the FormFooter. */
  footer?: ReactNode;
}

/** A full-page form: PageHeader, FormSections, FormFooter (a form element; the footer's primary button submits). */
export function FormPage({ header, children, footer, className, ...rest }: FormPageProps) {
  return (
    <form className={cx('nl-form-page', className)} noValidate {...rest}>
      {header}
      <div className="nl-form-page__sections">{children}</div>
      {footer}
    </form>
  );
}
