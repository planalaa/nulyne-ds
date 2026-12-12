import { figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'BreadcrumbItem';
export type BreadcrumbItemVariantProps = { type: 'link' | 'current' | 'ellipsis' };

/** All 5 Figma variants without dir (10 / 2): link × default / hover / focus, current, ellipsis. */
export const figmaVariants: FigmaVariant<BreadcrumbItemVariantProps>[] = [
  { type: 'link' as const, state: 'default' as const },
  { type: 'link' as const, state: 'hover' as const },
  { type: 'link' as const, state: 'focus' as const },
  { type: 'current' as const, state: 'default' as const },
  { type: 'ellipsis' as const, state: 'default' as const },
].map(({ type, state }) => ({ name: figmaName({ type, state }), props: { type }, state: state === 'default' ? undefined : (state as InteractionState) }));
