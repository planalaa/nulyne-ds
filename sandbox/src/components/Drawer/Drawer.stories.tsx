import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { Textarea } from '../Textarea';
import { sample } from '../shared/story';
import { Drawer } from './Drawer';

type G = Record<string, unknown>;
function Live({ g, inline }: { g: G; inline?: boolean }) {
  const [open, setOpen] = useState(Boolean(inline));
  return (
    <>
      {!inline && <Button onClick={() => setOpen(true)}>{sample(g, 'Edit Recommendation', 'تعديل التوصية')}</Button>}
      <Drawer
        open={open}
        inline={inline}
        onClose={() => setOpen(false)}
        title={sample(g, 'Edit Recommendation', 'تعديل التوصية')}
        secondaryAction={<Button variant="neutral" onClick={() => setOpen(false)}>{sample(g, 'Cancel', 'إلغاء')}</Button>}
        primaryAction={<Button onClick={() => setOpen(false)}>{sample(g, 'Save', 'حفظ')}</Button>}
      >
        <Textarea label={sample(g, 'Recommendation', 'التوصية')} />
      </Drawer>
    </>
  );
}
const meta = preview.meta({ title: 'Components/Modal/Drawer', component: Drawer, args: { open: true, onClose: () => {} }, render: (_a, { globals }) => <Live g={globals} /> });
/** Opens from the inline end (left in RTL); backdrop, Esc and ✕ close it. */
export const Default = meta.story({});
/** Figma has one variant (dir), shown in place. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <Live g={globals} inline /> });
