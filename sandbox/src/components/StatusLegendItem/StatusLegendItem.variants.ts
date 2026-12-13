import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';
import { statusTones } from '../shared/statusTones.ts';

export const figmaSet = 'StatusLegendItem';
export type StatusLegendItemVariantProps = { tone: (typeof statusTones)[number]; layout: 'inline' | 'stacked' };
/** All 28 Figma variants without dir (56 / 2): tone × layout. */
export const figmaVariants: FigmaVariant<StatusLegendItemVariantProps>[] = cross({ tone: statusTones, layout: ['inline', 'stacked'] as const }).map((p) => ({ name: figmaName(p), props: p }));
