import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ConfirmDialog } from './ConfirmDialog';
import { figmaVariants } from './ConfirmDialog.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ title: sample(g, 'Delete User', 'حذف المستخدم'), message: sample(g, 'Are you sure you want to delete this user? This can’t be undone.', 'هل أنت متأكد من حذف هذا المستخدم؟ لا يمكن التراجع عن ذلك.'), cancelLabel: sample(g, 'Cancel', 'إلغاء'), confirmLabel: sample(g, 'Delete User', 'حذف المستخدم') });

function Live({ g }: { g: G }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="error" onClick={() => setOpen(true)}>{copy(g).confirmLabel}</Button>
      <ConfirmDialog open={open} tone="error" {...copy(g)} onCancel={() => setOpen(false)} onConfirm={() => setOpen(false)} />
    </>
  );
}

const meta = preview.meta({ title: 'Components/Modal/ConfirmDialog', component: ConfirmDialog, args: { open: true, confirmLabel: 'OK', cancelLabel: 'Cancel', onConfirm: () => {}, onCancel: () => {} }, render: (_a, { globals }) => <Live g={globals} /> });
/** Error tone: focus starts on Cancel; Esc cancels; the backdrop doesn't close it. */
export const Default = meta.story({});
/** All 4 Figma tones (without dir), shown in place. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ConfirmDialog {...p} inline open {...copy(globals)} onCancel={() => {}} onConfirm={() => {}} />} /> });
