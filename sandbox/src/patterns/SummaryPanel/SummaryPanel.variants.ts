import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'SummaryPanel';
export type SummaryPanelVariantProps = { visual: 'segmented' | 'status' | 'progress' };
/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<SummaryPanelVariantProps>[] = (['segmented', 'status', 'progress'] as const).map((visual) => ({ name: figmaName({ visual }), props: { visual } }));
