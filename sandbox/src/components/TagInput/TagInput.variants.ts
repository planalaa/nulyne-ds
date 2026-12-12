import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'TagInput';
export type TagInputVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<TagInputVariantProps>[] = [{ name: 'dir', props: {} }];
