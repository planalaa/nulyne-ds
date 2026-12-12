import type { FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'SettingsLinkCard';
export type SettingsLinkCardVariantProps = Record<string, never>;
/** Figma has dir only (2 / 2 = 1 variant). */
export const figmaVariants: FigmaVariant<SettingsLinkCardVariantProps>[] = [{ name: 'dir', props: {} }];
