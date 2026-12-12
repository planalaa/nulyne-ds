import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'EmptyState';
export type EmptyStateVariantProps = { surface: 'plain' | 'bordered' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<EmptyStateVariantProps>[] = (['plain', 'bordered'] as const).map((surface) => ({ name: figmaName({ surface }), props: { surface } }));
