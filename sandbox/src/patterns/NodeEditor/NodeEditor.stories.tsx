import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { NodeEditor } from './NodeEditor';
import { NodeEditorSample } from './NodeEditor.preview';
import { figmaVariants } from './NodeEditor.variants';

const box = { inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Planning and libraries/NodeEditor', component: NodeEditor, args: { title: '', fields: null }, render: (_a, { globals }) => <div style={box}><NodeEditorSample content={'filled'} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><NodeEditorSample content={p.content} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
