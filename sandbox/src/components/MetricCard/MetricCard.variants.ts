import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'MetricCard';
export type MetricCardVariantProps = { tone: 'neutral' | 'success' | 'warning' | 'error' | 'info' | 'brand' | 'accent'; surface: 'card' | 'tinted' | 'outline' };
/** All 10 Figma variants without dir (20 / 2): card × 5 tones, tinted × 4 tones, outline neutral. */
export const figmaVariants: FigmaVariant<MetricCardVariantProps>[] = [
  ...(['neutral', 'success', 'warning', 'error', 'info'] as const).map((tone) => ({ tone, surface: 'card' as const })),
  ...(['info', 'brand', 'accent', 'success'] as const).map((tone) => ({ tone, surface: 'tinted' as const })),
  { tone: 'neutral' as const, surface: 'outline' as const },
].map((p) => ({ name: figmaName(p), props: p }));
