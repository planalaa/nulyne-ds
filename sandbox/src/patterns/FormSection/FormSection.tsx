import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import { Panel } from '../Panel';
import type { FormSectionVariantProps } from './FormSection.variants';
import './FormSection.css';

export interface FormSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `columns`: fields in one column or two. A field can span both with `nl-form-section__wide`. */
  columns?: FormSectionVariantProps['columns'];
  /** The Panel title (h2), optional number Badge and description. */
  title: ReactNode;
  number?: number;
  description?: ReactNode;
  children: ReactNode;
}

/** A titled group of form fields: a comfortable Panel with a 1- or 2-column field grid. */
export function FormSection({ columns = 1, title, number, description, children, className, ...rest }: FormSectionProps) {
  return (
    <Panel density="comfortable" title={title} number={number} description={description} className={cx('nl-form-section', className)} {...rest}>
      <div className={cx('nl-form-section__fields', `nl-form-section__fields--${columns}`)}>{children}</div>
    </Panel>
  );
}
