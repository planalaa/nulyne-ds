import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Drawer';
export type DrawerVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<DrawerVariantProps>[] = [{ name: 'dir', props: {} }];
