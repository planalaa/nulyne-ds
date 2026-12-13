import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { Button } from '../../components/Button';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { ModalForm } from './ModalForm';
import { modalFormConfig } from './ModalForm.config';
import { ModalFormSample } from './ModalForm.preview';
import { figmaVariants } from './ModalForm.variants';

type G = Record<string, unknown>;
function Live({ g }: { g: G }) {
  const [open, setOpen] = useState(false);
  const t = (en: string, ar: string) => sample(g, en, ar);
  const c = modalFormConfig('createList', t);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{t('Create New List', 'إنشاء قائمة جديدة')}</Button>
      <ModalForm open={open} onClose={() => setOpen(false)} size={c.size} title={c.title} secondaryAction={<Button variant="ghost" onClick={() => setOpen(false)}>{t('Cancel', 'إلغاء')}</Button>} primaryAction={<Button onClick={() => setOpen(false)}>{c.submit}</Button>}>{c.body}</ModalForm>
    </>
  );
}
const box = { inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Forms and dialogs/ModalForm', component: ModalForm, args: { open: true, onClose: () => {}, title: '', children: null }, render: (_a, { globals }) => <Live g={globals} /> });
/** A trigger that opens the form: focus moves in, is trapped, Esc closes, focus returns. */
export const Default = meta.story({});
/** All 17 Figma forms (without dir), in place. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><ModalFormSample form={p.form} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
