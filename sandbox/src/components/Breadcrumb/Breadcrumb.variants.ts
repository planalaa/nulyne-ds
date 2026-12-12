import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Breadcrumb';
export type BreadcrumbVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<BreadcrumbVariantProps>[] = [{ name: 'dir', props: {} }];
