import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { StructureTree } from './StructureTree';
import { StructureTreeSample } from './StructureTree.preview';
import { figmaVariants } from './StructureTree.variants';

const box = { inlineSize: 'var(--sandbox-library-card-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Planning and libraries/StructureTree', component: StructureTree, args: { title: '', treeLabel: '', nodes: [], empty: { title: '' } }, render: (_a, { globals }) => <div style={box}><StructureTreeSample content={'filled'} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><StructureTreeSample content={p.content} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
