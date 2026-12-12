import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { TextInput } from '../TextInput';
import { Textarea } from '../Textarea';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Modal } from './Modal';
import { figmaVariants } from './Modal.variants';

type G = Record<string, unknown>;
const body = (g: G) => (
  <>
    <TextInput label={sample(g, 'Name', 'الاسم')} placeholder={sample(g, 'Enter name', 'أدخل الاسم')} />
    <Textarea label={sample(g, 'Description', 'الوصف')} />
  </>
);

function Live({ g }: { g: G }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{sample(g, 'Add Dimension', 'إضافة بُعد')}</Button>
      <Modal open={open} onClose={() => setOpen(false)} title={sample(g, 'Add Dimension', 'إضافة بُعد')} secondaryAction={<Button variant="ghost" onClick={() => setOpen(false)}>{sample(g, 'Cancel', 'إلغاء')}</Button>} primaryAction={<Button onClick={() => setOpen(false)}>{sample(g, 'Save', 'حفظ')}</Button>}>
        {body(g)}
      </Modal>
    </>
  );
}

const meta = preview.meta({ title: 'Components/Modal/Modal', component: Modal, args: { open: true, onClose: () => {} }, render: (_a, { globals }) => <Live g={globals} /> });
/** A trigger that opens the Modal: focus moves to the first field, is trapped, and returns to the trigger. */
export const Default = meta.story({});
/** All 4 Figma sizes (without dir), shown in place. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => (
    <VariantMatrix variants={figmaVariants} render={(p) => <Modal {...p} inline open onClose={() => {}} title={sample(globals, 'Add Dimension', 'إضافة بُعد')} secondaryAction={<Button variant="ghost">{sample(globals, 'Cancel', 'إلغاء')}</Button>} primaryAction={<Button>{sample(globals, 'Save', 'حفظ')}</Button>}>{body(globals)}</Modal>} />
  ),
});
