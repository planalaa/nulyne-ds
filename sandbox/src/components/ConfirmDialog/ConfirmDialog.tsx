import { Check, CircleAlert, Save, UserX, type LucideIcon } from 'lucide-react';
import { useId, useRef, type ReactNode } from 'react';
import { Button } from '../Button';
import { FeaturedIcon } from '../FeaturedIcon';
import { cx } from '../shared/cx';
import { useDialog } from '../shared/useDialog';
import type { ConfirmDialogVariantProps } from './ConfirmDialog.variants';
import '../shared/Overlay.css';
import './ConfirmDialog.css';

/** Default icon and FeaturedIcon tone per tone, as the Figma variants (Insights reference icons; Alaa 21 Dec, F209). Choose `icon` per use. */
const ICON: Record<ConfirmDialogVariantProps['tone'], LucideIcon> = { success: Check, warning: Save, neutral: CircleAlert, error: UserX };
const FEATURED = { success: 'success', warning: 'warning', neutral: 'warning', error: 'error' } as const;

export interface ConfirmDialogProps {
  open: boolean;
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `message` / `messageAr`. */
  message?: ReactNode;
  /** Figma `tone`: icon colour and confirm button (error → Button error). */
  tone?: ConfirmDialogVariantProps['tone'];
  /** The FeaturedIcon's icon, chosen per use. Defaults per tone as Figma: neutral circle-alert (warning-coloured), success check, warning save, error user-x. */
  icon?: LucideIcon;
  confirmLabel: ReactNode;
  cancelLabel: ReactNode;
  onConfirm: () => void;
  /** Cancel and Esc call it. The backdrop does not close a ConfirmDialog (handoff). */
  onCancel: () => void;
  /** Preview only: render in place, without the fixed backdrop. */
  inline?: boolean;
}

/** role="alertdialog". Focus starts on Cancel for error / warning (destructive), else on the confirm button. */
export function ConfirmDialog({ open, title, message, tone = 'neutral', icon, confirmLabel, cancelLabel, onConfirm, onCancel, inline = false }: ConfirmDialogProps) {
  const ref = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const messageId = useId();
  const destructive = tone === 'error' || tone === 'warning';
  useDialog(open && !inline, ref, onCancel, destructive ? cancelRef : confirmRef);
  if (!open) return null;
  const dialog = (
    <div ref={ref} role="alertdialog" aria-modal={inline ? undefined : true} aria-labelledby={titleId} aria-describedby={messageId} tabIndex={-1} className={cx('nl-confirm-dialog', `nl-confirm-dialog--${tone}`)}>
      <FeaturedIcon tone={FEATURED[tone]} icon={icon ?? ICON[tone]} />
      <h2 id={titleId} className="nl-confirm-dialog__title">
        {title}
      </h2>
      <p id={messageId} className="nl-confirm-dialog__message">
        {message}
      </p>
      <div className="nl-confirm-dialog__actions">
        <Button ref={cancelRef} variant="neutral" size="md" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button ref={confirmRef} variant={tone === 'error' ? 'error' : 'primary'} size="md" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </div>
  );
  return inline ? (
    dialog
  ) : (
    // The backdrop doesn't close a ConfirmDialog; preventDefault keeps focus inside it (keyboard test 12 Dec).
    <div className="nl-overlay" onMouseDown={(e) => e.target === e.currentTarget && e.preventDefault()}>
      {dialog}
    </div>
  );
}
