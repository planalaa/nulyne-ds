import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'FilterBar';
export type FilterBarVariantProps = { layout: 'inline' | 'labelled' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<FilterBarVariantProps>[] = (['inline', 'labelled'] as const).map((layout) => ({ name: figmaName({ layout }), props: { layout } }));
