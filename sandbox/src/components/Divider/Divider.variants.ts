import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Divider';
export const orientations = ['horizontal', 'vertical'] as const;
export type DividerVariantProps = { orientation: (typeof orientations)[number] };
/** Both Figma variants (no dir). */
export const figmaVariants: FigmaVariant<DividerVariantProps>[] = orientations.map((orientation) => ({ name: figmaName({ orientation }), props: { orientation } }));
