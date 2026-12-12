import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'RecommendationCard';
export type RecommendationCardVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<RecommendationCardVariantProps>[] = [{ name: 'dir', props: {} }];
