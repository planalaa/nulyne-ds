import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { GoalCell } from './GoalCell';

const meta = preview.meta({ title: 'Patterns/Data blocks/GoalCell', component: GoalCell, args: { children: '' }, render: (_a, { globals }) => <ul style={{ margin: 0, padding: 0, inlineSize: 'var(--sandbox-goal-width)', backgroundColor: 'var(--nl-bg-surface)' }}><GoalCell>{sample(globals, 'Establish secure and trusted data foundations', 'إرساء أسس بيانات آمنة وموثوقة')}</GoalCell></ul> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
