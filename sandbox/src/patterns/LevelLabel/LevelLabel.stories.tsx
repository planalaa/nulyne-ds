import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { LevelLabel } from './LevelLabel';

const meta = preview.meta({ title: 'Patterns/Data blocks/LevelLabel', component: LevelLabel, args: { label: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-level-label-width)' }}><LevelLabel label={sample(globals, 'Goals', 'الأهداف')} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
