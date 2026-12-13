import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'StatRow';
export type StatRowVariantProps = { count: 3 | 4 | 5 | 6 };
/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<StatRowVariantProps>[] = ([3, 4, 5, 6] as const).map((count) => ({ name: figmaName({ count }), props: { count } }));
