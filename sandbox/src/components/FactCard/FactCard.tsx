import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { FactCardVariantProps } from './FactCard.variants';
import './FactCard.css';

export interface FactCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `label` / `labelAr` ("Published · v.2"). */
  label?: ReactNode;
  /** Figma `subtitle` / `subtitleAr`: the field name. */
  subtitle?: ReactNode;
  /** Figma `text` / `textAr`: the value. */
  children?: ReactNode;
  /** Figma `tone`. */
  tone?: FactCardVariantProps['tone'];
}

export function FactCard({ label, subtitle, children, tone = 'neutral', className, ...rest }: FactCardProps) {
  return (
    <div className={cx('nl-fact-card', `nl-fact-card--${tone}`, className)} {...rest}>
      <p className="nl-fact-card__label">{label}</p>
      <p className="nl-fact-card__subtitle">{subtitle}</p>
      <p className="nl-fact-card__text">{children}</p>
    </div>
  );
}
