import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'HeatmapCell';
export const severities = ['severe', 'critical', 'major', 'moderate', 'low'] as const;
export type HeatmapCellVariantProps = { severity: (typeof severities)[number] | 'none'; intensity: 'low' | 'medium' | 'high' };
/** All 16 Figma variants without dir (32 / 2): 5 severities × 3 intensities, plus none (low only). `isSelected` is a boolean. */
export const figmaVariants: FigmaVariant<HeatmapCellVariantProps>[] = [
  ...severities.flatMap((severity) => (['low', 'medium', 'high'] as const).map((intensity) => ({ severity, intensity }))),
  { severity: 'none' as const, intensity: 'low' as const },
].map((p) => ({ name: figmaName(p), props: p }));
