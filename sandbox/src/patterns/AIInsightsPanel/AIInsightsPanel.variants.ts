import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'AIInsightsPanel';
export type AIInsightsPanelVariantProps = { layout: 'vertical' | 'horizontal' };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<AIInsightsPanelVariantProps>[] = (['vertical', 'horizontal'] as const).map((layout) => ({ name: figmaName({ layout }), props: { layout } }));
