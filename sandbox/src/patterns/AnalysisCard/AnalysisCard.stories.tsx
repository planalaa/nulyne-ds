import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { AnalysisCard } from './AnalysisCard';
import { AnalysisCardSample } from './AnalysisCard.preview';

const meta = preview.meta({ title: 'Patterns/Activity and analysis/AnalysisCard', component: AnalysisCard, args: { title: '', summary: '', gaps: { heading: '', list: null }, recommendations: { heading: '', list: null } }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' }}><AnalysisCardSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
