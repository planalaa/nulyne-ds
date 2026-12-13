import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'RadarChart';
export type RadarChartVariantProps = { axes: 5 | 8 };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<RadarChartVariantProps>[] = ([5, 8] as const).map((axes) => ({ name: figmaName({ axes }), props: { axes } }));
