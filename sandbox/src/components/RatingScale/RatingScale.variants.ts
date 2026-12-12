import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'RatingScale';
export type RatingScaleVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<RatingScaleVariantProps>[] = [{ name: 'dir', props: {} }];
