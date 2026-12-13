import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { ResultSummary } from './ResultSummary';
import { ResultSummarySample } from './ResultSummary.preview';

const meta = preview.meta({ title: 'Patterns/Data blocks/ResultSummary', component: ResultSummary, args: { title: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' }}><ResultSummarySample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
