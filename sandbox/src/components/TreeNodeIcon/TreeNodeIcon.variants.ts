import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'TreeNodeIcon';
export const types = ['pillar', 'dimension', 'subDimension', 'question'] as const;
export type TreeNodeIconVariantProps = { type: (typeof types)[number] };
/** All 4 Figma variants (no dir). */
export const figmaVariants: FigmaVariant<TreeNodeIconVariantProps>[] = types.map((type) => ({ name: figmaName({ type }), props: { type } }));
