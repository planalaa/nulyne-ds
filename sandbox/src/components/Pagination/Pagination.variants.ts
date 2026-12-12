import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Pagination';
export type PaginationVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<PaginationVariantProps>[] = [{ name: 'dir', props: {} }];
