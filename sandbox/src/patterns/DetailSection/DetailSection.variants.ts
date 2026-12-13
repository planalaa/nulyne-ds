import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'DetailSection';
export type DetailSectionVariantProps = { columns: 1 | 2 | 3 };
/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<DetailSectionVariantProps>[] = ([1, 2, 3] as const).map((columns) => ({ name: figmaName({ columns }), props: { columns } }));
