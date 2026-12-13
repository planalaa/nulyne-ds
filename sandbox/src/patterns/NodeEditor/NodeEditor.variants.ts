import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'NodeEditor';
export type NodeEditorVariantProps = { content: 'filled' | 'empty' };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<NodeEditorVariantProps>[] = (['filled', 'empty'] as const).map((content) => ({ name: figmaName({ content }), props: { content } }));
