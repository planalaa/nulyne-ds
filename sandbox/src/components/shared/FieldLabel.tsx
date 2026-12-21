import type { ReactNode } from 'react';
import './field.css';

/** Label row shared by fields: label, required mark (aria-hidden; the input has aria-required), label meta. */
export function FieldLabel({ htmlFor, label, isRequired, hasLabelMeta, labelMeta }: { htmlFor: string; label?: ReactNode; isRequired?: boolean; hasLabelMeta?: boolean; labelMeta?: ReactNode }) {
  return (
    <div className="nl-field__label-row">
      <label className="nl-field__label" htmlFor={htmlFor}>
        {label}
        {isRequired && (
          <span className="nl-field__required" aria-hidden="true">
            {' *'}
          </span>
        )}
      </label>
      {hasLabelMeta && labelMeta != null && <span className="nl-field__meta">{labelMeta}</span>}
    </div>
  );
}

/**
 * The error message of a field: `error` as text, or `error={true}` with `helperText` as the message (Figma 20 Dec:
 * in state=error the helperText layer is the error message, shown even when hasHelperText is false).
 */
export function fieldError(error: string | boolean | undefined, helperText: ReactNode): ReactNode {
  const message = error === true ? helperText : error;
  return message == null || message === '' || message === false ? undefined : message;
}

/** Helper or error message under a field. The error replaces the helper. */
export function FieldMessage({ id, error, hasHelperText, helperText }: { id: string; error?: ReactNode; hasHelperText?: boolean; helperText?: ReactNode }) {
  if (error != null && error !== '') return <p id={id} className="nl-field__message nl-field__message--error">{error}</p>;
  if (hasHelperText && helperText != null) return <p id={id} className="nl-field__message">{helperText}</p>;
  return null;
}
