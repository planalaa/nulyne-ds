import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { AIInsightsPanel } from './AIInsightsPanel';
import { AIInsightsPanelSample } from './AIInsightsPanel.preview';
import { figmaVariants } from './AIInsightsPanel.variants';

const box = { inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Activity and analysis/AIInsightsPanel', component: AIInsightsPanel, args: { title: '' }, render: (_a, { globals }) => <div style={box}><AIInsightsPanelSample layout={'vertical'} live t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><AIInsightsPanelSample layout={p.layout} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
