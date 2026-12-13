import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'DateRange';
export type DateRangeVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<DateRangeVariantProps>[] = [{ name: '', props: {} }];
