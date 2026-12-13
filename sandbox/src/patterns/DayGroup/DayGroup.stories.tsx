import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { DayGroup } from './DayGroup';
import { DayGroupSample } from './DayGroup.preview';

const meta = preview.meta({ title: 'Patterns/Activity and analysis/DayGroup', component: DayGroup, args: { date: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' }}><DayGroupSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
