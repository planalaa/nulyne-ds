import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { FormSection } from './FormSection';
import { FormSectionSample } from './FormSection.preview';
import { figmaVariants } from './FormSection.variants';

const box = { inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' };
const meta = preview.meta({
  parameters: { docs: { description: { component: 'Date fields: TextInput pattern with a "Choose date" button (focuses the field). **Calendar popover: not built.**' } } }, title: 'Patterns/Forms and dialogs/FormSection', component: FormSection, args: { title: '', children: null }, render: (_a, { globals }) => <div style={box}><FormSectionSample columns={1} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><FormSectionSample columns={p.columns} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
