import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'CardGrid';
export type CardGridVariantProps = { columns: 2 | 3 };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<CardGridVariantProps>[] = ([2, 3] as const).map((columns) => ({ name: figmaName({ columns }), props: { columns } }));
