import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Modal';
export const sizes = ['sm', 'md', 'lg', 'xl'] as const;
export type ModalVariantProps = { size: (typeof sizes)[number] };
/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<ModalVariantProps>[] = sizes.map((size) => ({ name: figmaName({ size }), props: { size } }));
