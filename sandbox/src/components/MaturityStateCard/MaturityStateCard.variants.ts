import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'MaturityStateCard';
export type MaturityStateCardVariantProps = { side: 'current' | 'target' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<MaturityStateCardVariantProps>[] = (['current', 'target'] as const).map((side) => ({ name: figmaName({ side }), props: { side } }));
