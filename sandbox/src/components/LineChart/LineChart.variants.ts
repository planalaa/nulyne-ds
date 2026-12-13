import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'LineChart';
export type LineChartVariantProps = { points: 5 | 7 };
/** Both Figma variants without dir (4 / 2): 5 points (result overview, y 0–5) and 7 (dashboard, y 1–5). */
export const figmaVariants: FigmaVariant<LineChartVariantProps>[] = ([5, 7] as const).map((points) => ({ name: figmaName({ points }), props: { points } }));
