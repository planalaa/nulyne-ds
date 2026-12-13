import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'SplitLayout';
export type SplitLayoutVariantProps = { split: 'listDetail' | 'equal' | 'mainAside' };
/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<SplitLayoutVariantProps>[] = (['listDetail', 'equal', 'mainAside'] as const).map((split) => ({ name: figmaName({ split }), props: { split } }));
