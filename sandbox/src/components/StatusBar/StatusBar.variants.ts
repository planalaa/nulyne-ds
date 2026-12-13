import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'StatusBar';
export type StatusBarVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<StatusBarVariantProps>[] = [{ name: '', props: {} }];
