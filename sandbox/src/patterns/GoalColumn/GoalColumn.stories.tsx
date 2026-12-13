import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { GoalColumn } from './GoalColumn';
import { GoalColumnSample } from './GoalColumn.preview';

const meta = preview.meta({ title: 'Patterns/Data blocks/GoalColumn', component: GoalColumn, args: { children: null }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-goal-column-width)', maxInlineSize: '100%' }}><GoalColumnSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
