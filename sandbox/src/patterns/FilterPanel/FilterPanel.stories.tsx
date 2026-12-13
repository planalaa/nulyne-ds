import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { FilterPanel } from './FilterPanel';
import { FilterPanelSample } from './FilterPanel.preview';
import { figmaVariants } from './FilterPanel.variants';

const box = { inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Activity and analysis/FilterPanel', component: FilterPanel, args: { label: '', search: { label: '' }, toggleLabels: { show: '', hide: '' }, groups: null, showingLabel: '' }, render: (_a, { globals }) => <div style={box}><FilterPanelSample isExpanded={true} live t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><FilterPanelSample isExpanded={p.isExpanded} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
