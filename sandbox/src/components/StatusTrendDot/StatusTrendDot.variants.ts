import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'StatusTrendDot';
export const tones = ['success', 'warning', 'error', 'accent', 'neutral', 'info', 'empty'] as const;
export type StatusTrendDotVariantProps = { tone: (typeof tones)[number] };
/** All 7 Figma variants (no dir). */
export const figmaVariants: FigmaVariant<StatusTrendDotVariantProps>[] = tones.map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
