import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ProgressSummary';
export const layouts = ['question', 'summary'] as const;
export type ProgressSummaryVariantProps = { layout: (typeof layouts)[number] };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<ProgressSummaryVariantProps>[] = layouts.map((layout) => ({ name: figmaName({ layout }), props: { layout } }));
