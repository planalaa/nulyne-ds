import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { Panel } from '../Panel';
import { SplitLayout } from './SplitLayout';
import { figmaVariants } from './SplitLayout.variants';

type G = Record<string, unknown>;
const split = (g: G, s: 'listDetail' | 'equal' | 'mainAside') => (
  <div style={{ inlineSize: 'var(--sandbox-content-width)' }}>
    <SplitLayout split={s} start={<Panel density="comfortable" title={sample(g, 'Start pane', 'الجزء الأول')} />} end={<Panel density="comfortable" title={sample(g, 'End pane', 'الجزء الثاني')} />} />
  </div>
);
const meta = preview.meta({ title: 'Patterns/Layout/SplitLayout', component: SplitLayout, args: { start: null, end: null }, render: (_a, { globals }) => split(globals, 'listDetail') });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => split(globals, p.split)} /> });
