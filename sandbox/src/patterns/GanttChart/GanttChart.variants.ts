import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'GanttChart';
export type GanttChartVariantProps = { layout: 'editions' | 'roadmap' };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<GanttChartVariantProps>[] = (['editions', 'roadmap'] as const).map((layout) => ({ name: figmaName({ layout }), props: { layout } }));
