import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { FormPage } from './FormPage';
import { FormPageSample } from './FormPage.preview';

const meta = preview.meta({ title: 'Patterns/Forms and dialogs/FormPage', component: FormPage, args: { header: null, children: null }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' }}><FormPageSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
