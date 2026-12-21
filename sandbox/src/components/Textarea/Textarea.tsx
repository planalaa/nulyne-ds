import { useId, useState, type ChangeEvent, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import { FieldLabel, FieldMessage, fieldError } from '../shared/FieldLabel';
import './Textarea.css';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `hasLabel`. */
  hasLabel?: boolean;
  /** Figma `isRequired`. */
  isRequired?: boolean;
  /** Figma `hasLabelMeta`. */
  hasLabelMeta?: boolean;
  /** Figma `labelMeta` / `labelMetaAr`. */
  labelMeta?: ReactNode;
  /** Figma `helperText` / `helperTextAr`. */
  helperText?: ReactNode;
  /** Figma `hasHelperText`. */
  hasHelperText?: boolean;
  /** Figma `hasCounter`: "n/max" at the bottom end, with native `maxLength` (handoff §5). */
  hasCounter?: boolean;
  /** Figma `state=error`: the message, or `true` to show `helperText` as the error message (even without `hasHelperText`). Replaces the helper and sets aria-invalid. */
  error?: string | boolean;
}

export function Textarea({ label, hasLabel = true, isRequired = false, hasLabelMeta = false, labelMeta, helperText, hasHelperText = false, hasCounter = false, error, id, disabled, maxLength, value, defaultValue, onChange, className, rows = 3, ...rest }: TextareaProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const messageId = `${fieldId}-message`;
  const counterId = `${fieldId}-counter`;
  const [length, setLength] = useState(String(value ?? defaultValue ?? '').length);
  const errorMessage = fieldError(error, helperText);
  const hasMessage = errorMessage != null || (hasHelperText && helperText != null);
  const describedBy = [hasMessage && messageId, hasCounter && counterId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={cx('nl-field', 'nl-textarea', error && 'nl-textarea--error', disabled && 'nl-field--disabled nl-textarea--disabled', className)}>
      {hasLabel && <FieldLabel htmlFor={fieldId} label={label} isRequired={isRequired} hasLabelMeta={hasLabelMeta} labelMeta={labelMeta} />}
      <div className="nl-textarea__field">
        <textarea
          id={fieldId}
          className="nl-textarea__input"
          rows={rows}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          aria-required={isRequired || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
            setLength(e.target.value.length);
            onChange?.(e);
          }}
          {...rest}
        />
        {hasCounter && (
          <span id={counterId} className="nl-textarea__counter" aria-live="polite">
            {maxLength ? `${length}/${maxLength}` : length}
          </span>
        )}
      </div>
      <FieldMessage id={messageId} error={errorMessage} hasHelperText={hasHelperText} helperText={helperText} />
    </div>
  );
}
