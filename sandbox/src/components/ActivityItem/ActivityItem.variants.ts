import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ActivityItem';
export const types = ['comment', 'update', 'change'] as const;
export type ActivityItemVariantProps = { type: (typeof types)[number] };
/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<ActivityItemVariantProps>[] = types.map((type) => ({ name: figmaName({ type }), props: { type } }));
