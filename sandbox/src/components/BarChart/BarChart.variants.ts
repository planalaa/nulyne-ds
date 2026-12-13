import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'BarChart';
export type BarChartVariantProps = { palette: 'series' | 'status' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<BarChartVariantProps>[] = (['series', 'status'] as const).map((palette) => ({ name: figmaName({ palette }), props: { palette } }));
