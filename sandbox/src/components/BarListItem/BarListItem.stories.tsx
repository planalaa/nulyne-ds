import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { BarListItem } from './BarListItem';
import { figmaVariants } from './BarListItem.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ label: sample(g, 'Digital Innovation', 'الابتكار الرقمي'), value: '14.8M' });
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
const meta = preview.meta({ title: 'Components/Activity & RACI/BarListItem', component: BarListItem, args: { tone: 'neutral', size: 'md', progress: 75 }, render: (args, { globals }) => <div style={width}><BarListItem {...args} {...copy(globals)} /></div> });
export const Default = meta.story({});
/** All 8 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><BarListItem {...p} progress={75} {...copy(globals)} /></div>} /> });
export const WithPlanAndMeta = meta.story({ render: (_a, { globals }) => <div style={width}><BarListItem tone="error" progress={55} plan={68} caption={sample(globals, 'Plan 68% · 2 projects', 'الخطة 68% ، مشروعان')} delta="-13%" {...copy(globals)} /></div> });
