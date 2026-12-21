import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ConfirmDialog } from './ConfirmDialog';
import { figmaVariants } from './ConfirmDialog.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ title: sample(g, 'Delete User', 'حذف المستخدم'), message: sample(g, 'Are you sure you want to delete this user? This can’t be undone.', 'هل أنت متأكد من حذف هذا المستخدم؟ لا يمكن التراجع عن ذلك.'), cancelLabel: sample(g, 'Cancel', 'إلغاء'), confirmLabel: sample(g, 'Delete User', 'حذف المستخدم') });

/** Our own sample copy for a non-destructive dialog (Arabic ours, flag for the content owner). */
const saveCopy = (g: G) => ({ title: sample(g, 'Save Progress', 'حفظ التقدم'), message: sample(g, 'Your answers are saved. You can continue later.', 'تم حفظ إجاباتك. يمكنك المتابعة لاحقاً.'), cancelLabel: sample(g, 'Cancel', 'إلغاء'), confirmLabel: sample(g, 'Continue', 'متابعة') });

function Live({ g, tone = 'error' }: { g: G; tone?: 'error' | 'warning' }) {
  const [open, setOpen] = useState(false);
  const c = tone === 'error' ? copy(g) : saveCopy(g);
  return (
    <>
      <Button variant={tone === 'error' ? 'error' : 'primary'} onClick={() => setOpen(true)}>{c.confirmLabel}</Button>
      <ConfirmDialog open={open} tone={tone} {...c} onCancel={() => setOpen(false)} onConfirm={() => setOpen(false)} />
    </>
  );
}

const meta = preview.meta({ title: 'Components/Modal/ConfirmDialog', component: ConfirmDialog, args: { open: true, confirmLabel: 'OK', cancelLabel: 'Cancel', onConfirm: () => {}, onCancel: () => {} }, render: (_a, { globals }) => <Live g={globals} /> });
/** Error tone: focus starts on Cancel; Esc cancels; the backdrop doesn't close it. */
export const Default = meta.story({});
/** Warning tone (not destructive): focus starts on the confirm button, as neutral and success (F211, 21 Dec). */
export const NonDestructiveFocus = meta.story({ render: (_a, { globals }) => <Live g={globals} tone="warning" /> });
/** All 4 Figma tones (without dir), shown in place. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ConfirmDialog {...p} inline open {...copy(globals)} onCancel={() => {}} onConfirm={() => {}} />} /> });
