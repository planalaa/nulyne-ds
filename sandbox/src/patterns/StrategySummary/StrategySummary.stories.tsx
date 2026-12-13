import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { StrategySummary } from './StrategySummary';
import { StrategySummarySample } from './StrategySummary.preview';

const meta = preview.meta({ title: 'Patterns/Data blocks/StrategySummary', component: StrategySummary, args: { title: '', visionLabel: '', vision: '', current: { label: '', value: '' }, future: { label: '', value: '' }, pillars: { label: '', count: '', chips: null } }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' }}><StrategySummarySample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
