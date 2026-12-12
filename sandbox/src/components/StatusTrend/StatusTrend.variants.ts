import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'StatusTrend';
export type StatusTrendVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<StatusTrendVariantProps>[] = [{ name: 'dir', props: {} }];
