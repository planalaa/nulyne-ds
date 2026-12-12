import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'CardDivider';
export const variants = ['solid', 'dashed'] as const;
export type CardDividerVariantProps = { variant: (typeof variants)[number] };
/** Both Figma variants (no dir). */
export const figmaVariants: FigmaVariant<CardDividerVariantProps>[] = variants.map((variant) => ({ name: figmaName({ variant }), props: { variant } }));
