import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'CardHeader';
export type CardHeaderVariantProps = { badgePosition: 'below' | 'end'; size: 'md' | 'lg' };
/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<CardHeaderVariantProps>[] = cross({ badgePosition: ['below', 'end'] as const, size: ['md', 'lg'] as const }).map((v) => ({ name: figmaName(v), props: v }));
