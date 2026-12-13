import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { SummaryPanel } from './SummaryPanel';
import { SummaryPanelSample } from './SummaryPanel.preview';
import { figmaVariants } from './SummaryPanel.variants';

const box = { inlineSize: 'var(--sandbox-library-card-width)' };
const meta = preview.meta({ title: 'Patterns/Containers/SummaryPanel', component: SummaryPanel, args: { title: '', value: '' }, render: (_a, { globals }) => <div style={box}><SummaryPanelSample visual="segmented" t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><SummaryPanelSample visual={p.visual} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
