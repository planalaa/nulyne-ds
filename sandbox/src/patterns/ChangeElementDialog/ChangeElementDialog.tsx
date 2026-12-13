import type { ReactNode } from 'react';
import { Alert } from '../../components/Alert';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { Textarea } from '../../components/Textarea';
import type { ChangeMode } from './ChangeElementDialog.variants';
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
  published?: { title: ReactNode; description: ReactNode };
  size?: 'md' | 'lg';
}

/** Read-only (published) content is one focusable group, so keyboard users can scroll it. Add, edit, revise or read a strategy element in a change package. The fields come from the element's configuration. */
export function ChangeElementDialog({ open, onClose, inline, mode, title, children, labels, request, published, size = 'lg' }: ChangeElementDialogProps) {
  const readOnly = mode === 'published';
  return (
    <Modal open={open} onClose={onClose} inline={inline} size={size} title={title}
      secondaryAction={readOnly ? undefined : <Button variant="ghost" onClick={onClose}>{labels.cancel}</Button>}
      primaryAction={<Button onClick={onClose}>{readOnly ? labels.close : labels.save}</Button>}>
      <div className="nl-change-dialog">
        {readOnly && published && <Alert tone="info" title={published.title} description={published.description} />}
        {readOnly
          ? <div className="nl-change-dialog__readonly" tabIndex={0} role="group" aria-label={typeof title === 'string' ? title : undefined}><fieldset className="nl-change-dialog__fields" disabled>{children}</fieldset></div>
          : <fieldset className="nl-change-dialog__fields">{children}</fieldset>}
        {!readOnly && <Textarea label={labels.reason} isRequired placeholder={labels.reasonPlaceholder} />}
        {mode === 'revise' && request}
        {mode === 'revise' && <Textarea label={labels.response} isRequired placeholder={labels.responsePlaceholder} />}
      </div>
    </Modal>
  );
}
