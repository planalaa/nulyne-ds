import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'CardText';
export const types = ['description', 'subtitle'] as const;
export type CardTextVariantProps = { type: (typeof types)[number] };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<CardTextVariantProps>[] = types.map((type) => ({ name: figmaName({ type }), props: { type } }));
