import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { FilterGroup } from './FilterGroup';
import { FilterGroupSample } from './FilterGroup.preview';

const meta = preview.meta({ title: 'Patterns/Activity and analysis/FilterGroup', component: FilterGroup, args: { title: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-list-card-width)', maxInlineSize: '100%' }}><FilterGroupSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
