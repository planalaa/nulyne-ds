import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'CardMetaItem';
export const tones = ['neutral', 'info', 'success', 'warning', 'error'] as const;
export type CardMetaItemVariantProps = { type: 'icon' | 'status'; tone: (typeof tones)[number] };

/** All 6 Figma variants without dir (12 / 2): icon neutral; status × 5 tones. */
export const figmaVariants: FigmaVariant<CardMetaItemVariantProps>[] = [
  { type: 'icon' as const, tone: 'neutral' as const },
  ...tones.map((tone) => ({ type: 'status' as const, tone })),
].map((p) => ({ name: figmaName(p), props: p }));
