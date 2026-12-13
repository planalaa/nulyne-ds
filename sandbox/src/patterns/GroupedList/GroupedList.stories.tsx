import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { GroupedList } from './GroupedList';
import { GroupedListSample } from './GroupedList.preview';

const meta = preview.meta({ title: 'Patterns/Containers/GroupedList', component: GroupedList, args: { children: null }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-kpi-card-width)' }}><GroupedListSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
