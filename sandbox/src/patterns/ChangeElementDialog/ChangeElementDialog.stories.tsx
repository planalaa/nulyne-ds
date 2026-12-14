import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { Button } from '../../components/Button';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { ChangeElementDialog } from './ChangeElementDialog';
import { ChangeElementDialogSample } from './ChangeElementDialog.preview';
import { figmaVariants } from './ChangeElementDialog.variants';

type G = Record<string, unknown>;
function Live({ g }: { g: G }) {
  const [open, setOpen] = useState(false);
  const t = (en: string, ar: string) => sample(g, en, ar);
  return <><Button onClick={() => setOpen(true)}>{t('Add goal', 'إضافة هدف')}</Button><ChangeElementDialogSample p={{ element: 'goal', mode: 'add', form: 'default' }} t={t} open={open} inline={false} onClose={() => setOpen(false)} /></>;
}
const box = { inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' };
const meta = preview.meta({
  parameters: { docs: { description: { component: 'Date fields: TextInput pattern with a "Choose date" button (focuses the field). **Calendar popover: not built.**' } } }, title: 'Patterns/Forms and dialogs/ChangeElementDialog', component: ChangeElementDialog, args: { open: true, onClose: () => {}, mode: 'add', title: '', children: null, labels: { reason: '', reasonPlaceholder: '', cancel: '', save: '', close: '' } }, render: (_a, { globals }) => <Live g={globals} /> });
/** A trigger that opens the dialog (focus moves in, is trapped, Esc closes, focus returns). */
export const Default = meta.story({});
/** All 34 Figma variants (without dir), in place. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><ChangeElementDialogSample p={p} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
