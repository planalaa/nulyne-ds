import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { Tab } from '../Tab';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Tabs } from './Tabs';
import { figmaVariants } from './Tabs.variants';

type G = Record<string, unknown>;
const labels = (g: G) => [sample(g, 'Overview', 'نظرة عامة'), sample(g, 'Pillars', 'المحاور'), sample(g, 'Gaps', 'الفجوات'), sample(g, 'Participants', 'المشاركون'), sample(g, 'Results', 'النتائج'), sample(g, 'History', 'السجل'), sample(g, 'Files', 'الملفات'), sample(g, 'Settings', 'الإعدادات')];

function Live({ g, count = 4, variant = 'segmented' as const }: { g: G; count?: number; variant?: 'segmented' | 'underline' }) {
  const [value, setValue] = useState('t0');
  return (
    <Tabs value={value} onChange={setValue} variant={variant} aria-label={sample(g, 'Assessment', 'التقييم')}>
      {labels(g).slice(0, count).map((l, i) => (
        <Tab key={i} value={`t${i}`} label={l} />
      ))}
    </Tabs>
  );
}
const meta = preview.meta({ title: 'Components/Tabs/Tabs', component: Tabs, args: { value: 't0' }, render: (_a, { globals }) => <Live g={globals} /> });
/** Roving tabindex: ← → move and select (reversed in RTL), Home / End. */
export const Default = meta.story({});
/** All 14 Figma variants (without dir): count × variant. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <Live g={globals} count={p.count} variant={p.variant} />} /> });
