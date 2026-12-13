import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { ToggleSection } from './ToggleSection';
import { ToggleSectionSample } from './ToggleSection.preview';
import { figmaVariants } from './ToggleSection.variants';

const box = { inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Forms and dialogs/ToggleSection', component: ToggleSection, args: { title: '' }, render: (_a, { globals }) => <div style={box}><ToggleSectionSample p={figmaVariants[0].props} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><ToggleSectionSample p={p} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
