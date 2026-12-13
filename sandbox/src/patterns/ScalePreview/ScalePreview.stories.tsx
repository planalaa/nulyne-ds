import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { ScalePreview } from './ScalePreview';
import { ScalePreviewSample } from './ScalePreview.preview';
import { figmaVariants } from './ScalePreview.variants';

const box = { inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Planning and libraries/ScalePreview', component: ScalePreview, args: { title: '' }, render: (_a, { globals }) => <div style={box}><ScalePreviewSample type={'score'} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><ScalePreviewSample type={p.type} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
