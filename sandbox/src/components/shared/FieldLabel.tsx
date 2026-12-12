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

/** Helper or error message under a field. The error replaces the helper. */
export function FieldMessage({ id, error, hasHelperText, helperText }: { id: string; error?: string; hasHelperText?: boolean; helperText?: ReactNode }) {
  if (error) return <p id={id} className="nl-field__message nl-field__message--error">{error}</p>;
  if (hasHelperText && helperText != null) return <p id={id} className="nl-field__message">{helperText}</p>;
  return null;
}
