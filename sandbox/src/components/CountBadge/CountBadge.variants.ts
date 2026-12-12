import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'CountBadge';
export const types = ['count', 'dot'] as const;
export type CountBadgeVariantProps = { type: (typeof types)[number] };
/** Both Figma variants (no dir). */
export const figmaVariants: FigmaVariant<CountBadgeVariantProps>[] = types.map((type) => ({ name: figmaName({ type }), props: { type } }));
