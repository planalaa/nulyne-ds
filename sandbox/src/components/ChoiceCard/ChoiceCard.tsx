import { Check, Layers, type LucideIcon } from 'lucide-react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { ChoiceCardVariantProps } from './ChoiceCard.variants';
import '../shared/control.css';
import '../Radio/Radio.css';
import '../Checkbox/Checkbox.css';
import './ChoiceCard.css';

export interface ChoiceCardProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `hasDescription`. */
  hasDescription?: boolean;
  /** Figma `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `icon` (instance swap): `type="tile"` (default layers), and `type="button"` when given (Figma `hasIcon`, 20 Dec: 16, coloured like the label). */
  icon?: LucideIcon;
  /** Figma `hasBadge`. */
  hasBadge?: boolean;
  /** The exposed Badge (handoff). */
  badge?: ReactNode;
  /** Figma `hasStatus` (compact). */
  hasStatus?: boolean;
  /** Figma `status` / `statusAr`. */
  status?: ReactNode;
  /** Figma `type`. */
  type?: ChoiceCardVariantProps['type'];
  /** Figma `size` (compact is radio only). */
  size?: ChoiceCardVariantProps['size'];
  /** Figma `state=selected` (`checked`, as form controls, §19.1). */
  checked?: boolean;
  /** Figma `state=disabled`. */
  disabled?: boolean;
}

/**
 * A card around a real radio or checkbox (radio, checkbox, tile = radio) — the whole card is the label; `button`
 * renders a toggle <button aria-pressed>. Native name / value / onChange pass through to the input.
 */
export function ChoiceCard({
  label,
  hasDescription = false,
  description,
  icon,
  hasBadge = false,
  badge,
  hasStatus = false,
  status,
  type = 'radio',
  size = 'md',
  checked = false,
  disabled = false,
  className,
  onChange,
  onClick,
  ...rest
}: ChoiceCardProps) {
  const classes = cx('nl-choice-card', `nl-choice-card--${type}`, `nl-choice-card--${size}`, checked && 'nl-choice-card--selected', disabled && 'nl-choice-card--disabled', className);
  const text = (
    <span className="nl-choice-card__text">
      <span className="nl-choice-card__label">{label}</span>
      {hasDescription && <span className="nl-choice-card__description">{description}</span>}
      {size === 'compact' && hasBadge && badge}
    </span>
  );
  const ButtonIcon = icon;
  if (type === 'button')
    return (
      <button type="button" aria-pressed={checked} disabled={disabled} className={classes} onClick={onClick as never}>
        {ButtonIcon && <ButtonIcon className="nl-choice-card__button-icon" aria-hidden="true" />}
        {text}
      </button>
    );
  const Icon = icon ?? Layers;
  const inputType = type === 'checkbox' ? 'checkbox' : 'radio';
  const input = <input type={inputType} className={cx('nl-control__input', type === 'tile' && 'nl-choice-card__input')} checked={checked} disabled={disabled} onChange={onChange ?? (() => {})} onClick={onClick} {...rest} />;
  return (
    <label className={classes}>
      {type === 'tile' ? (
        <>
          {input}
          <Icon className="nl-choice-card__icon" aria-hidden="true" />
        </>
      ) : (
        <span className={cx('nl-control', type === 'radio' ? 'nl-radio' : 'nl-checkbox', checked && (type === 'radio' ? 'nl-radio--checked' : 'nl-checkbox--checked'), disabled && 'nl-control--disabled')}>
          <span className={cx('nl-control__visual', type === 'radio' ? 'nl-radio__circle' : 'nl-checkbox__box')}>
            {input}
            {checked && (type === 'radio' ? <span className="nl-radio__dot" aria-hidden="true" /> : <Check className="nl-checkbox__mark" aria-hidden="true" />)}
          </span>
        </span>
      )}
      {text}
      {size === 'md' && hasBadge && type !== 'tile' && badge}
      {size === 'compact' && hasStatus && <span className="nl-choice-card__status">{status}</span>}
    </label>
  );
}
