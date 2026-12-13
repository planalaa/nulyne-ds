import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { TimelineItem } from './TimelineItem';
import { TimelineItemSample } from './TimelineItem.preview';

const meta = preview.meta({ title: 'Patterns/Activity and analysis/TimelineItem', component: TimelineItem, args: { time: '', title: '', actor: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' }}><TimelineItemSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
