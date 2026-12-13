import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'BarChartColumn';
export type BarChartColumnVariantProps = { tone: 'success' | 'warning' | 'error' | 'neutral'; isMuted?: boolean };
/** All 8 Figma variants without dir (16 / 2): tone × state (default, muted). */
export const figmaVariants: FigmaVariant<BarChartColumnVariantProps>[] = cross({ state: ['default', 'muted'] as const, tone: ['success', 'warning', 'error', 'neutral'] as const }).map(({ tone, state }) => ({ name: figmaName({ tone, state }), props: { tone, isMuted: state === 'muted' } }));
