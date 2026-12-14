import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { StatusLegendItem } from './StatusLegendItem';
import { figmaVariants } from './StatusLegendItem.variants';

type G = Record<string, unknown>;
const item = (g: G, p: (typeof figmaVariants)[number]['props']) => (
  <ul style={{ margin: 0, padding: 0, inlineSize: 'var(--sandbox-legend-width)' }}>
    <StatusLegendItem {...p} label={sample(g, 'On track', 'على المسار')} value={sample(g, '6', '6')} percent="15%" />
  </ul>
);
const meta = preview.meta({ title: 'Components/Data display/StatusLegendItem', component: StatusLegendItem, args: { label: '' }, render: (_a, { globals }) => item(globals, { tone: 'success', layout: 'inline' }) });
export const Default = meta.story({});
export const Stacked = meta.story({ render: (_a, { globals }) => item(globals, { tone: 'success', layout: 'stacked' }) });
/** All 28 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => item(globals, p)} /> });
