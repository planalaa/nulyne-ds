import { ChevronDown, type LucideIcon } from 'lucide-react';
import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cx } from '../shared/cx';
import { FieldLabel, FieldMessage, fieldError } from '../shared/FieldLabel';
import type { TextInputVariantProps } from './TextInput.variants';
import './TextInput.css';
import { IconButton } from '../IconButton';
import { useReadOnly } from '../shared/readOnly';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** The input element (e.g. to focus it from an action). */
  ref?: Ref<HTMLInputElement>;
  /** Code only: makes Figma's `trailingIcon` a button (an IconButton) with this click handler and name, e.g. the date pattern's "Choose date". Not rendered inside a read-only form. */
  onTrailingIconClick?: () => void;
  trailingIconLabel?: string;
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `hasLabel`. Without a visible label, pass `aria-label`. */
  hasLabel?: boolean;
  /** Figma `isRequired`: "*" + aria-required. */
  isRequired?: boolean;
  /** Figma `hasLabelMeta`. */
  hasLabelMeta?: boolean;
  /** Figma `labelMeta` / `labelMetaAr`. */
  labelMeta?: ReactNode;
  /** Figma `helperText` / `helperTextAr`. */
  helperText?: ReactNode;
  /** Figma `hasHelperText`. */
  hasHelperText?: boolean;
  /** Figma `state=error`: the message, or `true` to show `helperText` as the error message (even without `hasHelperText`). Replaces the helper and sets aria-invalid. */
  error?: string | boolean;
  /** Figma `type`: add-on box at the start, icon inside, or phone. */
  type?: TextInputVariantProps['type'];
  /** Figma `size`: field height 32 / 36 / 40; text is 14/20 at every size. */
  size?: TextInputVariantProps['size'];
  /** Figma `hasLeadingIcon`: the add-on box (`default`) or the icon (`iconInside`). */
  hasLeadingIcon?: boolean;
  /** Figma `hasAddonIcon`: the icon in the add-on box. */
  hasAddonIcon?: boolean;
  /** Figma `leadingIcon` (instance swap). */
  leadingIcon?: LucideIcon;
  /** Figma `hasAddonText`. */
  hasAddonText?: boolean;
  /** Figma `addonText` / `addonTextAr`. */
  addonText?: ReactNode;
  /** Figma `hasTrailingIcon`. */
  hasTrailingIcon?: boolean;
  /** Figma `trailingIcon` (instance swap). */
  trailingIcon?: LucideIcon;
}

export function TextInput({
  label,
  hasLabel = true,
  isRequired = false,
  hasLabelMeta = false,
  labelMeta,
  helperText,
  hasHelperText = false,
  error,
  type = 'default',
  size = 'md',
  hasLeadingIcon = true,
  hasAddonIcon = true,
  onTrailingIconClick,
  trailingIconLabel,
  leadingIcon: LeadingIcon,
  hasAddonText = false,
  addonText,
  hasTrailingIcon = false,
  trailingIcon: TrailingIcon,
  id,
  disabled,
  readOnly,
  className,
  ...rest
}: TextInputProps) {
  const autoId = useId();
  const inReadOnlyForm = useReadOnly();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-message`;
  const errorMessage = fieldError(error, helperText);
  const hasMessage = errorMessage != null || (hasHelperText && helperText != null);
  return (
    <div className={cx('nl-field', 'nl-text-input', `nl-text-input--${type}`, `nl-text-input--${size}`, error && 'nl-text-input--error', disabled && 'nl-field--disabled nl-text-input--disabled', readOnly && 'nl-field--readonly nl-text-input--readonly', className)}>
      {hasLabel && <FieldLabel htmlFor={inputId} label={label} isRequired={isRequired} hasLabelMeta={hasLabelMeta} labelMeta={labelMeta} />}
      <div className="nl-text-input__field">
        {type === 'default' && hasLeadingIcon && ((hasAddonIcon && LeadingIcon) || (hasAddonText && addonText != null)) && (
          <span className="nl-text-input__addon">
            {hasAddonIcon && LeadingIcon && <LeadingIcon className="nl-text-input__icon" aria-hidden="true" />}
            {hasAddonText && addonText != null && <span className="nl-text-input__addon-text">{addonText}</span>}
          </span>
        )}
        {type === 'phone' && (
          <span className="nl-text-input__addon">
            {/* Placeholder: the Flag set is outside the 88 components (decided 12 Dec). */}
            <span className="nl-text-input__flag" aria-hidden="true" />
            <ChevronDown className="nl-text-input__icon" aria-hidden="true" />
          </span>
        )}
        {type === 'iconInside' && hasLeadingIcon && LeadingIcon && <LeadingIcon className="nl-text-input__icon" aria-hidden="true" />}
        <input
          id={inputId}
          className="nl-text-input__input"
          type={type === 'phone' ? 'tel' : 'text'}
          dir={type === 'phone' ? 'ltr' : undefined}
          disabled={disabled}
          readOnly={readOnly}
          aria-required={isRequired || undefined}
          aria-invalid={error ? true : undefined}
          aria-readonly={readOnly || undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          {...rest}
        />
        {hasTrailingIcon && TrailingIcon && !onTrailingIconClick && <TrailingIcon className="nl-text-input__icon" aria-hidden="true" />}
        {hasTrailingIcon && TrailingIcon && onTrailingIconClick && !inReadOnlyForm && (
          <span className="nl-text-input__action"><IconButton variant="ghost" size="sm" icon={TrailingIcon} aria-label={trailingIconLabel ?? ''} onClick={onTrailingIconClick} /></span>
        )}
      </div>
      <FieldMessage id={messageId} error={errorMessage} hasHelperText={hasHelperText} helperText={helperText} />
    </div>
  );
}
