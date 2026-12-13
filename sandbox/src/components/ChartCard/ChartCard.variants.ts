import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ChartCard';
export type ChartCardVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<ChartCardVariantProps>[] = [{ name: '', props: {} }];
