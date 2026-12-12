import { useRef, useState } from 'react';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Menu } from './Menu';
import { figmaVariants } from './Menu.variants';

type G = Record<string, unknown>;
const items = (g: G) =>
  [
    ['lead', 'Leadership & Vision', 'القيادة والرؤية'],
    ['strat', 'Strategy & Planning', 'الاستراتيجية والتخطيط'],
    ['proc', 'Process & Operations', 'العمليات والإجراءات'],
    ['people', 'People & Culture', 'الأفراد والثقافة'],
    ['tech', 'Technology & Innovation', 'التقنية والابتكار'],
  ].map(([value, en, ar]) => ({ value, label: sample(g, en, ar), hasLeadingIcon: false }));

function Live({ g }: { g: G }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('lead');
  const btn = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <Button ref={btn} variant="neutral" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {sample(g, 'Pillar', 'المحور')}
      </Button>
      {open && (
        <div style={{ position: 'absolute', insetBlockStart: 'calc(100% + var(--nl-space-2xs))', insetInlineStart: 0, zIndex: 10 }}>
          <Menu aria-label={sample(g, 'Pillar', 'المحور')} items={items(g)} value={value} onSelect={(v) => setValue(v as string)} onClose={close} />
        </div>
      )}
    </div>
  );
}
const meta = preview.meta({ title: 'Components/Select/Menu', component: Menu, args: { items: [] }, render: (_a, { globals }) => <Live g={globals} /> });
/** Opens on click; focus goes to the selected item; ↑ ↓ Home End, Enter, Esc, type-ahead. */
export const Default = meta.story({});
/** Both Figma variants (without dir), with title, search and actions. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => (
    <VariantMatrix
      variants={figmaVariants}
      render={(p) => <Menu {...p} aria-label="Preview" title={sample(globals, 'Select pillar', 'اختر المحور')} searchable searchPlaceholder={sample(globals, 'Search...', 'بحث...')} selectAllLabel={sample(globals, 'Select all', 'تحديد الكل')} clearLabel={sample(globals, 'Clear', 'مسح')} items={items(globals)} value={p.selection === 'multi' ? ['lead', 'proc'] : 'lead'} />}
    />
  ),
});
