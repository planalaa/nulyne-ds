import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Stepper';
export type StepperVariantProps = { orientation: 'horizontal' | 'vertical'; count: number };
/** All 5 Figma variants without dir (10 / 2): horizontal × 3–6, vertical × 3. */
export const figmaVariants: FigmaVariant<StepperVariantProps>[] = [
  { orientation: 'horizontal' as const, count: 3 },
  { orientation: 'vertical' as const, count: 3 },
  { orientation: 'horizontal' as const, count: 4 },
  { orientation: 'horizontal' as const, count: 5 },
  { orientation: 'horizontal' as const, count: 6 },
].map((p) => ({ name: figmaName({ orientation: p.orientation, count: String(p.count) }), props: p }));
