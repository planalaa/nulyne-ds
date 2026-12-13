import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { LaneHeader } from './LaneHeader';
import { LaneHeaderSample } from './LaneHeader.preview';

const meta = preview.meta({ title: 'Patterns/Planning and libraries/LaneHeader', component: LaneHeader, args: { title: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' }}><LaneHeaderSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
