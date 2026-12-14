import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { Alert } from '../../components/Alert';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { Textarea } from '../../components/Textarea';
import type { ChangeMode } from './ChangeElementDialog.variants';
import { ReadOnlyContext } from '../../components/shared/readOnly';
import './ChangeElementDialog.css';

export interface ChangeElementDialogProps {
  open: boolean;
  onClose: () => void;
  inline?: boolean;
  /** Figma `mode`: add / edit (+ reason), revise (+ reviewer request and response), published (read-only banner, Close). */
  mode: ChangeMode;
  title: ReactNode;
  /** The element's fields (FormSections, or fields for small elements). */
  children: ReactNode;
  labels: { reason: string; reasonPlaceholder: string; cancel: string; save: string; close: string; response?: string; responsePlaceholder?: string };
  /** revise: the reviewer's request (an ActivityItem). */
  request?: ReactNode;
  /** published: the banner title and text. */
  published?: { title: ReactNode; description?: ReactNode };
  size?: 'md' | 'lg';
}

/** Add, edit, revise or read a strategy element in a change package. The fields come from the element's configuration. */
export function ChangeElementDialog({ open, onClose, inline, mode, title, children, labels, request, published, size = 'lg' }: ChangeElementDialogProps) {
  const readOnly = mode === 'published';
  return (
    <Modal open={open} onClose={onClose} inline={inline} size={size} title={title}
      secondaryAction={readOnly ? undefined : <Button variant="ghost" onClick={onClose}>{labels.cancel}</Button>}
      primaryAction={<Button onClick={onClose}>{readOnly ? labels.close : labels.save}</Button>}>
      <div className="nl-change-dialog">
        {readOnly && published && <Alert tone="info" title={published.title} description={published.description} />}
        {readOnly
          ? <ReadOnlyFields label={typeof title === 'string' ? title : undefined}>{children}</ReadOnlyFields>
          : <fieldset className="nl-change-dialog__fields">{children}</fieldset>}
        {!readOnly && <Textarea label={labels.reason} isRequired placeholder={labels.reasonPlaceholder} />}
        {mode === 'revise' && request}
        {mode === 'revise' && <Textarea label={labels.response} isRequired placeholder={labels.responsePlaceholder} />}
      </div>
    </Modal>
  );
}

/**
 * Published = read-only, not disabled (handoff §9). Inside, components render values only (ReadOnlyContext: no Add, Remove,
 * Edit, row actions or "Choose date"). Inputs and textareas get `readOnly`; comboboxes, checkboxes, radio groups and switches get
 * `aria-readonly="true"` (ARIA 1.2) and do not change. Everything stays focusable; screen readers say "read-only", not "dimmed".
 */
function ReadOnlyFields({ label, children }: { label?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input:not([type=checkbox]):not([type=radio]), textarea').forEach((el) => { el.readOnly = true; el.setAttribute('aria-readonly', 'true'); });
    root.querySelectorAll<HTMLElement>(READONLY_ROLES).forEach((el) => { el.setAttribute('aria-readonly', 'true'); el.removeAttribute('aria-disabled'); });
    // System-managed fields (Status, Duration, Prioritization) are disabled while editing; in a read-only form they read like the rest.
    root.querySelectorAll<HTMLElement>('[disabled]').forEach((el) => { el.removeAttribute('disabled'); if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) el.readOnly = true; el.setAttribute('aria-readonly', 'true'); el.closest('.nl-field--disabled')?.classList.remove('nl-field--disabled', 'nl-text-input--disabled', 'nl-select--disabled'); });
  });
  const isControl = (t: EventTarget) => t instanceof HTMLElement && !!t.closest(`${READONLY_ROLES}, label`);
  const block = (e: MouseEvent) => { if (isControl(e.target)) { e.preventDefault(); e.stopPropagation(); } };
  const blockKeys = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement;
    if (t.matches('input:not([type=checkbox]):not([type=radio]), textarea')) return;
    if (isControl(t) && ['Enter', ' ', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); }
  };
  return (
    <ReadOnlyContext.Provider value={true}>
      <div ref={ref} className="nl-change-dialog__readonly" role="group" aria-label={label} onClickCapture={block} onKeyDownCapture={blockKeys}>
        <div className="nl-change-dialog__fields">{children}</div>
      </div>
    </ReadOnlyContext.Provider>
  );
}
const READONLY_ROLES = '[role=combobox], input[type=checkbox], input[type=radio], [role=radiogroup], [role=switch]';
