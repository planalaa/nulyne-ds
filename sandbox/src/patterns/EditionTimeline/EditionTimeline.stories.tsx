import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { EditionTimeline } from './EditionTimeline';
import { EditionTimelineSample } from './EditionTimeline.preview';

const meta = preview.meta({ title: 'Patterns/Activity and analysis/EditionTimeline', component: EditionTimeline, args: { label: '', jumpLabel: '', year: '', jumps: [], legend: [], children: null }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' }}><EditionTimelineSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
