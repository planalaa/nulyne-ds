import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'StepItem';
export const layouts = ['stacked', 'inline'] as const;
export const states = ['complete', 'current', 'upcoming'] as const;
export type StepItemVariantProps = { layout: (typeof layouts)[number]; state: (typeof states)[number] };
/** All 6 Figma variants without dir (12 / 2). */
export const figmaVariants: FigmaVariant<StepItemVariantProps>[] = cross({ layout: layouts, state: states }).map((v) => ({ name: figmaName(v), props: v }));
