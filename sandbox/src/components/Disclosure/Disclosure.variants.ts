import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Disclosure';
export const tones = ['accent', 'neutral', 'section'] as const;
export type DisclosureVariantProps = { tone: (typeof tones)[number]; isExpanded: boolean };
/** All 6 Figma variants without dir (12 / 2). */
export const figmaVariants: FigmaVariant<DisclosureVariantProps>[] = cross({ tone: tones, isExpanded: [false, true] }).map((v) => ({ name: figmaName({ tone: v.tone, isExpanded: String(v.isExpanded) }), props: v }));
