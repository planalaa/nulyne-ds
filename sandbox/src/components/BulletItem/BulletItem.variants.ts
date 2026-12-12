import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'BulletItem';
export const tones = ['neutral', 'success', 'error', 'accent'] as const;
export const sizes = ['md', 'sm'] as const;
export type BulletItemVariantProps = { tone: (typeof tones)[number]; size: (typeof sizes)[number]; type: 'bullet' | 'numbered' };

/** All 10 Figma variants without dir (20 / 2): bullet × 4 tones × 2 sizes; numbered neutral × 2 sizes. */
export const figmaVariants: FigmaVariant<BulletItemVariantProps>[] = [
  ...tones.flatMap((tone) => sizes.map((size) => ({ tone, size, type: 'bullet' as const }))),
  ...sizes.map((size) => ({ tone: 'neutral' as const, size, type: 'numbered' as const })),
].map((p) => ({ name: figmaName(p), props: p }));
