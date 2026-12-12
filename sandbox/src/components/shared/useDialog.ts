import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Dialog behaviour from the handoff (§5 Modal · ConfirmDialog · Drawer): on open, focus moves into the dialog
 * (the `initialFocus` element, else the first field, else the first focusable); Tab is trapped inside; Esc calls
 * `onClose` (when given); on close, focus returns to the element that had it before.
 */
export function useDialog(open: boolean, ref: RefObject<HTMLElement | null>, onClose?: () => void, initialFocus?: RefObject<HTMLElement | null>) {
  const trigger = useRef<HTMLElement | null>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    trigger.current = document.activeElement as HTMLElement | null;
    const box = ref.current;
    if (!box) return;
    const items = () => [...box.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => !el.closest('[hidden]'));
    const first = initialFocus?.current ?? box.querySelector<HTMLElement>('input:not([disabled]), textarea:not([disabled]), select:not([disabled])') ?? items()[0] ?? box;
    first.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && close.current) {
        e.stopPropagation();
        close.current();
      } else if (e.key === 'Tab') {
        const list = items();
        if (!list.length) return e.preventDefault();
        const i = list.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && (i <= 0)) {
          e.preventDefault();
          list[list.length - 1].focus();
        } else if (!e.shiftKey && i === list.length - 1) {
          e.preventDefault();
          list[0].focus();
        }
      }
    };
    box.addEventListener('keydown', onKey);
    return () => {
      box.removeEventListener('keydown', onKey);
      trigger.current?.focus();
    };
  }, [open, ref, initialFocus]);
}
