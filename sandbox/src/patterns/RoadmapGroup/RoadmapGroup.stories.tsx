import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { RoadmapGroup } from './RoadmapGroup';

const meta = preview.meta({ title: 'Patterns/Data blocks/RoadmapGroup', component: RoadmapGroup, args: { label: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)' }}><RoadmapGroup label={sample(globals, 'Strategic Goals', 'الأهداف الاستراتيجية')} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
