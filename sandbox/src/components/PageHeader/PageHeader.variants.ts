import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'PageHeader';
export const types = ['default', 'detail'] as const;
export type PageHeaderVariantProps = { type: (typeof types)[number] };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<PageHeaderVariantProps>[] = types.map((type) => ({ name: figmaName({ type }), props: { type } }));
