import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'RoadmapChart';
export type RoadmapChartVariantProps = { scale: 'year' | 'quarter' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<RoadmapChartVariantProps>[] = (['year', 'quarter'] as const).map((scale) => ({ name: figmaName({ scale }), props: { scale } }));
