import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'ScalePreview';
export type ScalePreviewVariantProps = { type: 'score' | 'level' };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<ScalePreviewVariantProps>[] = (['score', 'level'] as const).map((type) => ({ name: figmaName({ type }), props: { type } }));
