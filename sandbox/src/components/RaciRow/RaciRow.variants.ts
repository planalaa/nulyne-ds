import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'RaciRow';
export type RaciRowVariantProps = { variant: 'header' | 'row' | 'note' };
/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<RaciRowVariantProps>[] = (['header', 'row', 'note'] as const).map((variant) => ({ name: figmaName({ variant }), props: { variant } }));
