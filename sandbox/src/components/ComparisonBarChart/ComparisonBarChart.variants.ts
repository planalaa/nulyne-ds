import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ComparisonBarChart';
export type ComparisonBarChartVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<ComparisonBarChartVariantProps>[] = [{ name: '', props: {} }];
