import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ButtonGroup';
export type ButtonGroupVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<ButtonGroupVariantProps>[] = [{ name: 'dir', props: {} }];
