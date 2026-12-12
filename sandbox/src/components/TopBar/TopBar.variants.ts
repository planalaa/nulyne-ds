import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'TopBar';
export type TopBarVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<TopBarVariantProps>[] = [{ name: '', props: {} }];
