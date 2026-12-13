import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'AnalysisDetail';
export type AnalysisDetailVariantProps = { mode: 'edit' | 'readOnly' };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<AnalysisDetailVariantProps>[] = (['edit', 'readOnly'] as const).map((mode) => ({ name: figmaName({ mode }), props: { mode } }));
