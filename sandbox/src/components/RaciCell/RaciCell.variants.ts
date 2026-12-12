import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'RaciCell';
export const states = ['allowed', 'denied', 'none'] as const;
export type RaciCellVariantProps = { state: (typeof states)[number] };
/** All 3 Figma variants (no dir). */
export const figmaVariants: FigmaVariant<RaciCellVariantProps>[] = states.map((state) => ({ name: figmaName({ state }), props: { state } }));
