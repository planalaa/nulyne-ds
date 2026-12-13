import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { Composer } from './Composer';
import { ComposerSample } from './Composer.preview';

const meta = preview.meta({ title: 'Patterns/Forms and dialogs/Composer', component: Composer, args: { label: '', submitLabel: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' }}><ComposerSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
