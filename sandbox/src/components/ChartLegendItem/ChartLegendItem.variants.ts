import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ChartLegendItem';
export type ChartLegendItemVariantProps = { series: 1 | 2 | 3 | 4 | 5 | 6 };
/** All 6 Figma variants without dir (12 / 2). */
export const figmaVariants: FigmaVariant<ChartLegendItemVariantProps>[] = ([1, 2, 3, 4, 5, 6] as const).map((series) => ({ name: figmaName({ series }), props: { series } }));
