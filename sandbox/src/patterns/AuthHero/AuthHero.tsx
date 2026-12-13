import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { AuthHeroVariantProps } from './AuthHero.variants';
import './AuthHero.css';

export interface AuthHeroProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `headline` / `headlineAr`. */
  headline: ReactNode;
  /** Figma `hasDescription` + `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `visual` slot: a product preview; decorative (aria-hidden). */
  visual?: ReactNode;
  /** Figma `tone`: brand = Sign in (bg.brand), secondary = Forgot Password (bg.primary). */
  tone?: AuthHeroVariantProps['tone'];
}

/** Handoff §7 AuthHero: the decorative half of the auth screens. Not a landmark; the headline is not the page h1. */
export function AuthHero({ headline, description, visual, tone = 'brand', className, ...rest }: AuthHeroProps) {
  return (
    <div className={cx('nl-auth-hero', `nl-auth-hero--${tone}`, className)} {...rest}>
      <span className="nl-auth-hero__decor" aria-hidden="true" />
      <p className="nl-auth-hero__headline">{headline}</p>
      {description && <p className="nl-auth-hero__description">{description}</p>}
      {visual && <div className="nl-auth-hero__visual" aria-hidden="true">{visual}</div>}
    </div>
  );
}
