import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'BreakdownItem';
export type BreakdownItemVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<BreakdownItemVariantProps>[] = [{ name: 'dir', props: {} }];
